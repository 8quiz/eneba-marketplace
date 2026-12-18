package services_test

import (
	"context"
	"database/sql"
	"path/filepath"
	"sync"
	"testing"
	"time"

	"github.com/eneba-clone/backend/internal/apperr"
	"github.com/eneba-clone/backend/internal/auth"
	"github.com/eneba-clone/backend/internal/database"
	"github.com/eneba-clone/backend/internal/models"
	"github.com/eneba-clone/backend/internal/repository"
	"github.com/eneba-clone/backend/internal/seed"
	"github.com/eneba-clone/backend/internal/services"
)

func setup(t *testing.T) (*sql.DB, *services.CheckoutService, int64) {
	t.Helper()
	ctx := context.Background()
	db, err := database.Open(filepath.Join(t.TempDir(), "test.db"))
	if err != nil {
		t.Fatal(err)
	}
	t.Cleanup(func() { db.Close() })
	if err := database.Migrate(ctx, db); err != nil {
		t.Fatal(err)
	}
	if err := seed.Run(ctx, db); err != nil {
		t.Fatal(err)
	}

	authSvc := services.NewAuthService(repository.NewUserRepo(db), auth.NewTokens("test", time.Hour))
	session, err := authSvc.Register(ctx, "buyer@example.com", "password123", "Buyer")
	if err != nil {
		t.Fatal(err)
	}

	offers, keys := repository.NewOfferRepo(db), repository.NewKeyRepo(db)
	checkout := services.NewCheckoutService(db, services.NewCartService(db, offers),
		repository.NewOrderRepo(db, keys), keys, services.SimulatedPayments{})
	return db, checkout, session.User.ID
}

func stockOf(t *testing.T, db *sql.DB, offerID int64) int {
	var n int
	if err := db.QueryRow(`SELECT stock FROM offer_stock WHERE offer_id = ?`, offerID).Scan(&n); err != nil {
		t.Fatal(err)
	}
	return n
}

func request(offerID int64, qty int, simulate string) services.CheckoutRequest {
	return services.CheckoutRequest{
		Items:   []models.CartItem{{OfferID: offerID, Quantity: qty}},
		Payment: services.PaymentRequest{Method: "card", Simulate: simulate},
	}
}

func TestCheckoutDeliversUniqueKeys(t *testing.T) {
	db, checkout, userID := setup(t)
	before := stockOf(t, db, 1)

	order, err := checkout.Checkout(context.Background(), userID, request(1, 2, ""))
	if err != nil {
		t.Fatalf("checkout: %v", err)
	}
	keys := order.Items[0].Keys
	if len(keys) != 2 || keys[0] == keys[1] {
		t.Fatalf("want 2 distinct keys, got %v", keys)
	}
	if order.TotalCents != 2*order.Items[0].UnitPriceCents {
		t.Errorf("total %d does not match 2 × unit price", order.TotalCents)
	}
	if after := stockOf(t, db, 1); after != before-2 {
		t.Errorf("stock %d → %d, want -2", before, after)
	}
}

func TestDeclinedPaymentRollsBack(t *testing.T) {
	db, checkout, userID := setup(t)
	before := stockOf(t, db, 1)

	_, err := checkout.Checkout(context.Background(), userID, request(1, 1, "decline"))
	if e, ok := apperr.As(err); !ok || e.Code != "payment_declined" {
		t.Fatalf("want payment_declined, got %v", err)
	}
	var orders int
	db.QueryRow(`SELECT COUNT(*) FROM orders`).Scan(&orders)
	if orders != 0 || stockOf(t, db, 1) != before {
		t.Errorf("declined payment left side effects: orders=%d", orders)
	}
}

func TestCannotBuyMoreThanStock(t *testing.T) {
	db, checkout, userID := setup(t)
	if _, err := db.Exec(`DELETE FROM activation_keys WHERE offer_id = 1 AND id NOT IN
		(SELECT id FROM activation_keys WHERE offer_id = 1 LIMIT 1)`); err != nil {
		t.Fatal(err)
	}

	_, err := checkout.Checkout(context.Background(), userID, request(1, 2, ""))
	if e, ok := apperr.As(err); !ok || e.Code != "cart_invalid" {
		t.Fatalf("want cart_invalid, got %v", err)
	}
	if stockOf(t, db, 1) != 1 {
		t.Error("stock changed after a rejected checkout")
	}
}

func TestConcurrentCheckoutNeverOversells(t *testing.T) {
	db, checkout, userID := setup(t)
	if _, err := db.Exec(`DELETE FROM activation_keys WHERE offer_id = 1 AND id NOT IN
		(SELECT id FROM activation_keys WHERE offer_id = 1 LIMIT 1)`); err != nil {
		t.Fatal(err)
	}

	var wg sync.WaitGroup
	results := make(chan error, 2)
	for range 2 {
		wg.Go(func() {
			_, err := checkout.Checkout(context.Background(), userID, request(1, 1, ""))
			results <- err
		})
	}
	wg.Wait()
	close(results)

	wins := 0
	for err := range results {
		if err == nil {
			wins++
		}
	}
	if wins != 1 || stockOf(t, db, 1) != 0 {
		t.Errorf("wins = %d, stock = %d; want exactly 1 win and 0 stock", wins, stockOf(t, db, 1))
	}
}

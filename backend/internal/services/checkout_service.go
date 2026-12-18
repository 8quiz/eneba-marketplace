package services

import (
	"context"
	"database/sql"
	"errors"
	"fmt"

	"github.com/eneba-clone/backend/internal/apperr"
	"github.com/eneba-clone/backend/internal/models"
	"github.com/eneba-clone/backend/internal/repository"
)

type CheckoutRequest struct {
	Items   []models.CartItem `json:"items"`
	Payment PaymentRequest    `json:"payment"`
}

type CheckoutService struct {
	db       *sql.DB
	cart     *CartService
	orders   *repository.OrderRepo
	keys     *repository.KeyRepo
	payments PaymentProvider
}

func NewCheckoutService(db *sql.DB, cart *CartService, orders *repository.OrderRepo,
	keys *repository.KeyRepo, payments PaymentProvider) *CheckoutService {
	return &CheckoutService{db: db, cart: cart, orders: orders, keys: keys, payments: payments}
}

func (s *CheckoutService) Checkout(ctx context.Context, userID int64, req CheckoutRequest) (*models.Order, error) {
	tx, err := s.db.BeginTx(ctx, nil)
	if err != nil {
		return nil, fmt.Errorf("begin checkout: %w", err)
	}
	defer tx.Rollback()

	cart, err := s.cart.Price(ctx, tx, req.Items)
	if err != nil {
		return nil, err
	}
	if !cart.Valid {
		return nil, apperr.Conflict("cart_invalid",
			"Some items are no longer available in the requested quantity.", cart)
	}

	req.Payment.AmountCents = cart.TotalCents
	receipt, err := s.payments.Charge(ctx, req.Payment)
	if err != nil {
		return nil, err
	}

	orderID, err := s.orders.Create(ctx, tx, userID, cart.TotalCents, req.Payment.Method, receipt.Reference)
	if err != nil {
		return nil, err
	}
	for _, line := range cart.Lines {
		if err := s.fulfil(ctx, tx, orderID, line); err != nil {
			return nil, err
		}
	}
	if err := tx.Commit(); err != nil {
		return nil, fmt.Errorf("commit checkout: %w", err)
	}
	return s.orders.GetForUser(ctx, orderID, userID)
}

func (s *CheckoutService) fulfil(ctx context.Context, tx *sql.Tx, orderID int64, line models.CartLine) error {
	itemID, err := s.orders.AddItem(ctx, tx, orderID, line)
	if err != nil {
		return err
	}
	_, err = s.keys.Claim(ctx, tx, line.OfferID, itemID, line.Quantity)
	if errors.Is(err, repository.ErrNotEnoughKeys) {
		return apperr.Conflict("out_of_stock", line.ProductName+" just sold out.", nil)
	}
	return err
}

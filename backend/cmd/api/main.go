package main

import (
	"context"
	"errors"
	"log"
	"net/http"
	"os/signal"
	"syscall"
	"time"

	"github.com/eneba-clone/backend/internal/auth"
	"github.com/eneba-clone/backend/internal/config"
	"github.com/eneba-clone/backend/internal/database"
	"github.com/eneba-clone/backend/internal/handlers"
	"github.com/eneba-clone/backend/internal/repository"
	"github.com/eneba-clone/backend/internal/seed"
	"github.com/eneba-clone/backend/internal/services"
	"github.com/eneba-clone/backend/internal/services/home"
)

const tokenTTL = 24 * time.Hour

func main() {
	ctx, stop := signal.NotifyContext(context.Background(), syscall.SIGINT, syscall.SIGTERM)
	defer stop()

	cfg := config.Load()
	db, err := database.Open(cfg.DBPath)
	if err != nil {
		log.Fatalf("database: %v", err)
	}
	defer db.Close()

	if err := database.Migrate(ctx, db); err != nil {
		log.Fatalf("migrate: %v", err)
	}
	if err := seed.Run(ctx, db); err != nil {
		log.Fatalf("seed: %v", err)
	}
	if err := seed.EnsureDemoUser(ctx, db); err != nil {
		log.Fatalf("demo user: %v", err)
	}

	products := repository.NewProductRepo(db)
	offers := repository.NewOfferRepo(db)
	keys := repository.NewKeyRepo(db)
	orderRepo := repository.NewOrderRepo(db, keys)
	homeRepo := repository.NewHomeRepo(db)

	tokens := auth.NewTokens(cfg.JWTSecret, tokenTTL)
	search := services.NewSearchService(repository.NewSearchRepo(db), products)
	if err := search.RefreshIndex(ctx); err != nil {
		log.Fatalf("search index: %v", err)
	}
	cart := services.NewCartService(db, offers)
	checkout := services.NewCheckoutService(db, cart, orderRepo, keys, services.SimulatedPayments{})

	router := handlers.NewRouter(handlers.Deps{
		Home:        handlers.NewHomeHandler(home.NewRegistry(homeRepo, products)),
		Catalog:     handlers.NewCatalogHandler(services.NewCatalogService(products, repository.NewFacetRepo(db), search)),
		Search:      handlers.NewSearchHandler(search),
		Product:     handlers.NewProductHandler(services.NewProductService(products, offers)),
		Auth:        handlers.NewAuthHandler(services.NewAuthService(repository.NewUserRepo(db), tokens)),
		Cart:        handlers.NewCartHandler(cart),
		Orders:      handlers.NewOrderHandler(checkout, services.NewOrderService(orderRepo)),
		Tokens:      tokens,
		CORSOrigins: cfg.CORSOrigins,
		StaticDir:   cfg.StaticDir,
	})

	serve(ctx, &http.Server{
		Addr:              ":" + cfg.Port,
		Handler:           router,
		ReadHeaderTimeout: 5 * time.Second,
		ReadTimeout:       10 * time.Second,
		WriteTimeout:      20 * time.Second,
		IdleTimeout:       60 * time.Second,
	})
}

func serve(ctx context.Context, srv *http.Server) {
	go func() {
		log.Printf("API listening on http://localhost%s", srv.Addr)
		if err := srv.ListenAndServe(); err != nil && !errors.Is(err, http.ErrServerClosed) {
			log.Fatalf("server: %v", err)
		}
	}()

	<-ctx.Done()
	log.Println("shutting down…")
	shutdownCtx, cancel := context.WithTimeout(context.Background(), 10*time.Second)
	defer cancel()
	if err := srv.Shutdown(shutdownCtx); err != nil {
		log.Printf("shutdown: %v", err)
	}
}

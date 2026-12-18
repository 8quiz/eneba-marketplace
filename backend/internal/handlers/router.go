package handlers

import (
	"net/http"
	"time"

	"github.com/go-chi/chi/v5"
	chimw "github.com/go-chi/chi/v5/middleware"

	"github.com/eneba-clone/backend/internal/auth"
	"github.com/eneba-clone/backend/internal/middleware"
)

type Deps struct {
	Home        *HomeHandler
	Catalog     *CatalogHandler
	Search      *SearchHandler
	Product     *ProductHandler
	Auth        *AuthHandler
	Cart        *CartHandler
	Orders      *OrderHandler
	Tokens      *auth.Tokens
	CORSOrigins []string
	StaticDir   string
}

func NewRouter(d Deps) http.Handler {
	r := chi.NewRouter()
	r.Use(chimw.RequestID, chimw.RealIP, chimw.Logger, chimw.Recoverer)
	r.Use(chimw.Timeout(15 * time.Second))
	r.Use(middleware.CORS(d.CORSOrigins))

	r.Route("/api", func(r chi.Router) {
		r.Get("/health", func(w http.ResponseWriter, _ *http.Request) {
			writeJSON(w, http.StatusOK, map[string]string{"status": "ok"})
		})

		r.Get("/home", d.Home.Layout)
		r.Get("/home/blocks/{type}", d.Home.Block)

		r.Get("/products", d.Catalog.List)
		r.Get("/filters", d.Catalog.Filters)
		r.Get("/search", d.Search.Search)
		r.Get("/products/{slug}", d.Product.Get)

		r.Post("/auth/register", d.Auth.Register)
		r.Post("/auth/login", d.Auth.Login)
		r.Post("/cart/validate", d.Cart.Validate)

		r.Group(func(r chi.Router) {
			r.Use(middleware.RequireAuth(d.Tokens))
			r.Get("/auth/me", d.Auth.Me)
			r.Post("/checkout", d.Orders.Checkout)
			r.Get("/orders", d.Orders.List)
			r.Get("/orders/{id}", d.Orders.Get)
		})

		r.NotFound(func(w http.ResponseWriter, _ *http.Request) {
			writeJSON(w, http.StatusNotFound, map[string]any{
				"error": map[string]string{"code": "not_found", "message": "Unknown API route."},
			})
		})
	})

	if d.StaticDir != "" {
		r.NotFound(spaHandler(d.StaticDir))
	}
	return r
}

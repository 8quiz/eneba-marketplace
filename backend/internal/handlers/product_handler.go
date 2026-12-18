package handlers

import (
	"net/http"

	"github.com/go-chi/chi/v5"

	"github.com/eneba-clone/backend/internal/services"
)

type ProductHandler struct{ products *services.ProductService }

func NewProductHandler(products *services.ProductService) *ProductHandler {
	return &ProductHandler{products: products}
}

func (h *ProductHandler) Get(w http.ResponseWriter, r *http.Request) {
	product, err := h.products.Get(r.Context(), chi.URLParam(r, "slug"))
	if err != nil {
		writeError(w, err)
		return
	}
	writeJSON(w, http.StatusOK, product)
}

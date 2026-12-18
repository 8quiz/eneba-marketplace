package handlers

import (
	"net/http"

	"github.com/eneba-clone/backend/internal/models"
	"github.com/eneba-clone/backend/internal/services"
)

type CartHandler struct{ cart *services.CartService }

func NewCartHandler(cart *services.CartService) *CartHandler { return &CartHandler{cart: cart} }

type cartRequest struct {
	Items []models.CartItem `json:"items"`
}

func (h *CartHandler) Validate(w http.ResponseWriter, r *http.Request) {
	var req cartRequest
	if err := decodeJSON(w, r, &req); err != nil {
		writeError(w, err)
		return
	}
	summary, err := h.cart.Validate(r.Context(), req.Items)
	if err != nil {
		writeError(w, err)
		return
	}
	writeJSON(w, http.StatusOK, summary)
}

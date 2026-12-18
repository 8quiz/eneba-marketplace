package handlers

import (
	"net/http"

	"github.com/go-chi/chi/v5"

	"github.com/eneba-clone/backend/internal/services/home"
)

type HomeHandler struct{ registry *home.Registry }

func NewHomeHandler(registry *home.Registry) *HomeHandler { return &HomeHandler{registry: registry} }

func (h *HomeHandler) Layout(w http.ResponseWriter, r *http.Request) {
	blocks, err := h.registry.Layout(r.Context())
	if err != nil {
		writeError(w, err)
		return
	}
	writeJSON(w, http.StatusOK, map[string]any{"blocks": blocks})
}

func (h *HomeHandler) Block(w http.ResponseWriter, r *http.Request) {
	block, err := h.registry.Block(r.Context(), chi.URLParam(r, "type"))
	if err != nil {
		writeError(w, err)
		return
	}
	writeJSON(w, http.StatusOK, block)
}

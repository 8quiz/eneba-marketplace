package handlers

import (
	"net/http"

	"github.com/eneba-clone/backend/internal/services"
)

type SearchHandler struct{ search *services.SearchService }

func NewSearchHandler(search *services.SearchService) *SearchHandler {
	return &SearchHandler{search: search}
}

func (h *SearchHandler) Search(w http.ResponseWriter, r *http.Request) {
	query := r.URL.Query().Get("q")
	limit, err := intParam(r, "limit")
	if err != nil {
		writeError(w, err)
		return
	}
	results, err := h.search.Search(r.Context(), query, limit)
	if err != nil {
		writeError(w, err)
		return
	}
	writeJSON(w, http.StatusOK, map[string]any{"query": query, "items": results})
}

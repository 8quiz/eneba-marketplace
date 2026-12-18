package handlers

import (
	"net/http"

	"github.com/eneba-clone/backend/internal/services"
)

type CatalogHandler struct{ catalog *services.CatalogService }

func NewCatalogHandler(catalog *services.CatalogService) *CatalogHandler {
	return &CatalogHandler{catalog: catalog}
}

func (h *CatalogHandler) List(w http.ResponseWriter, r *http.Request) {
	query, err := parseCatalogQuery(r)
	if err != nil {
		writeError(w, err)
		return
	}
	page, err := h.catalog.List(r.Context(), query)
	if err != nil {
		writeError(w, err)
		return
	}
	writeJSON(w, http.StatusOK, page)
}

func (h *CatalogHandler) Filters(w http.ResponseWriter, r *http.Request) {
	query, err := parseCatalogQuery(r)
	if err != nil {
		writeError(w, err)
		return
	}
	facets, err := h.catalog.Facets(r.Context(), query)
	if err != nil {
		writeError(w, err)
		return
	}
	writeJSON(w, http.StatusOK, facets)
}

func parseCatalogQuery(r *http.Request) (services.CatalogQuery, error) {
	q := services.CatalogQuery{
		Query:      r.URL.Query().Get("q"),
		Platforms:  listParam(r, "platform"),
		Regions:    listParam(r, "region"),
		Categories: listParam(r, "category"),
		Sort:       r.URL.Query().Get("sort"),
	}
	var err error
	if q.MinPrice, err = floatParam(r, "minPrice"); err != nil {
		return q, err
	}
	if q.MaxPrice, err = floatParam(r, "maxPrice"); err != nil {
		return q, err
	}
	if q.Page, err = intParam(r, "page"); err != nil {
		return q, err
	}
	q.PageSize, err = intParam(r, "pageSize")
	return q, err
}

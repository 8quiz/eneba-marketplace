package services

import (
	"context"

	"github.com/eneba-clone/backend/internal/models"
	"github.com/eneba-clone/backend/internal/repository"
	"github.com/eneba-clone/backend/internal/services/search"
)

const (
	defaultSuggestLimit = 8
	maxSuggestLimit     = 20
)

type SearchService struct {
	docs     *repository.SearchRepo
	products *repository.ProductRepo
	index    *search.Index
}

func NewSearchService(docs *repository.SearchRepo, products *repository.ProductRepo) *SearchService {
	return &SearchService{docs: docs, products: products, index: search.NewIndex(nil)}
}

func (s *SearchService) RefreshIndex(ctx context.Context) error {
	rows, err := s.docs.AllDocs(ctx)
	if err != nil {
		return err
	}
	docs := make([]search.Doc, len(rows))
	for i, r := range rows {
		docs[i] = search.Doc{ID: r.ID, Name: r.Name, Keywords: r.Keywords, Popularity: r.Popularity}
	}
	s.index.Rebuild(docs)
	return nil
}

func (s *SearchService) MatchIDs(query string, limit int) []int64 {
	hits := s.index.Search(query, limit)
	ids := make([]int64, len(hits))
	for i, h := range hits {
		ids[i] = h.ID
	}
	return ids
}

func (s *SearchService) Search(ctx context.Context, query string, limit int) ([]models.SearchResult, error) {
	if limit <= 0 {
		limit = defaultSuggestLimit
	}
	limit = min(limit, maxSuggestLimit)

	hits := s.index.Search(query, limit*2)
	ids := make([]int64, len(hits))
	for i, h := range hits {
		ids[i] = h.ID
	}
	products, err := s.products.ListByIDs(ctx, ids)
	if err != nil {
		return nil, err
	}
	byID := make(map[int64]models.ProductSummary, len(products))
	for _, p := range products {
		byID[p.ID] = p
	}

	results := []models.SearchResult{}
	for _, h := range hits {
		if p, ok := byID[h.ID]; ok && len(results) < limit {
			results = append(results, models.SearchResult{ProductSummary: p, Score: h.Score})
		}
	}
	return results, nil
}

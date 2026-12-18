package services

import (
	"context"
	"math"
	"strings"

	"github.com/eneba-clone/backend/internal/apperr"
	"github.com/eneba-clone/backend/internal/models"
	"github.com/eneba-clone/backend/internal/repository"
)

const (
	defaultPageSize     = 20
	maxPageSize         = 60
	maxSearchCandidates = 500
)

var sortOptions = []models.FilterOption{
	{Value: repository.SortPriceAsc, Label: "Price: Low to High"},
	{Value: repository.SortPriceDesc, Label: "Price: High to Low"},
	{Value: repository.SortNewest, Label: "Date: Newest First"},
	{Value: repository.SortOldest, Label: "Date: Oldest First"},
	{Value: repository.SortPopular, Label: "Popularity: Most popular"},
	{Value: repository.SortNameAsc, Label: "Alphabet: A-Z"},
	{Value: repository.SortNameDesc, Label: "Alphabet: Z-A"},
}

type CatalogQuery struct {
	Query      string
	Platforms  []string
	Regions    []string
	Categories []string
	MinPrice   float64
	MaxPrice   float64
	Sort       string
	Page       int
	PageSize   int
}

type CatalogService struct {
	products *repository.ProductRepo
	facets   *repository.FacetRepo
	search   *SearchService
}

func NewCatalogService(p *repository.ProductRepo, f *repository.FacetRepo, s *SearchService) *CatalogService {
	return &CatalogService{products: p, facets: f, search: s}
}

func (s *CatalogService) List(ctx context.Context, q CatalogQuery) (models.Page[models.ProductSummary], error) {
	filter, err := s.filterFor(q)
	if err != nil {
		return models.Page[models.ProductSummary]{}, err
	}

	items, total, err := s.products.ListCatalog(ctx, filter)
	if err != nil {
		return models.Page[models.ProductSummary]{}, err
	}
	pageSize := filter.Limit
	return models.Page[models.ProductSummary]{
		Items:      items,
		Total:      total,
		Page:       filter.Offset/pageSize + 1,
		PageSize:   pageSize,
		TotalPages: (total + pageSize - 1) / pageSize,
	}, nil
}

func (s *CatalogService) Facets(ctx context.Context, q CatalogQuery) (models.Facets, error) {
	filter, err := s.filterFor(q)
	if err != nil {
		return models.Facets{}, err
	}
	facets, err := s.facets.Facets(ctx, filter)
	facets.Sorts = sortOptions
	return facets, err
}

func (s *CatalogService) filterFor(q CatalogQuery) (repository.CatalogFilter, error) {
	filter, err := q.toFilter()
	if err != nil {
		return filter, err
	}
	if text := strings.TrimSpace(q.Query); text != "" {
		filter.RankedIDs = s.search.MatchIDs(text, maxSearchCandidates)
		if q.Sort == "" {
			filter.Sort = repository.SortRelevance
		}
	}
	return filter, nil
}

func (q CatalogQuery) toFilter() (repository.CatalogFilter, error) {
	sort := q.Sort
	switch sort {
	case "":
		sort = repository.SortPopular
	default:
		if !repository.IsValidSort(sort) {
			return repository.CatalogFilter{}, apperr.Invalid("invalid_sort", "Unknown sort order.")
		}
	}
	if q.MinPrice < 0 || q.MaxPrice < 0 || (q.MaxPrice > 0 && q.MinPrice > q.MaxPrice) {
		return repository.CatalogFilter{}, apperr.Invalid("invalid_price", "Invalid price range.")
	}

	page := max(q.Page, 1)
	pageSize := q.PageSize
	if pageSize <= 0 {
		pageSize = defaultPageSize
	}
	pageSize = min(pageSize, maxPageSize)

	return repository.CatalogFilter{
		Platforms:     q.Platforms,
		Regions:       q.Regions,
		Categories:    q.Categories,
		MinPriceCents: eurosToCents(q.MinPrice),
		MaxPriceCents: eurosToCents(q.MaxPrice),
		Sort:          sort,
		Limit:         pageSize,
		Offset:        (page - 1) * pageSize,
	}, nil
}

func eurosToCents(euros float64) int64 { return int64(math.Round(euros * 100)) }

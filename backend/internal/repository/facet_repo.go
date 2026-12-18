package repository

import (
	"context"
	"database/sql"
	"fmt"

	"github.com/eneba-clone/backend/internal/models"
)

type FacetRepo struct{ db *sql.DB }

func NewFacetRepo(db *sql.DB) *FacetRepo { return &FacetRepo{db: db} }

func (r *FacetRepo) Facets(ctx context.Context, f CatalogFilter) (models.Facets, error) {
	var out models.Facets
	var err error

	withoutPlatforms := f
	withoutPlatforms.Platforms = nil
	if out.Platforms, err = r.columnFacet(ctx, "platform", withoutPlatforms); err != nil {
		return out, err
	}

	withoutRegions := f
	withoutRegions.Regions = nil
	if out.Regions, err = r.columnFacet(ctx, "region", withoutRegions); err != nil {
		return out, err
	}

	withoutCategories := f
	withoutCategories.Categories = nil
	if out.Categories, err = r.categoryFacet(ctx, withoutCategories); err != nil {
		return out, err
	}

	err = r.db.QueryRowContext(ctx, `SELECT COALESCE(MIN(from_price_cents), 0), COALESCE(MAX(from_price_cents), 0)
		FROM product_summary WHERE offer_count > 0`).Scan(&out.MinPriceCents, &out.MaxPriceCents)
	if err != nil {
		return out, fmt.Errorf("price range: %w", err)
	}
	return out, nil
}

func (r *FacetRepo) columnFacet(ctx context.Context, column string, f CatalogFilter) ([]models.FilterOption, error) {
	cond, args := buildConditions(f)
	query := fmt.Sprintf(`SELECT %[1]s, %[1]s, COALESCE(SUM(CASE WHEN %[2]s THEN 1 ELSE 0 END), 0)
		FROM product_summary WHERE offer_count > 0
		GROUP BY %[1]s ORDER BY COUNT(*) DESC, %[1]s`, column, cond)
	return r.options(ctx, query, args...)
}

func (r *FacetRepo) categoryFacet(ctx context.Context, f CatalogFilter) ([]models.FilterOption, error) {
	cond, args := buildConditions(f)
	query := `SELECT c.slug, c.name, COALESCE(m.n, 0) FROM categories c
		LEFT JOIN (SELECT category_slug, COUNT(*) AS n FROM product_summary
		           WHERE ` + cond + ` GROUP BY category_slug) m ON m.category_slug = c.slug
		ORDER BY c.position`
	return r.options(ctx, query, args...)
}

func (r *FacetRepo) options(ctx context.Context, query string, args ...any) ([]models.FilterOption, error) {
	rows, err := r.db.QueryContext(ctx, query, args...)
	if err != nil {
		return nil, fmt.Errorf("facet query: %w", err)
	}
	defer rows.Close()

	options := []models.FilterOption{}
	for rows.Next() {
		var o models.FilterOption
		if err := rows.Scan(&o.Value, &o.Label, &o.Count); err != nil {
			return nil, fmt.Errorf("scan facet: %w", err)
		}
		options = append(options, o)
	}
	return options, rows.Err()
}

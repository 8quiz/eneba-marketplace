package repository

import (
	"context"
	"fmt"
	"strings"

	"github.com/eneba-clone/backend/internal/models"
)

type CatalogFilter struct {
	Platforms     []string
	Regions       []string
	Categories    []string
	MinPriceCents int64
	MaxPriceCents int64
	RankedIDs     []int64
	Sort          string
	Limit         int
	Offset        int
}

func buildWhere(f CatalogFilter) (string, []any) {
	cond, args := buildConditions(f)
	return "WHERE " + cond, args
}

func buildConditions(f CatalogFilter) (string, []any) {
	clauses := []string{"offer_count > 0"}
	var args []any

	addIn := func(column string, values []string) {
		if len(values) == 0 {
			return
		}
		clauses = append(clauses, fmt.Sprintf("LOWER(%s) IN (%s)", column, placeholders(len(values))))
		for _, v := range values {
			args = append(args, strings.ToLower(v))
		}
	}
	addIn("platform", f.Platforms)
	addIn("region", f.Regions)
	addIn("category_slug", f.Categories)

	if f.MinPriceCents > 0 {
		clauses = append(clauses, "from_price_cents >= ?")
		args = append(args, f.MinPriceCents)
	}
	if f.MaxPriceCents > 0 {
		clauses = append(clauses, "from_price_cents <= ?")
		args = append(args, f.MaxPriceCents)
	}
	switch {
	case f.RankedIDs == nil:
	case len(f.RankedIDs) == 0:
		clauses = append(clauses, "0")
	default:
		clauses = append(clauses, fmt.Sprintf("id IN (%s)", placeholders(len(f.RankedIDs))))
		args = append(args, int64Args(f.RankedIDs)...)
	}
	return strings.Join(clauses, " AND "), args
}

func (r *ProductRepo) ListCatalog(ctx context.Context, f CatalogFilter) ([]models.ProductSummary, int, error) {
	if f.RankedIDs != nil && len(f.RankedIDs) == 0 {
		return []models.ProductSummary{}, 0, nil
	}
	where, whereArgs := buildWhere(f)

	var total int
	countSQL := "SELECT COUNT(*) FROM product_summary " + where
	if err := r.db.QueryRowContext(ctx, countSQL, whereArgs...).Scan(&total); err != nil {
		return nil, 0, fmt.Errorf("count catalog: %w", err)
	}

	order, orderArgs := buildOrder(f)
	query := "SELECT " + summaryColumns + " FROM product_summary " + where + " " + order + " LIMIT ? OFFSET ?"
	args := append(append(whereArgs, orderArgs...), f.Limit, f.Offset)

	items, err := querySummaries(ctx, r.db, query, args...)
	return items, total, err
}

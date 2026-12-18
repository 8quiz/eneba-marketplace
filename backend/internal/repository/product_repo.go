package repository

import (
	"context"
	"database/sql"
	"errors"
	"fmt"

	"github.com/eneba-clone/backend/internal/models"
)

const summaryColumns = `id, slug, name, kind, platform, region, cover_url, category_slug,
	category_name, msrp_cents, from_price_cents, offer_count, units_sold`

type ProductRepo struct{ db *sql.DB }

func NewProductRepo(db *sql.DB) *ProductRepo { return &ProductRepo{db: db} }

type rowScanner interface{ Scan(dest ...any) error }

func scanSummary(row rowScanner) (models.ProductSummary, error) {
	var p models.ProductSummary
	err := row.Scan(&p.ID, &p.Slug, &p.Name, &p.Kind, &p.Platform, &p.Region, &p.CoverURL,
		&p.CategorySlug, &p.CategoryName, &p.MSRPCents, &p.FromPriceCents, &p.OfferCount, &p.UnitsSold)
	p.ComputePricing()
	return p, err
}

func querySummaries(ctx context.Context, db DBTX, query string, args ...any) ([]models.ProductSummary, error) {
	rows, err := db.QueryContext(ctx, query, args...)
	if err != nil {
		return nil, fmt.Errorf("query products: %w", err)
	}
	defer rows.Close()

	items := []models.ProductSummary{}
	for rows.Next() {
		p, err := scanSummary(rows)
		if err != nil {
			return nil, fmt.Errorf("scan product: %w", err)
		}
		items = append(items, p)
	}
	return items, rows.Err()
}

func (r *ProductRepo) GetBySlug(ctx context.Context, slug string) (*models.ProductDetail, error) {
	row := r.db.QueryRowContext(ctx, `SELECT `+summaryColumns+`,
		description, developer, publisher, release_date
		FROM product_summary WHERE slug = ?`, slug)

	var d models.ProductDetail
	p := &d.ProductSummary
	err := row.Scan(&p.ID, &p.Slug, &p.Name, &p.Kind, &p.Platform, &p.Region, &p.CoverURL,
		&p.CategorySlug, &p.CategoryName, &p.MSRPCents, &p.FromPriceCents, &p.OfferCount, &p.UnitsSold,
		&d.Description, &d.Developer, &d.Publisher, &d.ReleaseDate)
	if errors.Is(err, sql.ErrNoRows) {
		return nil, nil
	}
	if err != nil {
		return nil, fmt.Errorf("get product %q: %w", slug, err)
	}
	p.ComputePricing()
	return &d, nil
}

func (r *ProductRepo) ListByIDs(ctx context.Context, ids []int64) ([]models.ProductSummary, error) {
	if len(ids) == 0 {
		return []models.ProductSummary{}, nil
	}
	query := `SELECT ` + summaryColumns + ` FROM product_summary
		WHERE offer_count > 0 AND id IN (` + placeholders(len(ids)) + `)`
	return querySummaries(ctx, r.db, query, int64Args(ids)...)
}

func (r *ProductRepo) Related(ctx context.Context, categorySlug string, excludeID int64, limit int) ([]models.ProductSummary, error) {
	return querySummaries(ctx, r.db, `SELECT `+summaryColumns+` FROM product_summary
		WHERE category_slug = ? AND id != ? AND offer_count > 0
		ORDER BY units_sold + popularity DESC LIMIT ?`, categorySlug, excludeID, limit)
}

func (r *ProductRepo) BestSellers(ctx context.Context, limit int) ([]models.ProductSummary, error) {
	return querySummaries(ctx, r.db, `SELECT `+summaryColumns+` FROM product_summary
		WHERE offer_count > 0 ORDER BY units_sold DESC, popularity DESC LIMIT ?`, limit)
}

func (r *ProductRepo) TrendingDeals(ctx context.Context, limit int) ([]models.ProductSummary, error) {
	return querySummaries(ctx, r.db, `SELECT `+summaryColumns+` FROM product_summary
		WHERE offer_count > 0 AND kind = 'game'
		ORDER BY CAST(msrp_cents - from_price_cents AS REAL) / msrp_cents DESC LIMIT ?`, limit)
}

func (r *ProductRepo) GiftCards(ctx context.Context, limit int) ([]models.ProductSummary, error) {
	return querySummaries(ctx, r.db, `SELECT `+summaryColumns+` FROM product_summary
		WHERE offer_count > 0 AND kind = 'gift_card'
		ORDER BY units_sold + popularity DESC LIMIT ?`, limit)
}

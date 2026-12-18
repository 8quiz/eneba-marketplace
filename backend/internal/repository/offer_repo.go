package repository

import (
	"context"
	"database/sql"
	"fmt"

	"github.com/eneba-clone/backend/internal/models"
)

type OfferRepo struct{ db *sql.DB }

func NewOfferRepo(db *sql.DB) *OfferRepo { return &OfferRepo{db: db} }

func (r *OfferRepo) ListByProduct(ctx context.Context, productID int64) ([]models.Offer, error) {
	rows, err := r.db.QueryContext(ctx, `
		SELECT os.offer_id, os.product_id, os.price_cents, os.stock,
		       s.id, s.name, s.rating, s.reviews_count
		FROM offer_stock os JOIN sellers s ON s.id = os.seller_id
		WHERE os.product_id = ?
		ORDER BY os.stock > 0 DESC, os.price_cents ASC`, productID)
	if err != nil {
		return nil, fmt.Errorf("list offers: %w", err)
	}
	defer rows.Close()

	offers := []models.Offer{}
	for rows.Next() {
		var o models.Offer
		if err := rows.Scan(&o.ID, &o.ProductID, &o.PriceCents, &o.Stock,
			&o.Seller.ID, &o.Seller.Name, &o.Seller.Rating, &o.Seller.ReviewsCount); err != nil {
			return nil, fmt.Errorf("scan offer: %w", err)
		}
		offers = append(offers, o)
	}
	return offers, rows.Err()
}

func (r *OfferRepo) CartLines(ctx context.Context, db DBTX, offerIDs []int64) (map[int64]models.CartLine, error) {
	lines := map[int64]models.CartLine{}
	if len(offerIDs) == 0 {
		return lines, nil
	}
	rows, err := db.QueryContext(ctx, `
		SELECT os.offer_id, os.price_cents, os.stock, s.name,
		       p.id, p.slug, p.name, p.cover_url, p.platform, p.region
		FROM offer_stock os
		JOIN sellers s ON s.id = os.seller_id
		JOIN products p ON p.id = os.product_id
		WHERE os.offer_id IN (`+placeholders(len(offerIDs))+`)`, int64Args(offerIDs)...)
	if err != nil {
		return nil, fmt.Errorf("load cart offers: %w", err)
	}
	defer rows.Close()

	for rows.Next() {
		var l models.CartLine
		if err := rows.Scan(&l.OfferID, &l.UnitPriceCents, &l.Available, &l.SellerName,
			&l.ProductID, &l.ProductSlug, &l.ProductName, &l.CoverURL, &l.Platform, &l.Region); err != nil {
			return nil, fmt.Errorf("scan cart offer: %w", err)
		}
		lines[l.OfferID] = l
	}
	return lines, rows.Err()
}

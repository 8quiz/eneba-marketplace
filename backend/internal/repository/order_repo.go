package repository

import (
	"context"
	"database/sql"
	"fmt"

	"github.com/eneba-clone/backend/internal/models"
)

type OrderRepo struct {
	db   *sql.DB
	keys *KeyRepo
}

func NewOrderRepo(db *sql.DB, keys *KeyRepo) *OrderRepo { return &OrderRepo{db: db, keys: keys} }

func (r *OrderRepo) Create(ctx context.Context, tx DBTX, userID, totalCents int64, method, paymentRef string) (int64, error) {
	res, err := tx.ExecContext(ctx, `INSERT INTO orders (user_id, total_cents, status, payment_method, payment_ref)
		VALUES (?, ?, 'completed', ?, ?)`, userID, totalCents, method, paymentRef)
	if err != nil {
		return 0, fmt.Errorf("insert order: %w", err)
	}
	return res.LastInsertId()
}

func (r *OrderRepo) AddItem(ctx context.Context, tx DBTX, orderID int64, line models.CartLine) (int64, error) {
	res, err := tx.ExecContext(ctx, `INSERT INTO order_items (order_id, offer_id, product_id, quantity, unit_price_cents)
		VALUES (?, ?, ?, ?, ?)`, orderID, line.OfferID, line.ProductID, line.Quantity, line.UnitPriceCents)
	if err != nil {
		return 0, fmt.Errorf("insert order item: %w", err)
	}
	return res.LastInsertId()
}

func (r *OrderRepo) ListByUser(ctx context.Context, userID int64) ([]models.Order, error) {
	return r.load(ctx, `WHERE o.user_id = ?`, userID)
}

func (r *OrderRepo) GetForUser(ctx context.Context, orderID, userID int64) (*models.Order, error) {
	orders, err := r.load(ctx, `WHERE o.id = ? AND o.user_id = ?`, orderID, userID)
	if err != nil || len(orders) == 0 {
		return nil, err
	}
	return &orders[0], nil
}

func (r *OrderRepo) load(ctx context.Context, where string, args ...any) ([]models.Order, error) {
	rows, err := r.db.QueryContext(ctx, `
		SELECT o.id, o.status, o.payment_method, o.payment_ref, o.total_cents, o.created_at,
		       oi.id, oi.offer_id, oi.product_id, oi.quantity, oi.unit_price_cents,
		       p.slug, p.name, p.cover_url, p.platform, p.region, s.name
		FROM orders o
		JOIN order_items oi ON oi.order_id = o.id
		JOIN products p ON p.id = oi.product_id
		JOIN offers f ON f.id = oi.offer_id
		JOIN sellers s ON s.id = f.seller_id
		`+where+` ORDER BY o.created_at DESC, o.id DESC, oi.id`, args...)
	if err != nil {
		return nil, fmt.Errorf("load orders: %w", err)
	}
	defer rows.Close()

	orders := []models.Order{}
	index := map[int64]int{}
	var itemIDs []int64
	for rows.Next() {
		var o models.Order
		var it models.OrderItem
		if err := rows.Scan(&o.ID, &o.Status, &o.PaymentMethod, &o.PaymentRef, &o.TotalCents, &o.CreatedAt,
			&it.ID, &it.OfferID, &it.ProductID, &it.Quantity, &it.UnitPriceCents,
			&it.ProductSlug, &it.ProductName, &it.CoverURL, &it.Platform, &it.Region, &it.SellerName); err != nil {
			return nil, fmt.Errorf("scan order: %w", err)
		}
		pos, seen := index[o.ID]
		if !seen {
			pos = len(orders)
			index[o.ID] = pos
			o.CashbackCents = o.TotalCents * models.CashbackPercent / 100
			orders = append(orders, o)
		}
		orders[pos].Items = append(orders[pos].Items, it)
		itemIDs = append(itemIDs, it.ID)
	}
	if err := rows.Err(); err != nil {
		return nil, err
	}
	return r.attachKeys(ctx, orders, itemIDs)
}

func (r *OrderRepo) attachKeys(ctx context.Context, orders []models.Order, itemIDs []int64) ([]models.Order, error) {
	codes, err := r.keys.CodesByOrderItem(ctx, itemIDs)
	if err != nil {
		return nil, err
	}
	for i := range orders {
		for j := range orders[i].Items {
			item := &orders[i].Items[j]
			item.Keys = codes[item.ID]
		}
	}
	return orders, nil
}

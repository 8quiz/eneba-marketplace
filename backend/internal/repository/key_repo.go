package repository

import (
	"context"
	"database/sql"
	"errors"
	"fmt"
)

var ErrNotEnoughKeys = errors.New("not enough keys in stock")

type KeyRepo struct{ db *sql.DB }

func NewKeyRepo(db *sql.DB) *KeyRepo { return &KeyRepo{db: db} }

func (r *KeyRepo) Claim(ctx context.Context, tx DBTX, offerID, orderItemID int64, quantity int) ([]string, error) {
	rows, err := tx.QueryContext(ctx, `
		UPDATE activation_keys SET order_item_id = ?
		WHERE id IN (
			SELECT id FROM activation_keys
			WHERE offer_id = ? AND order_item_id IS NULL
			ORDER BY id LIMIT ?
		)
		RETURNING code`, orderItemID, offerID, quantity)
	if err != nil {
		return nil, fmt.Errorf("claim keys: %w", err)
	}
	defer rows.Close()

	var codes []string
	for rows.Next() {
		var code string
		if err := rows.Scan(&code); err != nil {
			return nil, fmt.Errorf("scan key: %w", err)
		}
		codes = append(codes, code)
	}
	if err := rows.Err(); err != nil {
		return nil, err
	}
	if len(codes) != quantity {
		return nil, ErrNotEnoughKeys
	}
	return codes, nil
}

func (r *KeyRepo) CodesByOrderItem(ctx context.Context, orderItemIDs []int64) (map[int64][]string, error) {
	out := map[int64][]string{}
	if len(orderItemIDs) == 0 {
		return out, nil
	}
	rows, err := r.db.QueryContext(ctx, `SELECT order_item_id, code FROM activation_keys
		WHERE order_item_id IN (`+placeholders(len(orderItemIDs))+`) ORDER BY id`, int64Args(orderItemIDs)...)
	if err != nil {
		return nil, fmt.Errorf("load keys: %w", err)
	}
	defer rows.Close()

	for rows.Next() {
		var itemID int64
		var code string
		if err := rows.Scan(&itemID, &code); err != nil {
			return nil, fmt.Errorf("scan key: %w", err)
		}
		out[itemID] = append(out[itemID], code)
	}
	return out, rows.Err()
}

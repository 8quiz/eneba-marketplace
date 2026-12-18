package repository

import (
	"context"
	"database/sql"
	"fmt"
)

type SearchDoc struct {
	ID         int64
	Name       string
	Keywords   string
	Popularity int
}

type SearchRepo struct{ db *sql.DB }

func NewSearchRepo(db *sql.DB) *SearchRepo { return &SearchRepo{db: db} }

func (r *SearchRepo) AllDocs(ctx context.Context) ([]SearchDoc, error) {
	rows, err := r.db.QueryContext(ctx, `SELECT id, name, keywords, popularity FROM products`)
	if err != nil {
		return nil, fmt.Errorf("load search docs: %w", err)
	}
	defer rows.Close()

	var docs []SearchDoc
	for rows.Next() {
		var d SearchDoc
		if err := rows.Scan(&d.ID, &d.Name, &d.Keywords, &d.Popularity); err != nil {
			return nil, fmt.Errorf("scan search doc: %w", err)
		}
		docs = append(docs, d)
	}
	return docs, rows.Err()
}

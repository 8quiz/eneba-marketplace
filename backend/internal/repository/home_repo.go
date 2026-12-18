package repository

import (
	"context"
	"database/sql"
	"errors"
	"fmt"

	"github.com/eneba-clone/backend/internal/models"
)

type BlockConfig struct {
	Type       string
	Title      string
	ItemLimit  int
	ViewAllURL string
}

type HomeRepo struct{ db *sql.DB }

func NewHomeRepo(db *sql.DB) *HomeRepo { return &HomeRepo{db: db} }

func (r *HomeRepo) Blocks(ctx context.Context) ([]BlockConfig, error) {
	rows, err := r.db.QueryContext(ctx, `SELECT type, title, item_limit, view_all_url FROM home_blocks
		WHERE enabled = 1 ORDER BY position`)
	if err != nil {
		return nil, fmt.Errorf("list home blocks: %w", err)
	}
	defer rows.Close()

	var blocks []BlockConfig
	for rows.Next() {
		var b BlockConfig
		if err := rows.Scan(&b.Type, &b.Title, &b.ItemLimit, &b.ViewAllURL); err != nil {
			return nil, fmt.Errorf("scan home block: %w", err)
		}
		blocks = append(blocks, b)
	}
	return blocks, rows.Err()
}

func (r *HomeRepo) Block(ctx context.Context, blockType string) (*BlockConfig, error) {
	var b BlockConfig
	err := r.db.QueryRowContext(ctx, `SELECT type, title, item_limit, view_all_url FROM home_blocks
		WHERE type = ? AND enabled = 1`, blockType).Scan(&b.Type, &b.Title, &b.ItemLimit, &b.ViewAllURL)
	if errors.Is(err, sql.ErrNoRows) {
		return nil, nil
	}
	if err != nil {
		return nil, fmt.Errorf("get home block: %w", err)
	}
	return &b, nil
}

func (r *HomeRepo) Banners(ctx context.Context, limit int) ([]models.Banner, error) {
	rows, err := r.db.QueryContext(ctx, `SELECT id, title, subtitle, image_url, thumb_url, link_url
		FROM banners ORDER BY position LIMIT ?`, limit)
	if err != nil {
		return nil, fmt.Errorf("list banners: %w", err)
	}
	defer rows.Close()

	banners := []models.Banner{}
	for rows.Next() {
		var b models.Banner
		if err := rows.Scan(&b.ID, &b.Title, &b.Subtitle, &b.ImageURL, &b.ThumbURL, &b.LinkURL); err != nil {
			return nil, fmt.Errorf("scan banner: %w", err)
		}
		banners = append(banners, b)
	}
	return banners, rows.Err()
}

func (r *HomeRepo) NavLinks(ctx context.Context, limit int) ([]models.NavLink, error) {
	rows, err := r.db.QueryContext(ctx, `SELECT id, label, icon, href FROM nav_links
		ORDER BY position LIMIT ?`, limit)
	if err != nil {
		return nil, fmt.Errorf("list nav links: %w", err)
	}
	defer rows.Close()

	links := []models.NavLink{}
	for rows.Next() {
		var l models.NavLink
		if err := rows.Scan(&l.ID, &l.Label, &l.Icon, &l.Href); err != nil {
			return nil, fmt.Errorf("scan nav link: %w", err)
		}
		links = append(links, l)
	}
	return links, rows.Err()
}

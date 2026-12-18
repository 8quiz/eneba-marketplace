package seed

import (
	"context"
	"database/sql"
	"fmt"
)

var categories = []struct{ slug, name string }{
	{"games", "Games"},
	{"gaming-gift-cards", "Gaming eCards"},
	{"egift-cards", "eGift Cards"},
	{"e-money", "E-money"},
}

var sellers = []struct {
	name    string
	rating  float64
	reviews int
}{
	{"GameVault", 4.9, 182344},
	{"KeyHunters", 4.8, 96512},
	{"PixelDeals", 4.7, 54120},
	{"BalticKeys", 4.9, 31877},
	{"LootLane", 4.6, 22903},
	{"CodeCrate", 4.5, 12455},
	{"NordicGames", 4.8, 8761},
	{"StarKeys", 4.3, 2210},
}

func insertCategories(ctx context.Context, tx *sql.Tx) (map[string]int64, error) {
	ids := map[string]int64{}
	for i, c := range categories {
		res, err := tx.ExecContext(ctx, `INSERT INTO categories (slug, name, position) VALUES (?, ?, ?)`,
			c.slug, c.name, i)
		if err != nil {
			return nil, fmt.Errorf("insert category: %w", err)
		}
		ids[c.slug], _ = res.LastInsertId()
	}
	return ids, nil
}

func insertSellers(ctx context.Context, tx *sql.Tx) ([]int64, error) {
	var ids []int64
	for _, s := range sellers {
		res, err := tx.ExecContext(ctx, `INSERT INTO sellers (name, rating, reviews_count) VALUES (?, ?, ?)`,
			s.name, s.rating, s.reviews)
		if err != nil {
			return nil, fmt.Errorf("insert seller: %w", err)
		}
		id, _ := res.LastInsertId()
		ids = append(ids, id)
	}
	return ids, nil
}

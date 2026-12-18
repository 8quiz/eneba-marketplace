package seed

import (
	"context"
	"database/sql"
	"fmt"
	"log"
	"strings"
	"unicode"
)

func Run(ctx context.Context, db *sql.DB) error {
	var count int
	if err := db.QueryRowContext(ctx, "SELECT COUNT(*) FROM products").Scan(&count); err != nil {
		return fmt.Errorf("count products: %w", err)
	}
	if count > 0 {
		log.Printf("seed: %d products already present, skipping", count)
		return nil
	}

	tx, err := db.BeginTx(ctx, nil)
	if err != nil {
		return err
	}
	defer tx.Rollback()

	categoryIDs, err := insertCategories(ctx, tx)
	if err != nil {
		return err
	}
	if err := insertHomeContent(ctx, tx); err != nil {
		return err
	}
	sellerIDs, err := insertSellers(ctx, tx)
	if err != nil {
		return err
	}
	products, err := insertProducts(ctx, tx, categoryIDs)
	if err != nil {
		return err
	}
	offers, keys, err := insertOffersAndKeys(ctx, tx, products, sellerIDs)
	if err != nil {
		return err
	}
	if err := tx.Commit(); err != nil {
		return fmt.Errorf("commit seed: %w", err)
	}
	log.Printf("seed: %d products, %d sellers, %d offers, %d keys", len(products), len(sellerIDs), offers, keys)
	return nil
}

type seededProduct struct {
	ID        int64
	Kind      string
	MSRPCents int64
}

func insertProducts(ctx context.Context, tx *sql.Tx, categoryIDs map[string]int64) ([]seededProduct, error) {
	stmt, err := tx.PrepareContext(ctx, `INSERT INTO products (slug, name, kind, category_id, platform,
		region, cover_url, description, developer, publisher, release_date, keywords, msrp_cents, popularity)
		VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`)
	if err != nil {
		return nil, err
	}
	defer stmt.Close()

	var out []seededProduct
	for _, p := range append(games(), giftCards()...) {
		categoryID, ok := categoryIDs[p.Category]
		if !ok {
			return nil, fmt.Errorf("product %q: unknown category %q", p.Name, p.Category)
		}
		res, err := stmt.ExecContext(ctx, slugify(p.Name), p.Name, p.Kind, categoryID, p.Platform,
			p.Region, p.Cover, p.Description, p.Developer, p.Publisher, p.Release, p.Keywords, p.MSRP, p.Popularity)
		if err != nil {
			return nil, fmt.Errorf("insert product %q: %w", p.Name, err)
		}
		id, _ := res.LastInsertId()
		out = append(out, seededProduct{ID: id, Kind: p.Kind, MSRPCents: p.MSRP})
	}
	return out, nil
}

func slugify(name string) string {
	var b strings.Builder
	dash := false
	for _, r := range strings.ToLower(name) {
		if unicode.IsLetter(r) || unicode.IsDigit(r) {
			b.WriteRune(r)
			dash = false
		} else if !dash && b.Len() > 0 {
			b.WriteByte('-')
			dash = true
		}
	}
	return strings.TrimSuffix(b.String(), "-")
}

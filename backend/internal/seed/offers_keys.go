package seed

import (
	"context"
	crand "crypto/rand"
	"database/sql"
	"fmt"
	"math/rand/v2"
)

const rngSeedA, rngSeedB = 2027, 42

func insertOffersAndKeys(ctx context.Context, tx *sql.Tx, products []seededProduct, sellerIDs []int64) (int, int, error) {
	rng := rand.New(rand.NewPCG(rngSeedA, rngSeedB))

	offerStmt, err := tx.PrepareContext(ctx, `INSERT INTO offers (product_id, seller_id, price_cents) VALUES (?, ?, ?)`)
	if err != nil {
		return 0, 0, err
	}
	defer offerStmt.Close()
	keyStmt, err := tx.PrepareContext(ctx, `INSERT INTO activation_keys (offer_id, code) VALUES (?, ?)`)
	if err != nil {
		return 0, 0, err
	}
	defer keyStmt.Close()

	offers, keys := 0, 0
	for _, p := range products {
		sellerCount := 2 + rng.IntN(4)
		for _, idx := range rng.Perm(len(sellerIDs))[:sellerCount] {
			res, err := offerStmt.ExecContext(ctx, p.ID, sellerIDs[idx], offerPrice(p, rng))
			if err != nil {
				return 0, 0, fmt.Errorf("insert offer: %w", err)
			}
			offerID, _ := res.LastInsertId()
			offers++

			for range 5 + rng.IntN(21) {
				if _, err := keyStmt.ExecContext(ctx, offerID, newKeyCode()); err != nil {
					return 0, 0, fmt.Errorf("insert key: %w", err)
				}
				keys++
			}
		}
	}
	return offers, keys, nil
}

func offerPrice(p seededProduct, rng *rand.Rand) int64 {
	factor := 0.93 + rng.Float64()*0.12
	if p.Kind == "game" {
		factor = 0.45 + rng.Float64()*0.50
	}
	cents := int64(float64(p.MSRPCents) * factor)
	return max(cents/10*10+9, 99)
}

const keyAlphabet = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789"

func newKeyCode() string {
	buf := make([]byte, 15)
	_, _ = crand.Read(buf)
	code := make([]byte, 0, 17)
	for i, b := range buf {
		if i > 0 && i%5 == 0 {
			code = append(code, '-')
		}
		code = append(code, keyAlphabet[int(b)%len(keyAlphabet)])
	}
	return string(code)
}

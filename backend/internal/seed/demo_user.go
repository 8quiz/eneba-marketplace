package seed

import (
	"context"
	"database/sql"
	"fmt"

	"golang.org/x/crypto/bcrypt"
)

const (
	DemoEmail       = "demo@eneba.test"
	DemoPassword    = "demo-password"
	demoDisplayName = "Demo Gamer"
)

func EnsureDemoUser(ctx context.Context, db *sql.DB) error {
	var exists bool
	err := db.QueryRowContext(ctx, `SELECT EXISTS(SELECT 1 FROM users WHERE email = ?)`, DemoEmail).Scan(&exists)
	if err != nil || exists {
		return err
	}

	hash, err := bcrypt.GenerateFromPassword([]byte(DemoPassword), bcrypt.DefaultCost)
	if err != nil {
		return fmt.Errorf("hash demo password: %w", err)
	}
	_, err = db.ExecContext(ctx, `INSERT OR IGNORE INTO users (email, password_hash, display_name) VALUES (?, ?, ?)`,
		DemoEmail, string(hash), demoDisplayName)
	return err
}

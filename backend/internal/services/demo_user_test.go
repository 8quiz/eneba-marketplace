package services_test

import (
	"context"
	"path/filepath"
	"testing"
	"time"

	"github.com/eneba-clone/backend/internal/auth"
	"github.com/eneba-clone/backend/internal/database"
	"github.com/eneba-clone/backend/internal/repository"
	"github.com/eneba-clone/backend/internal/seed"
	"github.com/eneba-clone/backend/internal/services"
)

func TestDemoUserCanLogInAndIsCreatedOnce(t *testing.T) {
	ctx := context.Background()
	db, err := database.Open(filepath.Join(t.TempDir(), "demo.db"))
	if err != nil {
		t.Fatal(err)
	}
	t.Cleanup(func() { db.Close() })
	if err := database.Migrate(ctx, db); err != nil {
		t.Fatal(err)
	}

	for range 2 {
		if err := seed.EnsureDemoUser(ctx, db); err != nil {
			t.Fatal(err)
		}
	}
	var count int
	if err := db.QueryRow(`SELECT COUNT(*) FROM users`).Scan(&count); err != nil || count != 1 {
		t.Fatalf("want exactly 1 user, got %d (err %v)", count, err)
	}

	authSvc := services.NewAuthService(repository.NewUserRepo(db), auth.NewTokens("test", time.Hour))
	if _, err := authSvc.Login(ctx, seed.DemoEmail, seed.DemoPassword); err != nil {
		t.Fatalf("demo login failed: %v", err)
	}
}

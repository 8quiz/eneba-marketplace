package home

import (
	"context"

	"github.com/eneba-clone/backend/internal/repository"
)

type CategoryNav struct{ repo *repository.HomeRepo }

func (c CategoryNav) Load(ctx context.Context, limit int) (any, error) {
	return c.repo.NavLinks(ctx, limit)
}

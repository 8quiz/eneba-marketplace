package home

import (
	"context"

	"github.com/eneba-clone/backend/internal/repository"
)

type HeroBanner struct{ repo *repository.HomeRepo }

func (b HeroBanner) Load(ctx context.Context, limit int) (any, error) {
	return b.repo.Banners(ctx, limit)
}

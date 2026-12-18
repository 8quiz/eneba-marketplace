package home

import (
	"context"

	"github.com/eneba-clone/backend/internal/repository"
)

type TrendingDeals struct{ products *repository.ProductRepo }

func (t TrendingDeals) Load(ctx context.Context, limit int) (any, error) {
	return t.products.TrendingDeals(ctx, limit)
}

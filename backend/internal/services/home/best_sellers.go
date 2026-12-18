package home

import (
	"context"

	"github.com/eneba-clone/backend/internal/repository"
)

type BestSellers struct{ products *repository.ProductRepo }

func (b BestSellers) Load(ctx context.Context, limit int) (any, error) {
	return b.products.BestSellers(ctx, limit)
}

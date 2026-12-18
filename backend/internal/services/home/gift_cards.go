package home

import (
	"context"

	"github.com/eneba-clone/backend/internal/repository"
)

type GiftCards struct{ products *repository.ProductRepo }

func (g GiftCards) Load(ctx context.Context, limit int) (any, error) {
	return g.products.GiftCards(ctx, limit)
}

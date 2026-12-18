package home

import (
	"context"

	"github.com/eneba-clone/backend/internal/apperr"
	"github.com/eneba-clone/backend/internal/models"
	"github.com/eneba-clone/backend/internal/repository"
)

type Provider interface {
	Load(ctx context.Context, limit int) (any, error)
}

type Registry struct {
	layout    *repository.HomeRepo
	providers map[string]Provider
}

func NewRegistry(homeRepo *repository.HomeRepo, products *repository.ProductRepo) *Registry {
	return &Registry{
		layout: homeRepo,
		providers: map[string]Provider{
			"hero-banner":    HeroBanner{repo: homeRepo},
			"category-nav":   CategoryNav{repo: homeRepo},
			"best-sellers":   BestSellers{products: products},
			"trending-deals": TrendingDeals{products: products},
			"gift-cards":     GiftCards{products: products},
		},
	}
}

func (r *Registry) Layout(ctx context.Context) ([]models.HomeBlock, error) {
	configs, err := r.layout.Blocks(ctx)
	if err != nil {
		return nil, err
	}
	blocks := []models.HomeBlock{}
	for _, c := range configs {
		if _, known := r.providers[c.Type]; !known {
			continue
		}
		blocks = append(blocks, models.HomeBlock{
			Type:       c.Type,
			Title:      c.Title,
			Endpoint:   "/api/home/blocks/" + c.Type,
			ViewAllURL: c.ViewAllURL,
		})
	}
	return blocks, nil
}

func (r *Registry) Block(ctx context.Context, blockType string) (*models.HomeBlockData, error) {
	provider, known := r.providers[blockType]
	if !known {
		return nil, apperr.NotFound("Unknown homepage block.")
	}
	config, err := r.layout.Block(ctx, blockType)
	if err != nil {
		return nil, err
	}
	if config == nil {
		return nil, apperr.NotFound("Homepage block is disabled.")
	}

	items, err := provider.Load(ctx, config.ItemLimit)
	if err != nil {
		return nil, err
	}
	return &models.HomeBlockData{Type: config.Type, Title: config.Title, ViewAllURL: config.ViewAllURL, Items: items}, nil
}

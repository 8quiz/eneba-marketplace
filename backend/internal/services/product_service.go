package services

import (
	"context"

	"github.com/eneba-clone/backend/internal/apperr"
	"github.com/eneba-clone/backend/internal/models"
	"github.com/eneba-clone/backend/internal/repository"
)

const relatedLimit = 6

type ProductService struct {
	products *repository.ProductRepo
	offers   *repository.OfferRepo
}

func NewProductService(p *repository.ProductRepo, o *repository.OfferRepo) *ProductService {
	return &ProductService{products: p, offers: o}
}

func (s *ProductService) Get(ctx context.Context, slug string) (*models.ProductDetail, error) {
	product, err := s.products.GetBySlug(ctx, slug)
	if err != nil {
		return nil, err
	}
	if product == nil {
		return nil, apperr.NotFound("Product not found.")
	}

	if product.Offers, err = s.offers.ListByProduct(ctx, product.ID); err != nil {
		return nil, err
	}
	if product.Related, err = s.products.Related(ctx, product.CategorySlug, product.ID, relatedLimit); err != nil {
		return nil, err
	}
	return product, nil
}

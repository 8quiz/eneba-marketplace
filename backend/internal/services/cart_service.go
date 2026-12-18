package services

import (
	"context"
	"slices"

	"github.com/eneba-clone/backend/internal/apperr"
	"github.com/eneba-clone/backend/internal/models"
	"github.com/eneba-clone/backend/internal/repository"
)

const (
	maxCartLines   = 20
	maxLineQty     = 10
	problemGone    = "unavailable"
	problemNoStock = "insufficient_stock"
)

type CartService struct {
	db     repository.DBTX
	offers *repository.OfferRepo
}

func NewCartService(db repository.DBTX, offers *repository.OfferRepo) *CartService {
	return &CartService{db: db, offers: offers}
}

func (s *CartService) Validate(ctx context.Context, items []models.CartItem) (models.CartSummary, error) {
	return s.Price(ctx, s.db, items)
}

func (s *CartService) Price(ctx context.Context, db repository.DBTX, items []models.CartItem) (models.CartSummary, error) {
	merged, err := mergeItems(items)
	if err != nil {
		return models.CartSummary{}, err
	}

	ids := make([]int64, len(merged))
	for i, it := range merged {
		ids[i] = it.OfferID
	}
	live, err := s.offers.CartLines(ctx, db, ids)
	if err != nil {
		return models.CartSummary{}, err
	}

	summary := models.CartSummary{Lines: []models.CartLine{}, Valid: true}
	for _, it := range merged {
		line, found := live[it.OfferID]
		line.OfferID = it.OfferID
		line.Quantity = it.Quantity
		switch {
		case !found:
			line.Problem = problemGone
		case line.Available < it.Quantity:
			line.Problem = problemNoStock
		default:
			line.LineTotalCents = line.UnitPriceCents * int64(it.Quantity)
			summary.TotalCents += line.LineTotalCents
			summary.ItemCount += it.Quantity
		}
		if line.Problem != "" {
			summary.Valid = false
		}
		summary.Lines = append(summary.Lines, line)
	}
	summary.CashbackCents = summary.TotalCents * models.CashbackPercent / 100
	return summary, nil
}

func mergeItems(items []models.CartItem) ([]models.CartItem, error) {
	if len(items) == 0 {
		return nil, apperr.Invalid("empty_cart", "Your cart is empty.")
	}
	var merged []models.CartItem
	for _, it := range items {
		if it.OfferID <= 0 || it.Quantity <= 0 {
			return nil, apperr.Invalid("invalid_item", "Each item needs an offerId and a positive quantity.")
		}
		idx := slices.IndexFunc(merged, func(m models.CartItem) bool { return m.OfferID == it.OfferID })
		if idx >= 0 {
			merged[idx].Quantity += it.Quantity
		} else {
			merged = append(merged, it)
		}
	}
	if len(merged) > maxCartLines {
		return nil, apperr.Invalid("cart_too_large", "Too many different items in the cart.")
	}
	for _, it := range merged {
		if it.Quantity > maxLineQty {
			return nil, apperr.Invalid("quantity_too_large", "You can buy at most 10 keys of one offer.")
		}
	}
	return merged, nil
}

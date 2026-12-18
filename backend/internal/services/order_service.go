package services

import (
	"context"

	"github.com/eneba-clone/backend/internal/apperr"
	"github.com/eneba-clone/backend/internal/models"
	"github.com/eneba-clone/backend/internal/repository"
)

type OrderService struct {
	orders *repository.OrderRepo
}

func NewOrderService(orders *repository.OrderRepo) *OrderService {
	return &OrderService{orders: orders}
}

func (s *OrderService) List(ctx context.Context, userID int64) ([]models.Order, error) {
	return s.orders.ListByUser(ctx, userID)
}

func (s *OrderService) Get(ctx context.Context, userID, orderID int64) (*models.Order, error) {
	order, err := s.orders.GetForUser(ctx, orderID, userID)
	if err != nil {
		return nil, err
	}
	if order == nil {
		return nil, apperr.NotFound("Order not found.")
	}
	return order, nil
}

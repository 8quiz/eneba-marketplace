package models

type Seller struct {
	ID           int64   `json:"id"`
	Name         string  `json:"name"`
	Rating       float64 `json:"rating"`
	ReviewsCount int     `json:"reviewsCount"`
}

type Offer struct {
	ID         int64  `json:"id"`
	ProductID  int64  `json:"productId"`
	Seller     Seller `json:"seller"`
	PriceCents int64  `json:"priceCents"`
	Stock      int    `json:"stock"`
}

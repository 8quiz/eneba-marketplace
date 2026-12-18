package models

type Order struct {
	ID            int64       `json:"id"`
	Status        string      `json:"status"`
	PaymentMethod string      `json:"paymentMethod"`
	PaymentRef    string      `json:"paymentRef"`
	TotalCents    int64       `json:"totalCents"`
	CashbackCents int64       `json:"cashbackCents"`
	CreatedAt     string      `json:"createdAt"`
	Items         []OrderItem `json:"items"`
}

type OrderItem struct {
	ID             int64    `json:"id"`
	OfferID        int64    `json:"offerId"`
	ProductID      int64    `json:"productId"`
	ProductSlug    string   `json:"productSlug"`
	ProductName    string   `json:"productName"`
	CoverURL       string   `json:"coverUrl"`
	Platform       string   `json:"platform"`
	Region         string   `json:"region"`
	SellerName     string   `json:"sellerName"`
	Quantity       int      `json:"quantity"`
	UnitPriceCents int64    `json:"unitPriceCents"`
	Keys           []string `json:"keys"`
}

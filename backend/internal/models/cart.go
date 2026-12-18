package models

type CartItem struct {
	OfferID  int64 `json:"offerId"`
	Quantity int   `json:"quantity"`
}

type CartLine struct {
	OfferID        int64  `json:"offerId"`
	ProductID      int64  `json:"productId"`
	ProductSlug    string `json:"productSlug"`
	ProductName    string `json:"productName"`
	CoverURL       string `json:"coverUrl"`
	Platform       string `json:"platform"`
	Region         string `json:"region"`
	SellerName     string `json:"sellerName"`
	UnitPriceCents int64  `json:"unitPriceCents"`
	Quantity       int    `json:"quantity"`
	Available      int    `json:"available"`
	LineTotalCents int64  `json:"lineTotalCents"`
	Problem        string `json:"problem,omitempty"`
}

type CartSummary struct {
	Lines         []CartLine `json:"lines"`
	ItemCount     int        `json:"itemCount"`
	TotalCents    int64      `json:"totalCents"`
	CashbackCents int64      `json:"cashbackCents"`
	Valid         bool       `json:"valid"`
}

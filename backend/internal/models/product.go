package models

type ProductSummary struct {
	ID              int64  `json:"id"`
	Slug            string `json:"slug"`
	Name            string `json:"name"`
	Kind            string `json:"kind"`
	Platform        string `json:"platform"`
	Region          string `json:"region"`
	CoverURL        string `json:"coverUrl"`
	CategorySlug    string `json:"categorySlug"`
	CategoryName    string `json:"categoryName"`
	MSRPCents       int64  `json:"msrpCents"`
	FromPriceCents  int64  `json:"fromPriceCents"`
	DiscountPercent int    `json:"discountPercent"`
	CashbackCents   int64  `json:"cashbackCents"`
	OfferCount      int    `json:"offerCount"`
	UnitsSold       int    `json:"unitsSold"`
}

type ProductDetail struct {
	ProductSummary
	Description string           `json:"description"`
	Developer   string           `json:"developer"`
	Publisher   string           `json:"publisher"`
	ReleaseDate string           `json:"releaseDate"`
	Offers      []Offer          `json:"offers"`
	Related     []ProductSummary `json:"related"`
}

type SearchResult struct {
	ProductSummary
	Score float64 `json:"score"`
}

const CashbackPercent = 5

func (p *ProductSummary) ComputePricing() {
	p.CashbackCents = p.FromPriceCents * CashbackPercent / 100
	if p.MSRPCents <= 0 || p.FromPriceCents <= 0 || p.FromPriceCents >= p.MSRPCents {
		p.DiscountPercent = 0
		return
	}
	p.DiscountPercent = int((p.MSRPCents - p.FromPriceCents) * 100 / p.MSRPCents)
}

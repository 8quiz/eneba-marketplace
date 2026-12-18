package models

type Page[T any] struct {
	Items      []T `json:"items"`
	Total      int `json:"total"`
	Page       int `json:"page"`
	PageSize   int `json:"pageSize"`
	TotalPages int `json:"totalPages"`
}

type FilterOption struct {
	Value string `json:"value"`
	Label string `json:"label"`
	Count int    `json:"count"`
}

type Facets struct {
	Platforms     []FilterOption `json:"platforms"`
	Regions       []FilterOption `json:"regions"`
	Categories    []FilterOption `json:"categories"`
	MinPriceCents int64          `json:"minPriceCents"`
	MaxPriceCents int64          `json:"maxPriceCents"`
	Sorts         []FilterOption `json:"sorts"`
}

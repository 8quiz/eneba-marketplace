package repository

import "strings"

const (
	SortPopular   = "popular"
	SortPriceAsc  = "price_asc"
	SortPriceDesc = "price_desc"
	SortNewest    = "newest"
	SortOldest    = "oldest"
	SortNameAsc   = "name_asc"
	SortNameDesc  = "name_desc"
	SortRelevance = "relevance"
)

var orderClauses = map[string]string{
	SortPopular:   "ORDER BY units_sold + popularity DESC, id",
	SortPriceAsc:  "ORDER BY from_price_cents ASC, id",
	SortPriceDesc: "ORDER BY from_price_cents DESC, id",
	SortNewest:    "ORDER BY release_date = '', release_date DESC, id",
	SortOldest:    "ORDER BY release_date = '', release_date ASC, id",
	SortNameAsc:   "ORDER BY name COLLATE NOCASE ASC, id",
	SortNameDesc:  "ORDER BY name COLLATE NOCASE DESC, id",
}

func IsValidSort(sort string) bool {
	_, ok := orderClauses[sort]
	return ok || sort == SortRelevance
}

func buildOrder(f CatalogFilter) (string, []any) {
	if f.Sort == SortRelevance && len(f.RankedIDs) > 0 {
		var sb strings.Builder
		args := make([]any, 0, len(f.RankedIDs)*2)
		sb.WriteString("ORDER BY CASE id")
		for i, id := range f.RankedIDs {
			sb.WriteString(" WHEN ? THEN ?")
			args = append(args, id, i)
		}
		sb.WriteString(" END")
		return sb.String(), args
	}
	if clause, ok := orderClauses[f.Sort]; ok {
		return clause, nil
	}
	return orderClauses[SortPopular], nil
}

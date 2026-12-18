package repository

import (
	"reflect"
	"strings"
	"testing"
)

func TestBuildWhereOnlyBindsUserInput(t *testing.T) {
	f := CatalogFilter{
		Platforms:     []string{"Steam", "PSN'; DROP TABLE users;--"},
		Categories:    []string{"games"},
		MinPriceCents: 500,
		MaxPriceCents: 3000,
	}
	where, args := buildWhere(f)

	if strings.Contains(where, "DROP") {
		t.Fatalf("user input leaked into SQL: %s", where)
	}
	wantWhere := "WHERE offer_count > 0 AND LOWER(platform) IN (?, ?) AND LOWER(category_slug) IN (?)" +
		" AND from_price_cents >= ? AND from_price_cents <= ?"
	if where != wantWhere {
		t.Errorf("where =\n%s\nwant\n%s", where, wantWhere)
	}
	wantArgs := []any{"steam", "psn'; drop table users;--", "games", int64(500), int64(3000)}
	if !reflect.DeepEqual(args, wantArgs) {
		t.Errorf("args = %v, want %v", args, wantArgs)
	}
}

func TestBuildWhereRestrictsToSearchHits(t *testing.T) {
	where, args := buildWhere(CatalogFilter{RankedIDs: []int64{7, 3}})
	if !strings.HasSuffix(where, "id IN (?, ?)") || len(args) != 2 {
		t.Errorf("where = %s, args = %v", where, args)
	}
}

func TestBuildOrder(t *testing.T) {
	cases := map[string]string{
		SortPriceAsc:  "ORDER BY from_price_cents ASC, id",
		SortPriceDesc: "ORDER BY from_price_cents DESC, id",
		SortPopular:   "ORDER BY units_sold + popularity DESC, id",
		SortNewest:    "ORDER BY release_date = '', release_date DESC, id",
		SortOldest:    "ORDER BY release_date = '', release_date ASC, id",
		SortNameAsc:   "ORDER BY name COLLATE NOCASE ASC, id",
		SortNameDesc:  "ORDER BY name COLLATE NOCASE DESC, id",
		"":            "ORDER BY units_sold + popularity DESC, id",
		"bogus":       "ORDER BY units_sold + popularity DESC, id",
	}
	for sort, want := range cases {
		if got, _ := buildOrder(CatalogFilter{Sort: sort}); got != want {
			t.Errorf("sort %q: got %q, want %q", sort, got, want)
		}
	}

	got, args := buildOrder(CatalogFilter{Sort: SortRelevance, RankedIDs: []int64{9, 4}})
	if got != "ORDER BY CASE id WHEN ? THEN ? WHEN ? THEN ? END" {
		t.Errorf("relevance order = %q", got)
	}
	if !reflect.DeepEqual(args, []any{int64(9), 0, int64(4), 1}) {
		t.Errorf("relevance args = %v", args)
	}
}

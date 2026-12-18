package seed

import (
	"strings"
	"testing"
)

func TestSlugify(t *testing.T) {
	cases := map[string]string{
		"Baldur's Gate 3 Steam Key GLOBAL":                     "baldur-s-gate-3-steam-key-global",
		"Forza Horizon 5 Xbox Series X|S / Windows Key GLOBAL": "forza-horizon-5-xbox-series-x-s-windows-key-global",
		"  Hades II  ": "hades-ii",
	}
	for in, want := range cases {
		if got := slugify(in); got != want {
			t.Errorf("slugify(%q) = %q, want %q", in, got, want)
		}
	}
}

func TestKeyCodeFormat(t *testing.T) {
	code := newKeyCode()
	parts := strings.Split(code, "-")
	if len(parts) != 3 {
		t.Fatalf("code %q should have 3 groups", code)
	}
	for _, p := range parts {
		if len(p) != 5 || strings.ContainsAny(p, "01IO") {
			t.Errorf("bad group %q in %q", p, code)
		}
	}
}

func TestCatalogIsLargeAndSlugsUnique(t *testing.T) {
	all := append(games(), giftCards()...)
	if len(all) < 16 {
		t.Fatalf("want at least 16 products, got %d", len(all))
	}
	seen := map[string]bool{}
	for _, p := range all {
		slug := slugify(p.Name)
		if seen[slug] {
			t.Errorf("duplicate slug %q", slug)
		}
		seen[slug] = true
	}
}

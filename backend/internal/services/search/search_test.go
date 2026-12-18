package search

import "testing"

func TestEditDistance(t *testing.T) {
	cases := []struct {
		a, b string
		want int
	}{
		{"", "", 0},
		{"abc", "", 3},
		{"elden", "elden", 0},
		{"eldn", "elden", 1},
		{"cyberpnk", "cyberpunk", 1},
		{"kitten", "sitting", 3},
		{"pokémon", "pokemon", 1},
		{"rign", "ring", 1},
	}
	for _, c := range cases {
		if got := EditDistance(c.a, c.b); got != c.want {
			t.Errorf("EditDistance(%q, %q) = %d, want %d", c.a, c.b, got, c.want)
		}
	}
}

func TestNormalize(t *testing.T) {
	if got := Normalize("  Marvel's Spider-Man 2!! "); got != "marvel s spider man 2" {
		t.Errorf("Normalize = %q", got)
	}
}

var testDocs = []Doc{
	{ID: 1, Name: "ELDEN RING Steam Key GLOBAL", Popularity: 91},
	{ID: 2, Name: "Cyberpunk 2077 GOG Key GLOBAL", Popularity: 88},
	{ID: 3, Name: "Grand Theft Auto V Enhanced Steam Key GLOBAL", Keywords: "gta 5 gtav", Popularity: 98},
	{ID: 4, Name: "The Witcher 3: Wild Hunt GOG Key GLOBAL", Popularity: 78},
	{ID: 5, Name: "Marvel's Spider-Man 2 Steam Key GLOBAL", Popularity: 79},
	{ID: 6, Name: "Steam Wallet Gift Card 20 EUR Steam Key EUROPE", Popularity: 97},
}

func TestSearchFindsTyposAndPartials(t *testing.T) {
	ix := NewIndex(testDocs)
	cases := []struct {
		query  string
		wantID int64
	}{
		{"elden ring", 1},
		{"eldn rign", 1},
		{"eldn rng", 1},
		{"cyberpnk", 2},
		{"cyberp", 2},
		{"witchr", 4},
		{"gta 5", 3},
		{"spiderman", 5},
		{"grand theft", 3},
	}
	for _, c := range cases {
		hits := ix.Search(c.query, 5)
		if len(hits) == 0 || hits[0].ID != c.wantID {
			t.Errorf("Search(%q) top hit = %v, want id %d", c.query, hits, c.wantID)
		}
	}
}

func TestSearchRejectsNoise(t *testing.T) {
	ix := NewIndex(testDocs)
	for _, q := range []string{"", "x", "zzzzqqq", "minecraft", "rng xyz"} {
		if hits := ix.Search(q, 5); len(hits) != 0 {
			t.Errorf("Search(%q) = %v, want no hits", q, hits)
		}
	}
}

func TestSearchRanksByScoreThenPopularity(t *testing.T) {
	ix := NewIndex(testDocs)
	if hits := ix.Search("steam", 10); len(hits) < 3 || hits[0].ID != 6 {
		t.Fatalf("want Steam Wallet (prefix match) first, got %v", hits)
	}

	hits := ix.Search("key global", 10)
	if len(hits) != 5 || hits[0].ID != 3 {
		t.Fatalf("want 5 hits with GTA V (most popular) first, got %v", hits)
	}
	for i := 1; i < len(hits); i++ {
		if hits[i].Score > hits[i-1].Score {
			t.Errorf("hits not sorted by score: %v", hits)
		}
	}
}

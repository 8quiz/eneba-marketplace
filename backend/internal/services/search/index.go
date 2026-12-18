package search

import (
	"maps"
	"sort"
	"sync"
	"unicode/utf8"
)

const MinQueryLength = 2

type Doc struct {
	ID         int64
	Name       string
	Keywords   string
	Popularity int
}

type Hit struct {
	ID    int64
	Score float64
}

type entry struct {
	id         int64
	popularity int
	name       string
	text       string
	compact    string
	tokens     []string
	grams      map[string]struct{}
}

type Index struct {
	mu      sync.RWMutex
	entries []entry
}

func NewIndex(docs []Doc) *Index {
	ix := &Index{}
	ix.Rebuild(docs)
	return ix
}

func (ix *Index) Rebuild(docs []Doc) {
	entries := make([]entry, 0, len(docs))
	for _, d := range docs {
		name := Normalize(d.Name)
		text := Normalize(d.Name + " " + d.Keywords)
		tokens := Tokens(text)

		grams := Trigrams(Compact(text))
		for _, t := range tokens {
			maps.Copy(grams, Trigrams(t))
		}
		entries = append(entries, entry{
			id: d.ID, popularity: d.Popularity, name: name, text: text,
			compact: Compact(text), tokens: tokens, grams: grams,
		})
	}
	ix.mu.Lock()
	ix.entries = entries
	ix.mu.Unlock()
}

func (ix *Index) Search(rawQuery string, limit int) []Hit {
	q := newQuery(rawQuery)
	if utf8.RuneCountInString(q.compact) < MinQueryLength {
		return nil
	}

	ix.mu.RLock()
	defer ix.mu.RUnlock()

	type ranked struct {
		hit        Hit
		popularity int
	}
	var matches []ranked
	for i := range ix.entries {
		e := &ix.entries[i]
		if s := score(q, e); s >= MinScore {
			matches = append(matches, ranked{Hit{ID: e.id, Score: s}, e.popularity})
		}
	}

	sort.Slice(matches, func(a, b int) bool {
		if matches[a].hit.Score != matches[b].hit.Score {
			return matches[a].hit.Score > matches[b].hit.Score
		}
		return matches[a].popularity > matches[b].popularity
	})

	if limit > 0 && len(matches) > limit {
		matches = matches[:limit]
	}
	hits := make([]Hit, len(matches))
	for i, m := range matches {
		hits[i] = m.hit
	}
	return hits
}

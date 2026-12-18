package search

import "strings"

const (
	scoreExact     = 1.00
	scorePrefix    = 0.95
	scoreSubstring = 0.90
	scoreCompact   = 0.85
	weightTokens   = 0.85
	weightTrigrams = 0.75

	MinScore = 0.5
)

type query struct {
	text    string
	compact string
	tokens  []string
	grams   map[string]struct{}
}

func newQuery(raw string) query {
	text := Normalize(raw)
	compact := Compact(text)
	return query{text: text, compact: compact, tokens: Tokens(text), grams: Trigrams(compact)}
}

func score(q query, e *entry) float64 {
	switch {
	case e.name == q.text:
		return scoreExact
	case strings.HasPrefix(e.name, q.text):
		return scorePrefix
	case strings.Contains(e.text, q.text):
		return scoreSubstring
	case len(q.compact) >= 3 && strings.Contains(e.compact, q.compact):
		return scoreCompact
	}
	tokens := tokenScore(q.tokens, e.tokens) * weightTokens
	trigrams := TrigramCoverage(q.grams, e.grams) * weightTrigrams
	return max(tokens, trigrams)
}

func tokenScore(queryTokens, entryTokens []string) float64 {
	if len(queryTokens) == 0 {
		return 0
	}
	total := 0.0
	for _, qt := range queryTokens {
		total += bestTokenMatch(qt, entryTokens)
	}
	return total / float64(len(queryTokens))
}

func bestTokenMatch(q string, tokens []string) float64 {
	qLen := len([]rune(q))
	allowed := MaxTypos(qLen)
	best := 0.0

	for _, t := range tokens {
		if t == q {
			return 1
		}
		if qLen >= 2 && strings.HasPrefix(t, q) {
			best = max(best, 0.9)
			continue
		}
		if allowed == 0 {
			if qLen >= 3 && MissingOneLetter(q, t) {
				best = max(best, 0.85)
			}
			continue
		}
		if d := EditDistance(q, t); d <= allowed {
			best = max(best, 1-0.15*float64(d))
			continue
		}
		if tRunes := []rune(t); len(tRunes) > qLen {
			if d := EditDistance(q, string(tRunes[:qLen])); d <= allowed {
				best = max(best, 0.8-0.15*float64(d))
			}
		}
	}
	return best
}

package search

func Trigrams(text string) map[string]struct{} {
	padded := []rune("  " + text + " ")
	grams := make(map[string]struct{}, len(padded))
	for i := 0; i+3 <= len(padded); i++ {
		grams[string(padded[i:i+3])] = struct{}{}
	}
	return grams
}

func TrigramCoverage(query, target map[string]struct{}) float64 {
	if len(query) == 0 {
		return 0
	}
	shared := 0
	for gram := range query {
		if _, ok := target[gram]; ok {
			shared++
		}
	}
	return float64(shared) / float64(len(query))
}

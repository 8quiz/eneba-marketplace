package search

import (
	"strings"
	"unicode"
)

func Normalize(s string) string {
	var b strings.Builder
	b.Grow(len(s))
	lastSpace := true
	for _, r := range strings.ToLower(s) {
		if unicode.IsLetter(r) || unicode.IsDigit(r) {
			b.WriteRune(r)
			lastSpace = false
			continue
		}
		if !lastSpace {
			b.WriteByte(' ')
			lastSpace = true
		}
	}
	return strings.TrimSpace(b.String())
}

func Tokens(normalized string) []string {
	return strings.Fields(normalized)
}

func Compact(normalized string) string {
	return strings.ReplaceAll(normalized, " ", "")
}

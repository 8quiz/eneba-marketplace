package search

func EditDistance(a, b string) int {
	ra, rb := []rune(a), []rune(b)
	if len(ra) == 0 {
		return len(rb)
	}
	if len(rb) == 0 {
		return len(ra)
	}

	prevPrev := make([]int, len(rb)+1)
	prev := make([]int, len(rb)+1)
	curr := make([]int, len(rb)+1)
	for j := range prev {
		prev[j] = j
	}

	for i := 1; i <= len(ra); i++ {
		curr[0] = i
		for j := 1; j <= len(rb); j++ {
			cost := 1
			if ra[i-1] == rb[j-1] {
				cost = 0
			}
			curr[j] = min(
				prev[j]+1,
				curr[j-1]+1,
				prev[j-1]+cost,
			)
			if i > 1 && j > 1 && ra[i-1] == rb[j-2] && ra[i-2] == rb[j-1] {
				curr[j] = min(curr[j], prevPrev[j-2]+1)
			}
		}
		prevPrev, prev, curr = prev, curr, prevPrev
	}
	return prev[len(rb)]
}

func MissingOneLetter(short, long string) bool {
	rs, rl := []rune(short), []rune(long)
	if len(rl) != len(rs)+1 {
		return false
	}
	i := 0
	for _, r := range rl {
		if i < len(rs) && rs[i] == r {
			i++
		}
	}
	return i == len(rs)
}

func MaxTypos(wordLen int) int {
	switch {
	case wordLen <= 3:
		return 0
	case wordLen <= 6:
		return 1
	default:
		return 2
	}
}

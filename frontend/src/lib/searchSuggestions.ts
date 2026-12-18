import type { SearchResult } from '../types/api'

const PLATFORM = String.raw`steam|gog|psn|ea app|epic games|rockstar games launcher|xbox live|xbox series x\|s(?: \/ windows)?|xbox`
const KEY_TAIL = new RegExp(String.raw`\s+(?:(?:${PLATFORM})\s+)?(?:key|code|account)\b.*$`, 'i')
const MAX_SUGGESTIONS = 5

export function titleStem(name: string): string {
  return name.replace(KEY_TAIL, '').trim().toLowerCase()
}

export function querySuggestions(query: string, results: SearchResult[]): string[] {
  const typed = query.trim().toLowerCase()
  const stems = results.map((result) => titleStem(result.name)).filter(Boolean)
  return stems.length ? [...new Set(stems)].slice(0, MAX_SUGGESTIONS) : [typed]
}

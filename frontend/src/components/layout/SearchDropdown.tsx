import { Search } from 'lucide-react'
import { Link } from 'react-router'
import { querySuggestions } from '../../lib/searchSuggestions'
import type { SearchResult } from '../../types/api'
import { SearchResultRow } from './SearchResultRow'

interface SearchDropdownProps {
  query: string
  results: SearchResult[]
  total: number | null
  loading: boolean
  activeIndex: number
  searchUrl: (text: string) => string
  onPick: () => void
}

export function SearchDropdown({ query, results, total, loading, activeIndex, searchUrl, onPick }: SearchDropdownProps) {
  const empty = !loading && results.length === 0

  return (
    <div role="listbox" aria-label="Search suggestions" className="absolute -inset-x-px top-full z-50 bg-brand shadow-[0_7px_15px_0_rgba(0,0,0,0.2)]">
      <ul>
        {querySuggestions(query, results).map((text) => (
          <li key={text}>
            <Link
              to={searchUrl(text)}
              onClick={onPick}
              className="flex h-10 items-center gap-3 border-b border-white/10 px-[17px] text-[15px] transition-colors hover:bg-brand-light"
            >
              <Search size={18} strokeWidth={1.75} aria-hidden="true" />
              <span className="truncate">{text}</span>
            </Link>
          </li>
        ))}
      </ul>

      {loading && results.length === 0 && <p className="px-5 py-4 text-[14px] text-soft">Searching…</p>}
      {empty && <p className="px-5 py-4 text-[14px] text-soft">No products match “{query}”.</p>}

      <div className="py-2.5">
        {results.map((product, index) => (
          <SearchResultRow key={product.id} product={product} active={index === activeIndex} onPick={onPick} />
        ))}
      </div>

      {!empty && (
        <div className="px-5 pb-5">
          <Link
            to={searchUrl(query)}
            onClick={onPick}
            className="flex h-[35px] items-center justify-center border border-white text-[15px] leading-none font-extrabold transition-colors hover:border-yellow hover:bg-black/30 focus-visible:bg-black/40 active:bg-black/40"
          >
            {total === null ? 'Show all results' : `Show all ${total} result${total === 1 ? '' : 's'}`}
          </Link>
        </div>
      )}
    </div>
  )
}

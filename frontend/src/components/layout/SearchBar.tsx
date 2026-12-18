import { X } from 'lucide-react'
import { SearchIcon } from '../ui/EnebaIcons'
import { useCallback, useRef, useState, type FormEvent, type KeyboardEvent } from 'react'
import { useLocation, useNavigate } from 'react-router'
import { searchPreview } from '../../api/search'
import { useAsync } from '../../hooks/useAsync'
import { useClickOutside } from '../../hooks/useClickOutside'
import { useDebounce } from '../../hooks/useDebounce'
import { storeSearchUrl } from '../../lib/storeUrl'
import { SearchDropdown } from './SearchDropdown'

const MIN_QUERY = 2
const PRODUCT_ROWS = 6

export function SearchBar({ initialQuery = '' }: { initialQuery?: string }) {
  const navigate = useNavigate()
  const location = useLocation()
  const containerRef = useRef<HTMLFormElement>(null)
  const [query, setQuery] = useState(initialQuery)
  const [open, setOpen] = useState(false)
  const [activeIndex, setActiveIndex] = useState(-1)

  const debounced = useDebounce(query.trim(), 200)
  const { data, loading } = useAsync(
    (signal) => (debounced.length >= MIN_QUERY ? searchPreview(debounced, PRODUCT_ROWS, signal) : Promise.resolve(null)),
    `search:${debounced}`,
  )
  const results = data?.items ?? []
  const searchUrl = (text: string) => storeSearchUrl(location.pathname, location.search, text.trim())

  const close = useCallback(() => {
    setOpen(false)
    setActiveIndex(-1)
  }, [])
  useClickOutside(containerRef, close, open)

  const submit = (event: FormEvent) => {
    event.preventDefault()
    const picked = results[activeIndex]
    navigate(picked ? `/product/${picked.slug}` : searchUrl(query))
    close()
  }

  const handleKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'ArrowDown') {
      event.preventDefault()
      setActiveIndex((i) => Math.min(i + 1, results.length - 1))
    } else if (event.key === 'ArrowUp') {
      event.preventDefault()
      setActiveIndex((i) => Math.max(i - 1, -1))
    } else if (event.key === 'Escape') {
      close()
    }
  }

  const showDropdown = open && query.trim().length >= MIN_QUERY

  return (
    <>
      {showDropdown && <div aria-hidden="true" onClick={close} className="fixed inset-0 z-30 bg-black/45" />}
      <form
        ref={containerRef}
        role="search"
        onSubmit={submit}
        className={`relative flex h-[57px] min-w-[100px] flex-[0_1_550px] items-center border border-white transition-colors focus-within:bg-surface ${
          showDropdown ? 'z-40 bg-surface' : ''
        }`}
      >
        <SearchIcon size={24} className="pointer-events-none absolute left-2.5" />
        <input
          type="search"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value)
            setOpen(true)
            setActiveIndex(-1)
          }}
          onFocus={() => setOpen(true)}
          onKeyDown={handleKeyDown}
          placeholder="Search for games, top-ups and more"
          aria-label="Search"
          aria-expanded={showDropdown}
          role="combobox"
          autoComplete="off"
          className="h-full w-full bg-transparent pr-11 pl-[45px] text-[19px] leading-none font-extrabold text-white outline-none placeholder:text-muted"
        />
        {query && (
          <button
            type="button"
            aria-label="Clear search"
            onClick={() => setQuery('')}
            className="absolute right-2.5 p-1 text-muted transition-colors hover:text-white"
          >
            <X size={22} />
          </button>
        )}
        {showDropdown && (
          <SearchDropdown
            query={query.trim()}
            results={results}
            total={data && debounced === query.trim() ? data.total : null}
            loading={loading || debounced !== query.trim()}
            activeIndex={activeIndex}
            searchUrl={searchUrl}
            onPick={close}
          />
        )}
      </form>
    </>
  )
}

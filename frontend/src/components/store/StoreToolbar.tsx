import type { FilterOption } from '../../types/catalog'
import { SortMenu } from './SortMenu'

interface StoreToolbarProps {
  query: string
  total: number | null
  sort: string
  sorts: FilterOption[]
  onSort: (sort: string) => void
}

const relevance: FilterOption = { value: '', label: 'Relevance: Best match', count: 0 }

export function StoreToolbar({ query, total, sort, sorts, onSort }: StoreToolbarProps) {
  const options = query ? [relevance, ...sorts] : sorts
  const value = sort || (query ? '' : 'popular')

  return (
    <div className="mb-[30px] flex flex-wrap items-center justify-between gap-4">
      <p className="text-[14px] font-semibold" aria-live="polite">
        {total === null ? 'Loading results…' : <>Results found: <strong className="font-extrabold">{total}</strong></>}
      </p>
      {options.length > 0 && <SortMenu value={value} options={options} onChange={onSort} />}
    </div>
  )
}

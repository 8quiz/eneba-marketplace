import { X } from 'lucide-react'
import type { ListParam, StoreParams } from '../../hooks/useStoreParams'
import type { FilterGroup } from '../../lib/filterGroups'
import { FilterGroupChip } from './FilterGroupChip'

interface ActiveFilterChipsProps {
  params: StoreParams
  groups: FilterGroup[]
  update: (changes: Record<string, string | string[]>) => void
  toggle: (key: ListParam, value: string) => void
  clearAll: () => void
}

interface ValueChip {
  id: string
  label: string
  remove: () => void
}

const valueChipClass =
  'flex h-[30px] items-center gap-2 rounded-full bg-surface-2 pr-3 pl-3.5 text-[15px] font-semibold transition-colors hover:bg-surface'

export function ActiveFilterChips({ params, groups, update, toggle, clearAll }: ActiveFilterChipsProps) {
  const activeGroups = groups.filter((group) => params[group.key].length > 0)
  const valueChips: ValueChip[] = []
  if (params.minPrice || params.maxPrice) {
    const label = `€${params.minPrice || '0'} - ${params.maxPrice ? `€${params.maxPrice}` : 'max'}`
    valueChips.push({ id: 'price', label, remove: () => update({ minPrice: '', maxPrice: '' }) })
  }
  if (params.q) valueChips.push({ id: 'q', label: `Text: ${params.q}`, remove: () => update({ q: '' }) })

  if (activeGroups.length === 0 && valueChips.length === 0) return null

  return (
    <ul className="mb-[30px] flex flex-wrap items-center gap-[15px]" aria-label="Active filters">
      {activeGroups.map((group) => (
        <li key={group.key}>
          <FilterGroupChip
            group={group}
            selected={params[group.key]}
            onToggle={(value) => toggle(group.key, value)}
            onClear={() => update({ [group.key]: [] })}
          />
        </li>
      ))}
      {valueChips.map((chip) => (
        <li key={chip.id}>
          <button type="button" onClick={chip.remove} aria-label={`Remove filter ${chip.label}`} className={valueChipClass}>
            {chip.label}
            <X size={16} aria-hidden="true" />
          </button>
        </li>
      ))}
      <li>
        <button type="button" onClick={clearAll} className="text-[16px] text-yellow hover:underline">
          Clear all
        </button>
      </li>
    </ul>
  )
}

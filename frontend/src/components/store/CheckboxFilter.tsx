import { Check, ChevronDown, ChevronUp, Search } from 'lucide-react'
import { useState } from 'react'
import { optionLabel } from '../../lib/format'
import type { FilterOption } from '../../types/catalog'

const COLLAPSED_LIMIT = 6

interface CheckboxFilterProps {
  title: string
  options: FilterOption[]
  selected: string[]
  onToggle: (value: string) => void
  collapsible?: boolean
}

export function CheckboxFilter({ title, options, selected, onToggle, collapsible = true }: CheckboxFilterProps) {
  const [expanded, setExpanded] = useState(false)
  const [filter, setFilter] = useState('')
  const searchable = options.length > COLLAPSED_LIMIT
  const needle = filter.trim().toLowerCase()
  const matching = needle ? options.filter((o) => optionLabel(o.label).toLowerCase().includes(needle)) : options
  const visible =
    !collapsible || expanded || needle ? matching : matching.filter((o, i) => i < COLLAPSED_LIMIT || selected.includes(o.value))
  const hiddenCount = matching.length - visible.length

  return (
    <>
      {searchable && (
        <label className="relative mb-4 block">
          <span className="sr-only">Search {title}</span>
          <input
            type="search"
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            className="h-10 w-full border border-[#401a96] bg-[#461ea3] pr-10 pl-3 text-[14px] font-semibold focus:border-yellow focus:outline-none"
          />
          <Search size={20} strokeWidth={1.75} className="pointer-events-none absolute top-2.5 right-2.5" aria-hidden="true" />
        </label>
      )}
      <ul className={`flex flex-col gap-[11px] ${collapsible ? '' : 'max-h-[200px] overflow-y-auto pr-3 [scrollbar-color:white_transparent] [scrollbar-width:thin]'}`}>
        {visible.map((option) => {
          const checked = selected.includes(option.value)
          const disabled = !checked && option.count === 0
          return (
            <li key={option.value}>
              <label
                className={`relative flex cursor-pointer items-center gap-3 text-[15px] font-semibold transition-colors ${
                  disabled ? 'cursor-default opacity-40' : 'hover:text-yellow'
                }`}
              >
                <input
                  type="checkbox"
                  className="peer sr-only"
                  checked={checked}
                  disabled={disabled}
                  onChange={() => onToggle(option.value)}
                />
                <span
                  aria-hidden="true"
                  className={`flex size-5 shrink-0 items-center justify-center rounded-[2px] border-2 transition-colors peer-focus-visible:outline-2 peer-focus-visible:outline-yellow ${
                    checked ? 'border-yellow bg-yellow text-black' : 'border-white'
                  }`}
                >
                  {checked && <Check size={14} strokeWidth={4} />}
                </span>
                <span className="flex-1 truncate">{optionLabel(option.label)}</span>
                <span className="text-[14px] font-normal text-soft">{option.count}</span>
              </label>
            </li>
          )
        })}
        {needle && matching.length === 0 && <li className="text-[14px] text-soft">No match</li>}
      </ul>
      {!needle && (hiddenCount > 0 || expanded) && (
        <button
          type="button"
          onClick={() => setExpanded((e) => !e)}
          className="mt-4 flex items-center gap-1 text-[14px] font-extrabold text-yellow hover:underline"
        >
          {expanded ? 'Show less' : `${hiddenCount} more`}
          {expanded ? <ChevronUp size={16} aria-hidden="true" /> : <ChevronDown size={16} aria-hidden="true" />}
        </button>
      )}
    </>
  )
}

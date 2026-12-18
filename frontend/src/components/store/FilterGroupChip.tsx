import { ChevronDown, ChevronUp } from 'lucide-react'
import { useCallback, useRef, useState } from 'react'
import { useClickOutside } from '../../hooks/useClickOutside'
import type { FilterGroup } from '../../lib/filterGroups'
import { CheckboxFilter } from './CheckboxFilter'

interface FilterGroupChipProps {
  group: FilterGroup
  selected: string[]
  onToggle: (value: string) => void
  onClear: () => void
}

export function FilterGroupChip({ group, selected, onToggle, onClear }: FilterGroupChipProps) {
  const [open, setOpen] = useState(false)
  const ref = useRef<HTMLDivElement>(null)
  const close = useCallback(() => setOpen(false), [])
  useClickOutside(ref, close, open)
  const Chevron = open ? ChevronUp : ChevronDown

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        aria-expanded={open}
        onClick={() => setOpen((value) => !value)}
        className="flex h-[30px] items-center gap-1.5 rounded-full bg-surface-2 pr-3 pl-3.5 text-[15px] font-semibold transition-colors hover:bg-surface"
      >
        {group.title} ({selected.length})
        <Chevron size={18} aria-hidden="true" />
      </button>

      {open && (
        <div
          role="dialog"
          aria-label={`${group.title} filter`}
          className="absolute top-full left-0 z-30 mt-2 w-[320px] animate-[fade-in_100ms_ease-out] bg-brand-light p-[15px] shadow-[0_4px_4px_0_rgba(0,0,0,0.25)]"
        >
          <CheckboxFilter
            title={group.title}
            options={group.options}
            selected={selected}
            onToggle={onToggle}
            collapsible={false}
          />
          <div className="mt-[15px] border-t border-white/20 pt-3.5 text-center">
            <button
              type="button"
              onClick={() => {
                onClear()
                close()
              }}
              className="text-[16px] font-semibold text-yellow hover:underline"
            >
              Clear all
            </button>
          </div>
        </div>
      )}
    </div>
  )
}

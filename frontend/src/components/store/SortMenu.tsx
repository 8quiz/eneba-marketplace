import { ArrowDownWideNarrow, Check, ChevronDown, ChevronUp } from 'lucide-react'
import { useCallback, useRef, useState } from 'react'
import { useClickOutside } from '../../hooks/useClickOutside'
import type { FilterOption } from '../../types/catalog'

interface SortMenuProps {
  value: string
  options: FilterOption[]
  onChange: (value: string) => void
}

export function SortMenu({ value, options, onChange }: SortMenuProps) {
  const [open, setOpen] = useState(false)
  const ref = useRef<HTMLDivElement>(null)
  const close = useCallback(() => setOpen(false), [])
  useClickOutside(ref, close, open)
  const current = options.find((option) => option.value === value)
  const Chevron = open ? ChevronUp : ChevronDown

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        aria-haspopup="menu"
        aria-expanded={open}
        aria-label={`Sort by: ${current?.label ?? 'default'}`}
        onClick={() => setOpen((isOpen) => !isOpen)}
        className={`flex items-center gap-2 text-[16px] font-extrabold transition-colors hover:text-yellow ${open ? 'text-yellow' : ''}`}
      >
        <ArrowDownWideNarrow size={20} aria-hidden="true" />
        {current?.label ?? 'Sort'}
        <Chevron size={18} aria-hidden="true" />
      </button>

      {open && (
        <ul
          role="menu"
          aria-label="Sort by"
          className="absolute top-full -right-2.5 z-30 mt-5 w-[250px] animate-[fade-in_100ms_ease-out] bg-white py-1.5 shadow-[0_7px_15px_0_rgba(0,0,0,0.2)]"
        >
          <span aria-hidden="true" className="absolute -top-1.5 right-4 size-3 rotate-45 bg-white" />
          {options.map((option) => {
            const selected = option.value === value
            return (
              <li key={option.value} role="none">
                <button
                  type="button"
                  role="menuitemradio"
                  aria-checked={selected}
                  onClick={() => {
                    onChange(option.value)
                    close()
                  }}
                  className="relative flex h-[30px] w-full items-center justify-between px-[15px] text-left text-[13px] font-extrabold text-black transition-colors hover:bg-[#ece7f8]"
                >
                  {option.label}
                  {selected && <Check size={16} strokeWidth={3} className="text-teal" aria-hidden="true" />}
                </button>
              </li>
            )
          })}
        </ul>
      )}
    </div>
  )
}

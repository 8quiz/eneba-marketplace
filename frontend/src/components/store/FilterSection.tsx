import { ChevronDown } from 'lucide-react'
import { useId, useState, type ReactNode } from 'react'

interface FilterSectionProps {
  title: string
  activeCount?: number
  defaultOpen?: boolean
  children: ReactNode
}

export function FilterSection({ title, activeCount = 0, defaultOpen = true, children }: FilterSectionProps) {
  const [open, setOpen] = useState(defaultOpen)
  const panelId = useId()

  return (
    <section className="bg-brand-light px-5 pt-5 pb-6">
      <button
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((o) => !o)}
        className="flex w-full items-center justify-between text-left text-[17px] font-extrabold transition-colors hover:text-yellow"
      >
        <span>
          {title}
          {activeCount > 0 && (
            <span className="ml-2 inline-block min-w-5 rounded-full bg-yellow px-1.5 text-center text-[12px] leading-5 text-black">
              {activeCount}
            </span>
          )}
        </span>
        <ChevronDown size={18} className={`transition-transform ${open ? 'rotate-180' : ''}`} aria-hidden="true" />
      </button>
      <div id={panelId} hidden={!open} className="pt-[15px]">
        {children}
      </div>
    </section>
  )
}

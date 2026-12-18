import { ChevronRight } from 'lucide-react'
import { Link } from 'react-router'

export interface Crumb {
  label: string
  to?: string
}

export function Breadcrumbs({ items, className = 'mb-4' }: { items: Crumb[]; className?: string }) {
  return (
    <nav aria-label="Breadcrumb" className={className}>
      <ol className="flex flex-wrap items-center gap-1.5 text-[15px] text-soft">
        <li className="flex items-center">
          <Link to="/" aria-label="Home" className="opacity-60 grayscale transition hover:opacity-100 hover:grayscale-0">
            <img src="/eneba/brand/logoMark.svg" alt="" width={16} height={16} />
          </Link>
        </li>
        {items.map((item) => (
          <li key={item.label} className="flex max-w-[460px] items-center gap-1.5">
            <ChevronRight size={14} className="shrink-0" aria-hidden="true" />
            {item.to ? (
              <Link to={item.to} className="truncate transition-colors hover:text-yellow">
                {item.label}
              </Link>
            ) : (
              <span aria-current="page" className="max-w-[150px] truncate">
                {item.label}
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  )
}

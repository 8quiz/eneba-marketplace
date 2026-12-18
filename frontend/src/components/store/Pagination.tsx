import { ChevronLeft, ChevronRight } from 'lucide-react'
import { pageWindow } from '../../lib/pagination'

interface PaginationProps {
  page: number
  totalPages: number
  onPage: (page: number) => void
}

const arrowClass =
  'flex size-8 items-center justify-center border border-white transition-colors hover:border-yellow hover:text-yellow disabled:border-white/30 disabled:text-white/30 disabled:hover:border-white/30'
const numberClass = 'flex h-8 min-w-[30px] items-center justify-center text-[16px] font-extrabold transition-colors'

export function Pagination({ page, totalPages, onPage }: PaginationProps) {
  if (totalPages <= 1) return null

  return (
    <nav aria-label="Pagination" className="mt-10 flex items-center justify-center gap-2">
      <button type="button" aria-label="Previous page" disabled={page <= 1} onClick={() => onPage(page - 1)} className={arrowClass}>
        <ChevronLeft size={20} strokeWidth={1.5} />
      </button>
      {pageWindow(page, totalPages).map((p, i) =>
        p === '…' ? (
          <span key={`gap-${i}`} className={numberClass} aria-hidden="true">
            ...
          </span>
        ) : (
          <button
            key={p}
            type="button"
            aria-label={`Page ${p}`}
            aria-current={p === page ? 'page' : undefined}
            onClick={() => onPage(p)}
            className={`${numberClass} ${p === page ? 'text-yellow' : 'hover:text-yellow'}`}
          >
            {p}
          </button>
        ),
      )}
      <button
        type="button"
        aria-label="Next page"
        disabled={page >= totalPages}
        onClick={() => onPage(page + 1)}
        className={arrowClass}
      >
        <ChevronRight size={20} strokeWidth={1.5} />
      </button>
    </nav>
  )
}

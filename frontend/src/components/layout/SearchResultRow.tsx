import { Info } from 'lucide-react'
import { Link } from 'react-router'
import { formatPrice } from '../../lib/format'
import type { SearchResult } from '../../types/api'

interface SearchResultRowProps {
  product: SearchResult
  active: boolean
  onPick: () => void
}

export function SearchResultRow({ product, active, onPick }: SearchResultRowProps) {
  const discounted = product.msrpCents > product.fromPriceCents

  return (
    <Link
      to={`/product/${product.slug}`}
      role="option"
      aria-selected={active}
      onClick={onPick}
      className={`flex gap-3.5 px-5 py-2.5 transition-colors hover:bg-brand-light ${active ? 'bg-brand-light' : ''}`}
    >
      <img src={product.coverUrl} alt="" className="h-[100px] w-[72px] shrink-0 object-cover" />
      <span className="flex min-w-0 flex-1 flex-col items-start gap-2">
        <span className="rounded-full border border-[#29b5a1] px-2 py-px text-[13px] leading-[18px] text-[#3ddcb3]">
          Digital good
        </span>
        <span className="line-clamp-2 text-[15px] leading-[18px] font-extrabold">{product.name}</span>
      </span>
      <span className="flex shrink-0 flex-col items-end pt-7">
        <span className="flex items-center gap-1 text-[13px] font-semibold text-soft">
          From
          {discounted && <s className="text-muted">{formatPrice(product.msrpCents)}</s>}
          <Info size={14} aria-hidden="true" />
        </span>
        <span className="text-[19px] leading-tight font-extrabold">{formatPrice(product.fromPriceCents)}</span>
      </span>
    </Link>
  )
}

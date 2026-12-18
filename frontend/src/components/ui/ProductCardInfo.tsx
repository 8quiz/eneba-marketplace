import { Info } from 'lucide-react'
import { formatPrice, isRegionLocked } from '../../lib/format'
import type { ProductSummary } from '../../types/api'

export function ProductCardInfo({ product }: { product: ProductSummary }) {
  const offersHint = `Lowest price from ${product.offerCount} seller${product.offerCount === 1 ? '' : 's'}`
  const hint = (
    <span title={offersHint} aria-label={offersHint} className="text-muted">
      <Info size={15} />
    </span>
  )
  const discounted = product.discountPercent > 0 && product.msrpCents > product.fromPriceCents

  return (
    <div className="flex flex-1 flex-col bg-surface px-[15px] pt-[15px] pb-[15px]">
      <h3 className="line-clamp-2 text-[12px] leading-[18px] font-extrabold">{product.name}</h3>
      <span className={`mt-2 truncate text-[12px] leading-none font-extrabold uppercase ${isRegionLocked(product.region) ? 'text-[#e76a8c]' : 'text-teal'}`}>
        {product.region}
      </span>
      <span className="mt-auto flex h-[26px] items-end gap-1 pt-[10px] text-[12px] leading-none font-extrabold text-muted">
        From
        {discounted && (
          <>
            <s>{formatPrice(product.msrpCents)}</s>
            <span className="text-lime">-{product.discountPercent}%</span>
            {hint}
          </>
        )}
      </span>
      <span className="flex h-[27px] items-start gap-1.5 text-[22px] leading-[22px] font-extrabold">
        {formatPrice(product.fromPriceCents)}
        {!discounted && hint}
      </span>
      {product.cashbackCents > 0 && (
        <span className="text-[12px] leading-5 font-extrabold text-lime">Cashback: {formatPrice(product.cashbackCents)}</span>
      )}
    </div>
  )
}

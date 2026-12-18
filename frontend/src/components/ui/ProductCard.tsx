import { MonitorPlay } from 'lucide-react'
import { Link } from 'react-router'
import { platformBadge } from '../../lib/platformBadge'
import type { ProductSummary } from '../../types/api'
import { CashbackBadge } from './Badges'
import { ProductCardActions } from './ProductCardActions'
import { ProductCardInfo } from './ProductCardInfo'
import { ProductCover } from './ProductCover'

const revealed = 'group-hover:-translate-y-[95px] group-focus-within:-translate-y-[95px]'

export function ProductCard({ product }: { product: ProductSummary }) {
  const hasCashback = product.cashbackCents > 0
  const badge = platformBadge(product)

  return (
    <article
      className={`group relative flex h-full flex-col overflow-hidden border bg-surface ${
        hasCashback ? 'border-mint' : 'border-transparent'
      }`}
    >
      <Link to={`/product/${product.slug}`} className="flex flex-1 flex-col">
        <ProductCover src={product.coverUrl} alt={product.name} className="aspect-[5/7] transition-opacity duration-150 ease-in-out group-hover:opacity-80" />
        <div className={`relative z-10 -mt-[31px] flex flex-1 flex-col transition-transform duration-300 ease-in-out ${revealed}`}>
          {hasCashback && <CashbackBadge className="absolute bottom-full left-0 mb-2" />}
          <div className="flex h-[22px] items-center justify-center gap-[5px] bg-black/55 px-2 backdrop-blur-[5px] text-[10px] leading-none font-extrabold text-white/85">
            {badge.icon ? <img src={badge.icon} alt="" className="size-4 shrink-0" /> : <MonitorPlay size={16} className="shrink-0" />}
            <span className="truncate">{badge.label}</span>
          </div>
          <ProductCardInfo product={product} />
        </div>
      </Link>

      <div className="invisible absolute inset-x-0 bottom-0 flex flex-col gap-2.5 px-[15px] pb-[15px] opacity-0 transition-[opacity,visibility] duration-300 ease-in-out group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100">
        <ProductCardActions product={product} />
      </div>
    </article>
  )
}

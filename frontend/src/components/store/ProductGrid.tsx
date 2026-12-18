import { SearchX } from 'lucide-react'
import type { ProductSummary } from '../../types/api'
import { ProductCard } from '../ui/ProductCard'
import { Skeleton } from '../ui/Skeleton'

const gridClass = 'grid grid-cols-2 gap-5 sm:grid-cols-3 xl:grid-cols-4'

interface ProductGridProps {
  products: ProductSummary[] | null
  refreshing: boolean
  onReset: () => void
}

export function ProductGrid({ products, refreshing, onReset }: ProductGridProps) {
  if (!products) {
    return (
      <div className={gridClass} aria-busy="true">
        {Array.from({ length: 8 }, (_, i) => (
          <Skeleton key={i} className="aspect-[224/456]" />
        ))}
      </div>
    )
  }

  if (products.length === 0) {
    return (
      <div className="flex flex-col items-center gap-3 bg-surface/60 px-5 py-16 text-center">
        <SearchX size={48} strokeWidth={1.25} className="text-yellow" />
        <p className="text-[20px] font-extrabold">No products match your filters</p>
        <p className="text-[14px] text-soft">Try a different spelling, or remove some filters.</p>
        <button
          type="button"
          onClick={onReset}
          className="mt-2 bg-yellow px-6 py-2.5 text-[15px] leading-none font-extrabold text-black transition-colors hover:bg-yellow-hover focus-visible:bg-yellow-hover active:bg-yellow-active"
        >
          Clear all filters
        </button>
      </div>
    )
  }

  return (
    <div aria-busy={refreshing} className={`${gridClass} transition-opacity ${refreshing ? 'opacity-50' : ''}`}>
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  )
}

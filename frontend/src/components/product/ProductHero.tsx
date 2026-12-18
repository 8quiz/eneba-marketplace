import { worksOn } from '../../lib/productCopy'
import type { ProductDetail } from '../../types/catalog'
import { ProductCover } from '../ui/ProductCover'
import { ProductFeatures } from './ProductFeatures'

export function ProductHero({ product, cashbackPercent }: { product: ProductDetail; cashbackPercent: number }) {
  const devices = worksOn(product)

  return (
    <div className="flex flex-col gap-[30px] sm:flex-row">
      <ProductCover src={product.coverUrl} alt={product.name} className="aspect-[2/3] w-[224px] shrink-0 self-start" />

      <div className="min-w-0 flex-1">
        {cashbackPercent > 0 && (
          <span className="inline-flex h-6 items-center rounded-full border border-teal px-3 text-[16px] font-semibold text-teal">
            Cashback deal
          </span>
        )}
        <h1 className="mt-2.5 mb-10 text-[28px] leading-[33px] font-extrabold">{product.name}</h1>
        <ProductFeatures product={product} cashbackPercent={cashbackPercent} />
        {devices && (
          <p className="mt-5 border-t border-white/15 pt-3.5 text-[13px] text-muted">
            Works on: <span className="ml-1 text-white">{devices}</span>
          </p>
        )}
      </div>
    </div>
  )
}

import { Info } from 'lucide-react'
import type { ReactNode } from 'react'
import { Link } from 'react-router'
import type { ProductSummary } from '../../types/api'
import { ProductCard } from '../ui/ProductCard'
import { Skeleton } from '../ui/Skeleton'

interface ProductSectionProps {
  title: string
  products: ProductSummary[]
  viewAllUrl: string
  banded: boolean
}

const gridClass = 'grid grid-cols-2 gap-5 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5'

function SectionShell({ banded, children }: { banded: boolean; children: ReactNode }) {
  return <section className={banded ? 'bg-black/30 pt-10' : 'mt-[30px] [nav+&]:mt-5'}>{children}</section>
}

export function ProductSection({ title, products, viewAllUrl, banded }: ProductSectionProps) {
  return (
    <SectionShell banded={banded}>
      <div className="container-eneba">
        <h2 className="mt-2.5 mb-[30px] flex items-center gap-2.5 text-[30px] leading-[37.5px] font-extrabold">
          {title}
          <Info size={18} className="text-muted" aria-hidden="true" />
        </h2>
        <div className={gridClass}>
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
        {viewAllUrl ? (
          <Link
            to={viewAllUrl}
            className="mx-auto mt-10 mb-10 flex h-[35px] w-fit min-w-[194px] items-center justify-center border border-white px-2.5 text-[15px] leading-none font-extrabold transition-colors hover:border-yellow hover:bg-black/30 focus-visible:bg-black/40 active:bg-black/40"
          >
            See all
          </Link>
        ) : (
          <div className="h-10" />
        )}
      </div>
    </SectionShell>
  )
}

export function ProductSectionSkeleton({ banded }: { banded: boolean }) {
  return (
    <SectionShell banded={banded}>
      <div className="container-eneba pb-10">
        <Skeleton className="mt-2.5 mb-[30px] h-[37.5px] w-64" />
        <div className={gridClass}>
          {Array.from({ length: 5 }, (_, i) => (
            <Skeleton key={i} className="aspect-[224/456]" />
          ))}
        </div>
      </div>
    </SectionShell>
  )
}

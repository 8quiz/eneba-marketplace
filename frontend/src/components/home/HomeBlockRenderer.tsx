import { fetchHomeBlock } from '../../api/home'
import { useAsync } from '../../hooks/useAsync'
import type { Banner, HomeBlock, NavLink, ProductSummary } from '../../types/api'
import { ErrorBlock } from '../ui/ErrorBlock'
import { isProductBlock } from './blockTypes'
import { CategoryStrip } from './CategoryStrip'
import { HeroBanner, HeroBannerSkeleton } from './HeroBanner'
import { ProductSection, ProductSectionSkeleton } from './ProductSection'

interface HomeBlockRendererProps {
  block: HomeBlock
  sectionIndex: number
}

export function HomeBlockRenderer({ block, sectionIndex }: HomeBlockRendererProps) {
  const { data, error, loading, reload } = useAsync(
    (signal) => fetchHomeBlock<unknown>(block.endpoint, signal),
    block.endpoint,
  )
  const banded = sectionIndex % 2 === 1

  if (error) {
    return (
      <div className="container-eneba my-5">
        <ErrorBlock message={`“${block.title}” could not be loaded.`} onRetry={reload} />
      </div>
    )
  }

  if (loading || !data) {
    if (block.type === 'hero-banner') return <HeroBannerSkeleton />
    if (isProductBlock(block.type)) return <ProductSectionSkeleton banded={banded} />
    return <div className="h-[110px]" />
  }

  switch (block.type) {
    case 'hero-banner':
      return <HeroBanner banners={data.items as Banner[]} />
    case 'category-nav':
      return <CategoryStrip links={data.items as NavLink[]} />
    default:
      if (!isProductBlock(block.type) || data.items.length === 0) return null
      return (
        <ProductSection
          title={data.title}
          products={data.items as ProductSummary[]}
          viewAllUrl={data.viewAllUrl}
          banded={banded}
        />
      )
  }
}

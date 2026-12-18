import { fetchHomeLayout } from '../api/home'
import { isProductBlock } from '../components/home/blockTypes'
import { HeroBannerSkeleton } from '../components/home/HeroBanner'
import { HomeBlockRenderer } from '../components/home/HomeBlockRenderer'
import { ErrorBlock } from '../components/ui/ErrorBlock'
import { useAsync } from '../hooks/useAsync'

export function HomePage() {
  const { data: blocks, error, reload } = useAsync(fetchHomeLayout, 'home-layout')

  if (error) {
    return (
      <div className="container-eneba py-20">
        <ErrorBlock message="The store is temporarily unavailable." onRetry={reload} />
      </div>
    )
  }
  if (!blocks) return <HeroBannerSkeleton />

  const productTypes = blocks.filter((b) => isProductBlock(b.type)).map((b) => b.type)

  return (
    <>
      {blocks.map((block) => (
        <HomeBlockRenderer key={block.type} block={block} sectionIndex={productTypes.indexOf(block.type)} />
      ))}
    </>
  )
}

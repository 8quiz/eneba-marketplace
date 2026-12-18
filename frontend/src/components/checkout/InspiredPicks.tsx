import { fetchProduct } from '../../api/catalog'
import { useAsync } from '../../hooks/useAsync'
import { HintIcon } from '../ui/HintIcon'
import { ProductCard } from '../ui/ProductCard'

export function InspiredPicks({ slug, exclude }: { slug: string; exclude: string[] }) {
  const { data } = useAsync((signal) => fetchProduct(slug, signal), `picks:${slug}`)
  const picks = (data?.related ?? []).filter((product) => !exclude.includes(product.slug)).slice(0, 5)
  if (picks.length === 0) return null

  return (
    <section aria-labelledby="picks-title" className="mt-[50px] bg-brand-dark p-5">
      <h2 id="picks-title" className="mb-[15px] flex items-center gap-2 text-[18px] font-extrabold">
        Inspired by your picks <HintIcon hint="Products similar to the ones in your cart." />
      </h2>
      <ul className="grid grid-cols-2 gap-[15px] sm:grid-cols-3 lg:grid-cols-5">
        {picks.map((product) => (
          <li key={product.id}>
            <ProductCard product={product} />
          </li>
        ))}
      </ul>
    </section>
  )
}

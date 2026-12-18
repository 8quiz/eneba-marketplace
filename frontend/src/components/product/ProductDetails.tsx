import type { ProductDetail } from '../../types/catalog'

export function ProductDetails({ product }: { product: ProductDetail }) {
  const rows = [
    ['Category', product.categoryName],
    ['Platform', product.platform],
    ['Region', product.region],
    ['Developer', product.developer],
    ['Publisher', product.publisher],
    ['Release date', formatDate(product.releaseDate)],
  ].filter(([, value]) => value)

  return (
    <section id="product-details" className="mt-10 scroll-mt-[170px]" aria-labelledby="details-title">
      <h2 id="details-title" className="mb-5 text-[18px] font-extrabold">
        Product description
      </h2>
      <p className="mb-5 max-w-[760px] text-[15px] leading-relaxed text-soft">{product.description}</p>
      <dl className="grid bg-row px-5 py-2 text-[14px] sm:grid-cols-2 sm:gap-x-10">
        {rows.map(([label, value]) => (
          <div key={label} className="flex justify-between gap-4 border-b border-white/10 py-2.5">
            <dt className="font-semibold text-muted">{label}</dt>
            <dd className="text-right font-extrabold">{value}</dd>
          </div>
        ))}
      </dl>
    </section>
  )
}

function formatDate(iso: string): string {
  if (!iso) return ''
  const date = new Date(`${iso}T00:00:00`)
  return Number.isNaN(date.getTime())
    ? iso
    : date.toLocaleDateString('en-IE', { day: 'numeric', month: 'long', year: 'numeric' })
}

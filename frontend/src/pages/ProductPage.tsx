import { useEffect } from 'react'
import { Link, useLocation, useNavigate, useParams } from 'react-router'
import { fetchProduct } from '../api/catalog'
import { ApiError } from '../api/client'
import { ProductSection } from '../components/home/ProductSection'
import { BestOfferBox } from '../components/product/BestOfferBox'
import { ImportantNotice } from '../components/product/ImportantNotice'
import { OfferList } from '../components/product/OfferList'
import { ProductDetails } from '../components/product/ProductDetails'
import { ProductHero } from '../components/product/ProductHero'
import { ProductSkeleton } from '../components/product/ProductSkeleton'
import { Breadcrumbs } from '../components/ui/Breadcrumbs'
import { ErrorBlock } from '../components/ui/ErrorBlock'
import { useCart } from '../context/cartContext'
import { useAsync } from '../hooks/useAsync'
import { cashbackPercent, groupOffers, toCartItem } from '../lib/offers'
import { activationNotice } from '../lib/productCopy'
import type { Offer } from '../types/catalog'
import type { PaymentMethod } from '../types/order'

export function ProductPage() {
  const { slug = '' } = useParams()
  const navigate = useNavigate()
  const { hash } = useLocation()
  const { addItem, closeCart } = useCart()
  const { data, error, loading, reload } = useAsync((signal) => fetchProduct(slug, signal), `product:${slug}`)

  const ready = Boolean(data && data.slug === slug)
  useEffect(() => {
    if (!ready) return
    const frame = requestAnimationFrame(() => {
      const target = hash ? document.getElementById(hash.slice(1)) : null
      if (target) target.scrollIntoView()
      else window.scrollTo({ top: 0 })
    })
    return () => cancelAnimationFrame(frame)
  }, [slug, hash, ready])

  if (error) {
    const notFound = error instanceof ApiError && error.status === 404
    return (
      <div className="container-eneba py-20">
        <ErrorBlock
          message={notFound ? 'This product does not exist or is no longer sold.' : 'The product could not be loaded.'}
          onRetry={notFound ? undefined : reload}
        />
        {notFound && (
          <Link to="/store" className="mx-auto mt-6 block w-fit font-extrabold text-yellow hover:underline">
            Browse the store
          </Link>
        )}
      </div>
    )
  }
  if (loading || !data || data.slug !== slug) return <ProductSkeleton />

  const product = data
  const groups = groupOffers(product.offers)
  const cashback = cashbackPercent(product.cashbackCents, product.fromPriceCents)
  const category = `/store?category=${product.categorySlug}`

  const addToCart = (offer: Offer) => addItem(toCartItem(product, offer))
  const buyNow = (offer: Offer, method?: PaymentMethod) => {
    addItem(toCartItem(product, offer))
    closeCart()
    navigate(method ? `/checkout?method=${method}` : '/checkout')
  }

  return (
    <>
      <div className="container-wide pt-[22px] pb-12">
        <Breadcrumbs
          className="mb-[22px]"
          items={[
            { label: 'Store', to: '/store' },
            { label: 'Categories', to: '/store' },
            { label: product.categoryName, to: category },
            { label: product.platform, to: `${category}&platform=${encodeURIComponent(product.platform)}` },
            { label: product.name },
          ]}
        />
        <div className="grid items-start gap-x-[30px] gap-y-8 lg:grid-cols-[minmax(0,1fr)_350px]">
          <ProductHero product={product} cashbackPercent={cashback} />
          <aside className="lg:col-start-2 lg:row-span-2 lg:row-start-1">
            <BestOfferBox
              offer={groups.featured}
              msrpCents={product.msrpCents}
              cashbackPercent={cashback}
              otherOffers={product.offers.filter((o) => o.stock > 0 && o !== groups.featured)}
              onBuyNow={buyNow}
              onAddToCart={addToCart}
            />
          </aside>
          <div className="min-w-0">
            <ImportantNotice text={activationNotice(product)} />
            <OfferList
              groups={groups}
              coverUrl={product.coverUrl}
              msrpCents={product.msrpCents}
              cashbackPercent={cashback}
              onBuyNow={buyNow}
            />
            <ProductDetails product={product} />
          </div>
        </div>
      </div>

      {product.related.length > 0 && (
        <ProductSection title="Gamers also viewed" products={product.related} viewAllUrl={category} banded />
      )}
    </>
  )
}

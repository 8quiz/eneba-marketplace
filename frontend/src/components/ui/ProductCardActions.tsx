import { useState } from 'react'
import { Link } from 'react-router'
import { fetchProduct } from '../../api/catalog'
import { useCart } from '../../context/cartContext'
import { useToast } from '../../context/toastContext'
import { toCartItem } from '../../lib/offers'
import type { ProductSummary } from '../../types/api'

export function ProductCardActions({ product }: { product: ProductSummary }) {
  const { addItem } = useCart()
  const { showToast } = useToast()
  const [pending, setPending] = useState(false)

  const addCheapest = async () => {
    setPending(true)
    try {
      const detail = await fetchProduct(product.slug)
      const cheapest = detail.offers.find((offer) => offer.stock > 0)
      if (cheapest) addItem(toCartItem(detail, cheapest))
      else showToast('This product just sold out.', 'error')
    } catch {
      showToast('Could not add this product to the cart. Please try again.', 'error')
    } finally {
      setPending(false)
    }
  }

  return (
    <>
      <button
        type="button"
        onClick={addCheapest}
        disabled={pending}
        aria-label={`Add ${product.name} to cart`}
        className="flex h-[35px] items-center justify-center bg-yellow text-[15px] leading-none font-extrabold text-black transition-colors hover:bg-yellow-hover focus-visible:bg-yellow-hover active:bg-yellow-active disabled:opacity-60"
      >
        {pending ? 'Adding…' : 'Add to cart'}
      </button>
      <Link
        to={`/product/${product.slug}#offers-title`}
        className="flex h-[35px] items-center justify-center border border-white text-[15px] leading-none font-extrabold transition-colors hover:border-yellow hover:bg-black/30 focus-visible:bg-black/40 active:bg-black/40"
      >
        View offers
      </Link>
    </>
  )
}

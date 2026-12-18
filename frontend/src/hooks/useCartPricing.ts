import { validateCart } from '../api/orders'
import type { CartItem } from '../types/cart'
import { useAsync } from './useAsync'

export function useCartPricing(items: CartItem[]) {
  const cartKey = items.map((item) => `${item.offerId}x${item.quantity}`).join(',')
  return useAsync(
    (signal) => (items.length ? validateCart(items, signal) : Promise.resolve(null)),
    `cart:${cartKey}`,
  )
}

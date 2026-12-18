import type { CartItem } from '../types/cart'
import type { CartSummary, Order, PaymentMethod } from '../types/order'
import { apiGet, apiPost } from './client'

const toLines = (items: CartItem[]) => items.map(({ offerId, quantity }) => ({ offerId, quantity }))

export function validateCart(items: CartItem[], signal?: AbortSignal) {
  return apiPost<CartSummary>('/api/cart/validate', { items: toLines(items) }, signal)
}

export interface CheckoutPayment {
  method: PaymentMethod
  simulate?: 'decline'
}

export function checkout(items: CartItem[], payment: CheckoutPayment) {
  return apiPost<Order>('/api/checkout', { items: toLines(items), payment })
}

export async function fetchOrders(signal?: AbortSignal) {
  const { items } = await apiGet<{ items: Order[] }>('/api/orders', signal)
  return items
}

export function fetchOrder(id: string, signal?: AbortSignal) {
  return apiGet<Order>(`/api/orders/${encodeURIComponent(id)}`, signal)
}

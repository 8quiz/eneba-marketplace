import { createContext, use } from 'react'
import type { CartItem } from '../types/cart'

export interface CartContextValue {
  items: CartItem[]
  itemCount: number
  totalCents: number
  isOpen: boolean
  openCart: () => void
  closeCart: () => void
  addItem: (item: CartItem) => void
  setQuantity: (offerId: number, quantity: number) => void
  removeItem: (offerId: number) => void
  clear: () => void
}

export const CartContext = createContext<CartContextValue | null>(null)

export function useCart(): CartContextValue {
  const cart = use(CartContext)
  if (!cart) throw new Error('useCart must be used inside <CartProvider>')
  return cart
}

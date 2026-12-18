import { useCallback, useEffect, useMemo, useState, type ReactNode } from 'react'
import type { CartItem } from '../types/cart'
import { CartContext, type CartContextValue } from './cartContext'

const STORAGE_KEY = 'eneba.cart'
const MAX_QUANTITY = 10

function loadCart(): CartItem[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? (JSON.parse(raw) as CartItem[]) : []
  } catch {
    return []
  }
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>(loadCart)
  const [isOpen, setIsOpen] = useState(false)

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items))
  }, [items])

  const addItem = useCallback((item: CartItem) => {
    setItems((current) => {
      const existing = current.find((i) => i.offerId === item.offerId)
      if (!existing) return [...current, { ...item, quantity: Math.min(item.quantity, MAX_QUANTITY) }]
      return current.map((i) =>
        i.offerId === item.offerId ? { ...i, quantity: Math.min(i.quantity + item.quantity, MAX_QUANTITY) } : i,
      )
    })
    setIsOpen(true)
  }, [])

  const setQuantity = useCallback((offerId: number, quantity: number) => {
    const clamped = Math.max(1, Math.min(quantity, MAX_QUANTITY))
    setItems((current) => current.map((i) => (i.offerId === offerId ? { ...i, quantity: clamped } : i)))
  }, [])

  const removeItem = useCallback((offerId: number) => {
    setItems((current) => current.filter((i) => i.offerId !== offerId))
  }, [])

  const clear = useCallback(() => setItems([]), [])
  const openCart = useCallback(() => setIsOpen(true), [])
  const closeCart = useCallback(() => setIsOpen(false), [])

  const value = useMemo<CartContextValue>(
    () => ({
      items,
      itemCount: items.reduce((sum, i) => sum + i.quantity, 0),
      totalCents: items.reduce((sum, i) => sum + i.unitPriceCents * i.quantity, 0),
      isOpen,
      openCart,
      closeCart,
      addItem,
      setQuantity,
      removeItem,
      clear,
    }),
    [items, isOpen, openCart, closeCart, addItem, setQuantity, removeItem, clear],
  )

  return <CartContext value={value}>{children}</CartContext>
}

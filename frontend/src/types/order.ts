export interface PricedLine {
  offerId: number
  productId: number
  productSlug: string
  productName: string
  coverUrl: string
  platform: string
  region: string
  sellerName: string
  unitPriceCents: number
  quantity: number
  available: number
  lineTotalCents: number
  problem?: 'unavailable' | 'insufficient_stock'
}

export interface CartSummary {
  lines: PricedLine[]
  itemCount: number
  totalCents: number
  cashbackCents: number
  valid: boolean
}

export type PaymentMethod = 'card' | 'paypal' | 'apple_pay' | 'google_pay' | 'wallet' | 'crypto'

export interface OrderItem {
  id: number
  offerId: number
  productId: number
  productSlug: string
  productName: string
  coverUrl: string
  platform: string
  region: string
  sellerName: string
  quantity: number
  unitPriceCents: number
  keys: string[]
}

export interface Order {
  id: number
  status: string
  paymentMethod: string
  paymentRef: string
  totalCents: number
  cashbackCents: number
  createdAt: string
  items: OrderItem[]
}

import type { ProductSummary } from './api'

export interface Page<T> {
  items: T[]
  total: number
  page: number
  pageSize: number
  totalPages: number
}

export interface FilterOption {
  value: string
  label: string
  count: number
}

export interface Facets {
  platforms: FilterOption[]
  regions: FilterOption[]
  categories: FilterOption[]
  minPriceCents: number
  maxPriceCents: number
  sorts: FilterOption[]
}

export interface Seller {
  id: number
  name: string
  rating: number
  reviewsCount: number
}

export interface Offer {
  id: number
  productId: number
  seller: Seller
  priceCents: number
  stock: number
}

export interface ProductDetail extends ProductSummary {
  description: string
  developer: string
  publisher: string
  releaseDate: string
  offers: Offer[]
  related: ProductSummary[]
}

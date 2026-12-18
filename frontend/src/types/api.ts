export type ProductKind = 'game' | 'gift_card'

export interface ProductSummary {
  id: number
  slug: string
  name: string
  kind: ProductKind
  platform: string
  region: string
  coverUrl: string
  categorySlug: string
  categoryName: string
  msrpCents: number
  fromPriceCents: number
  discountPercent: number
  cashbackCents: number
  offerCount: number
  unitsSold: number
}

export interface SearchResult extends ProductSummary {
  score: number
}

export interface Banner {
  id: number
  title: string
  subtitle: string
  imageUrl: string
  thumbUrl: string
  linkUrl: string
}

export interface NavLink {
  id: number
  label: string
  icon: string
  href: string
}

export interface HomeBlock {
  type: string
  title: string
  endpoint: string
  viewAllUrl: string
}

export interface HomeBlockData<T> {
  type: string
  title: string
  viewAllUrl: string
  items: T[]
}

export interface User {
  id: number
  email: string
  displayName: string
  createdAt: string
}

export interface AuthResult {
  token: string
  user: User
}

export interface ApiErrorBody {
  error: { code: string; message: string; details?: unknown }
}

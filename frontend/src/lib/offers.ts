import type { CartItem } from '../types/cart'
import type { Offer, ProductDetail, Seller } from '../types/catalog'
import type { PricedLine } from '../types/order'

export function toCartItem(product: ProductDetail, offer: Offer, quantity = 1): CartItem {
  return {
    offerId: offer.id,
    quantity,
    productSlug: product.slug,
    productName: product.name,
    coverUrl: product.coverUrl,
    platform: product.platform,
    region: product.region,
    sellerName: offer.seller.name,
    unitPriceCents: offer.priceCents,
  }
}

export function sellerScore(seller: Seller): { score: string; label: string } {
  const score = seller.rating * 2
  const label = score >= 9.75 ? 'Superb' : score >= 9 ? 'Excellent' : score >= 8 ? 'Great' : 'Good'
  return { score: score.toFixed(2), label }
}

export function stockStatus(stock: number): { label: string; tone: 'ok' | 'low' | 'out' } {
  if (stock <= 0) return { label: 'Out of stock', tone: 'out' }
  if (stock <= 5) return { label: `Only ${stock} left`, tone: 'low' }
  return { label: `${stock} in stock`, tone: 'ok' }
}

export interface OfferGroups {
  featured: Offer | undefined
  recommended: Offer[]
  others: Offer[]
  lowestId: number | undefined
}

export function groupOffers(offers: Offer[]): OfferGroups {
  const inStock = offers.filter((offer) => offer.stock > 0)
  const featured = inStock[0]
  const runnerUp = inStock.slice(1).sort((a, b) => b.seller.rating - a.seller.rating)[0]
  const recommended = [featured, runnerUp].filter((offer): offer is Offer => Boolean(offer))
  return {
    featured,
    recommended,
    others: offers.filter((offer) => !recommended.includes(offer)),
    lowestId: featured?.id,
  }
}

export function discountPercent(msrpCents: number, priceCents: number): number {
  return msrpCents > priceCents ? Math.floor(((msrpCents - priceCents) * 100) / msrpCents) : 0
}

export function cashbackPercent(cashbackCents: number, priceCents: number): number {
  return priceCents > 0 ? Math.round((cashbackCents * 100) / priceCents) : 0
}

export function maxQuantity(priced: PricedLine | undefined): number {
  return priced ? Math.min(10, Math.max(priced.available, 1)) : 10
}

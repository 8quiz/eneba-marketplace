import type { ProductSummary } from '../types/api'
import type { Facets, Page, ProductDetail } from '../types/catalog'
import { apiGet } from './client'

export function fetchCatalog(query: string, signal?: AbortSignal): Promise<Page<ProductSummary>> {
  return apiGet<Page<ProductSummary>>(`/api/products?${query}`, signal)
}

export function fetchFacets(query: string, signal?: AbortSignal): Promise<Facets> {
  return apiGet<Facets>(`/api/filters?${query}`, signal)
}

export function fetchProduct(slug: string, signal?: AbortSignal): Promise<ProductDetail> {
  return apiGet<ProductDetail>(`/api/products/${encodeURIComponent(slug)}`, signal)
}

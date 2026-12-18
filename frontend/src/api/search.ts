import type { SearchResult } from '../types/api'
import { fetchCatalog } from './catalog'
import { apiGet } from './client'

export interface SearchPreview {
  items: SearchResult[]
  total: number
}

export async function searchProducts(query: string, limit: number, signal?: AbortSignal) {
  const params = new URLSearchParams({ q: query, limit: String(limit) })
  const { items } = await apiGet<{ items: SearchResult[] }>(`/api/search?${params}`, signal)
  return items
}

export async function searchPreview(query: string, limit: number, signal?: AbortSignal): Promise<SearchPreview> {
  const countQuery = new URLSearchParams({ q: query, pageSize: '1' }).toString()
  const [items, page] = await Promise.all([searchProducts(query, limit, signal), fetchCatalog(countQuery, signal)])
  return { items, total: page.total }
}

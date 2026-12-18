import { useCallback, useMemo } from 'react'
import { useSearchParams } from 'react-router'

export type ListParam = 'platform' | 'region' | 'category'
export const LIST_PARAMS: ListParam[] = ['category', 'platform', 'region']
export const PAGE_SIZE = 20

export interface StoreParams {
  q: string
  platform: string[]
  region: string[]
  category: string[]
  minPrice: string
  maxPrice: string
  sort: string
  page: number
}

const splitList = (raw: string | null) => (raw ? raw.split(',').filter(Boolean) : [])

export function useStoreParams() {
  const [searchParams, setSearchParams] = useSearchParams()

  const params = useMemo<StoreParams>(
    () => ({
      q: searchParams.get('q') ?? '',
      platform: splitList(searchParams.get('platform')),
      region: splitList(searchParams.get('region')),
      category: splitList(searchParams.get('category')),
      minPrice: searchParams.get('minPrice') ?? '',
      maxPrice: searchParams.get('maxPrice') ?? '',
      sort: searchParams.get('sort') ?? '',
      page: Math.max(1, Number(searchParams.get('page')) || 1),
    }),
    [searchParams],
  )

  const update = useCallback(
    (changes: Record<string, string | string[]>, keepPage = false) => {
      setSearchParams((current) => {
        const next = new URLSearchParams(current)
        for (const [key, value] of Object.entries(changes)) {
          const text = Array.isArray(value) ? value.join(',') : value
          if (text) next.set(key, text)
          else next.delete(key)
        }
        if (!keepPage) next.delete('page')
        return next
      })
    },
    [setSearchParams],
  )

  const toggle = useCallback(
    (key: ListParam, value: string) => {
      const selected = params[key]
      update({ [key]: selected.includes(value) ? selected.filter((v) => v !== value) : [...selected, value] })
    },
    [params, update],
  )

  const setPage = useCallback((page: number) => update({ page: page > 1 ? String(page) : '' }, true), [update])
  const clearAll = useCallback(() => setSearchParams(params.sort ? { sort: params.sort } : {}), [params.sort, setSearchParams])

  const { listQuery, facetQuery } = useMemo(() => {
    const list = new URLSearchParams(searchParams)
    list.set('pageSize', String(PAGE_SIZE))
    list.sort()
    const facets = new URLSearchParams(list)
    for (const key of ['page', 'pageSize', 'sort']) facets.delete(key)
    return { listQuery: list.toString(), facetQuery: facets.toString() }
  }, [searchParams])

  return { params, listQuery, facetQuery, update, toggle, setPage, clearAll }
}

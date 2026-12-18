import { LIST_PARAMS, type ListParam, type StoreParams } from '../hooks/useStoreParams'
import type { Facets, FilterOption } from '../types/catalog'

export interface FilterGroup {
  key: ListParam
  title: string
  options: FilterOption[]
}

const groupTitles: Record<ListParam, string> = {
  category: 'Product type',
  platform: 'Platforms',
  region: 'Regions',
}

export function visibleOptions(options: FilterOption[], selected: string[]): FilterOption[] {
  return options
    .filter((option) => option.count > 0 || selected.includes(option.value))
    .sort((a, b) => b.count - a.count || a.label.localeCompare(b.label))
}

export function filterGroups(facets: Facets, params: StoreParams): FilterGroup[] {
  const source: Record<ListParam, FilterOption[]> = {
    category: facets.categories,
    platform: facets.platforms,
    region: facets.regions,
  }
  return LIST_PARAMS.map((key) => ({
    key,
    title: groupTitles[key],
    options: visibleOptions(source[key], params[key]),
  }))
}

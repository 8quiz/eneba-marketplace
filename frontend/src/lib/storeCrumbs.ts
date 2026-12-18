import type { Crumb } from '../components/ui/Breadcrumbs'
import type { ListParam, StoreParams } from '../hooks/useStoreParams'
import type { FilterGroup } from './filterGroups'
import { optionLabel } from './format'

export function storeCrumbs(params: StoreParams, groups: FilterGroup[]): Crumb[] {
  const single = (key: ListParam) => {
    if (params[key].length !== 1) return null
    const value = params[key][0]
    const option = groups.find((group) => group.key === key)?.options.find((o) => o.value === value)
    return { value, label: optionLabel(option?.label ?? value) }
  }

  const crumbs: Crumb[] = [{ label: 'Store', to: '/store' }]
  const category = single('category')
  if (category) {
    crumbs.push({ label: 'Categories', to: '/store' })
    crumbs.push({ label: category.label, to: `/store?category=${encodeURIComponent(category.value)}` })
  }
  const platform = single('platform')
  if (platform) crumbs.push({ label: platform.label, to: `/store?platform=${encodeURIComponent(platform.value)}` })

  const last = crumbs[crumbs.length - 1]
  crumbs[crumbs.length - 1] = { label: last.label }
  return crumbs
}

import type { ListParam, StoreParams } from '../../hooks/useStoreParams'
import type { FilterGroup } from '../../lib/filterGroups'
import type { Facets } from '../../types/catalog'
import { Skeleton } from '../ui/Skeleton'
import { CheckboxFilter } from './CheckboxFilter'
import { FilterSection } from './FilterSection'
import { PriceFilter } from './PriceFilter'

interface FilterSidebarProps {
  facets: Facets | null
  groups: FilterGroup[]
  params: StoreParams
  onToggle: (key: ListParam, value: string) => void
  onPrice: (minPrice: string, maxPrice: string) => void
}

export function FilterSidebar({ facets, groups, params, onToggle, onPrice }: FilterSidebarProps) {
  if (!facets) {
    return (
      <div className="flex flex-col gap-4" aria-busy="true">
        {Array.from({ length: 4 }, (_, i) => (
          <Skeleton key={i} className="h-36" />
        ))}
      </div>
    )
  }

  const priceActive = Number(Boolean(params.minPrice)) + Number(Boolean(params.maxPrice))

  return (
    <div className="flex flex-col gap-0.5">
      <FilterSection title="Price range (EUR)" activeCount={priceActive}>
        <PriceFilter
          minPrice={params.minPrice}
          maxPrice={params.maxPrice}
          boundsCents={[facets.minPriceCents, facets.maxPriceCents]}
          onApply={onPrice}
        />
      </FilterSection>
      {groups.filter((group) => group.options.length > 0).map((group) => (
        <FilterSection key={group.key} title={group.title} activeCount={params[group.key].length}>
          <CheckboxFilter
            title={group.title}
            options={group.options}
            selected={params[group.key]}
            onToggle={(value) => onToggle(group.key, value)}
          />
        </FilterSection>
      ))}
    </div>
  )
}

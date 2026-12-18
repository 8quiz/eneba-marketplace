import { useEffect } from 'react'
import { fetchCatalog, fetchFacets } from '../api/catalog'
import { ActiveFilterChips } from '../components/store/ActiveFilterChips'
import { FilterSidebar } from '../components/store/FilterSidebar'
import { Pagination } from '../components/store/Pagination'
import { ProductGrid } from '../components/store/ProductGrid'
import { StoreToolbar } from '../components/store/StoreToolbar'
import { Breadcrumbs } from '../components/ui/Breadcrumbs'
import { ErrorBlock } from '../components/ui/ErrorBlock'
import { useAsync } from '../hooks/useAsync'
import { useStoreParams } from '../hooks/useStoreParams'
import { filterGroups } from '../lib/filterGroups'
import { storeCrumbs } from '../lib/storeCrumbs'

export function StorePage() {
  const { params, listQuery, facetQuery, update, toggle, setPage, clearAll } = useStoreParams()

  const catalog = useAsync((signal) => fetchCatalog(listQuery, signal), listQuery)
  const facets = useAsync((signal) => fetchFacets(facetQuery, signal), facetQuery)

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [params.page])

  const page = catalog.data
  const groups = facets.data ? filterGroups(facets.data, params) : []

  return (
    <div className="container-eneba pt-6 pb-10">
      <Breadcrumbs items={storeCrumbs(params, groups)} />
      <h1 className="mb-9 text-[30px] leading-tight font-extrabold">
        {params.q ? (
          <>
            Results for <span className="text-yellow">“{params.q}”</span>
          </>
        ) : (
          'Games, Gift Cards, Top-Ups & More | Best Deals'
        )}
      </h1>

      <div className="flex flex-col gap-5 lg:flex-row">
        <aside className="lg:w-[220px] lg:shrink-0" aria-label="Filters">
          <FilterSidebar
            facets={facets.data}
            groups={groups}
            params={params}
            onToggle={toggle}
            onPrice={(minPrice, maxPrice) => update({ minPrice, maxPrice })}
          />
        </aside>

        <section className="min-w-0 flex-1" aria-label="Products">
          <ActiveFilterChips params={params} groups={groups} update={update} toggle={toggle} clearAll={clearAll} />
          <StoreToolbar
            query={params.q}
            total={catalog.loading ? null : (page?.total ?? null)}
            sort={params.sort}
            sorts={facets.data?.sorts ?? []}
            onSort={(sort) => update({ sort })}
          />
          {catalog.error ? (
            <ErrorBlock message="Products could not be loaded." onRetry={catalog.reload} />
          ) : (
            <ProductGrid products={page?.items ?? null} refreshing={catalog.loading} onReset={clearAll} />
          )}
          {page && <Pagination page={params.page} totalPages={page.totalPages} onPage={setPage} />}
        </section>
      </div>
    </div>
  )
}

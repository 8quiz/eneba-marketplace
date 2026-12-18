export function storeSearchUrl(pathname: string, currentSearch: string, query: string): string {
  const params = new URLSearchParams(pathname === '/store' ? currentSearch : '')
  params.delete('page')
  if (query) params.set('q', query)
  else params.delete('q')

  const search = params.toString()
  return search ? `/store?${search}` : '/store'
}

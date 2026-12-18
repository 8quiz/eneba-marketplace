import { useLocation, useSearchParams } from 'react-router'
import { Logo } from '../ui/Logo'
import { HeaderActions } from './HeaderActions'
import { MainNav } from './MainNav'
import { SearchBar } from './SearchBar'

export function Header() {
  const { pathname } = useLocation()
  const [searchParams] = useSearchParams()
  const storeQuery = pathname === '/store' ? (searchParams.get('q') ?? '') : ''

  return (
    <header className="relative z-30 bg-brand max-[930px]:sticky max-[930px]:top-0 max-[930px]:border-b max-[930px]:border-surface">
      <div className="container-eneba flex min-h-[55px] items-center gap-5 py-5">
        <Logo />
        <SearchBar key={storeQuery} initialQuery={storeQuery} />
        <HeaderActions />
      </div>
      <MainNav />
    </header>
  )
}

import { useCallback, useState } from 'react'
import { Link, useLocation } from 'react-router'
import { headerLinks, saleLink } from '../../config/navigation'
import { MenuIcon } from '../ui/EnebaIcons'
import { CategoriesDrawer } from './CategoriesDrawer'

const tabClass =
  'flex h-full items-center gap-2.5 px-2.5 text-[16px] leading-none font-semibold whitespace-nowrap text-soft transition-colors hover:bg-surface hover:text-yellow focus-visible:bg-surface focus-visible:text-yellow focus-visible:outline-none'
const activeClass = 'bg-surface text-yellow'

export function MainNav() {
  const { pathname, search } = useLocation()
  const [categoriesOpen, setCategoriesOpen] = useState(false)
  const closeCategories = useCallback(() => setCategoriesOpen(false), [])
  const current = pathname + search

  return (
    <nav aria-label="Main" className="bg-brand-dark">
      <ul className="container-eneba scrollbar-none flex h-[50px] items-stretch overflow-x-auto">
        <li>
          <button
            type="button"
            aria-haspopup="dialog"
            aria-expanded={categoriesOpen}
            onClick={() => setCategoriesOpen(true)}
            className={`${tabClass} -ml-2.5 ${categoriesOpen ? activeClass : ''}`}
          >
            <MenuIcon />
            Categories
          </button>
        </li>
        {headerLinks.map((link) => {
          const active = current === link.to
          return (
            <li key={link.to}>
              <Link to={link.to} aria-current={active ? 'page' : undefined} className={`${tabClass} ${active ? activeClass : ''}`}>
                {link.label}
              </Link>
            </li>
          )
        })}
        <li className="relative z-0 flex items-stretch">
          <Link
            to={saleLink.to}
            className="relative mx-2.5 my-2 flex items-center rounded-[5px] bg-[linear-gradient(90deg,#d32252_0%,#3c1395_100%)] px-[15px] text-[16px] leading-none font-extrabold whitespace-nowrap text-soft transition-colors before:absolute before:-inset-px before:-z-10 before:rounded-[6px] before:bg-[linear-gradient(90deg,#e0426e_0%,#7a4edf_100%)] hover:bg-[linear-gradient(90deg,#a21a4a_0%,#351183_100%)] hover:text-white"
          >
            {saleLink.label}
          </Link>
        </li>
      </ul>
      <CategoriesDrawer open={categoriesOpen} onClose={closeCategories} />
    </nav>
  )
}

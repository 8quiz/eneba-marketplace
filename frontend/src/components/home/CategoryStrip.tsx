import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router'
import type { NavLink } from '../../types/api'
import { ArrowIcon } from '../ui/EnebaIcons'
import { navIcon } from './navIcons'

const SCROLL_STEP = 400
const arrowClass =
  'relative z-10 self-stretch p-2.5 transition-[color,opacity,background-color] duration-250 ease-[ease] hover:bg-brand hover:text-yellow disabled:pointer-events-none disabled:text-[#9385b2]'

export function CategoryStrip({ links }: { links: NavLink[] }) {
  const listRef = useRef<HTMLUListElement>(null)
  const [canScroll, setCanScroll] = useState({ left: false, right: false })

  const updateArrows = () => {
    const el = listRef.current
    if (!el) return
    setCanScroll({ left: el.scrollLeft > 0, right: el.scrollLeft + el.clientWidth < el.scrollWidth - 1 })
  }

  useEffect(() => {
    updateArrows()
    window.addEventListener('resize', updateArrows)
    return () => window.removeEventListener('resize', updateArrows)
  }, [links])

  const scrollBy = (direction: 1 | -1) =>
    listRef.current?.scrollBy({ left: direction * SCROLL_STEP, behavior: 'smooth' })

  return (
    <nav aria-label="Categories" className="container-eneba">
      <div className="mt-[50px] flex items-center">
        <button type="button" aria-label="Scroll left" disabled={!canScroll.left} onClick={() => scrollBy(-1)} className={`${arrowClass} -ml-5 bg-[linear-gradient(90deg,#4618ac_50%,transparent)]`}>
          <ArrowIcon direction="left" />
        </button>
        <ul ref={listRef} onScroll={updateArrows} className="scrollbar-none -mx-5 flex flex-1 items-start justify-between gap-[5px] overflow-x-auto scroll-smooth">
          {links.map((link) => {
            const Icon = navIcon(link.icon)
            return (
              <li key={link.id}>
                <Link
                  to={link.href}
                  className="flex w-[100px] flex-col items-center gap-2.5 text-center text-[12px] leading-[18px] font-extrabold transition-colors duration-250 ease-[ease] hover:text-yellow focus-visible:text-yellow focus-visible:outline-none"
                >
                  <Icon size={32} strokeWidth={1.5} />
                  {link.label}
                </Link>
              </li>
            )
          })}
        </ul>
        <button type="button" aria-label="Scroll right" disabled={!canScroll.right} onClick={() => scrollBy(1)} className={`${arrowClass} -mr-5 bg-[linear-gradient(90deg,transparent,#4618ac_50%)]`}>
          <ArrowIcon direction="right" />
        </button>
      </div>
    </nav>
  )
}

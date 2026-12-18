import { X } from 'lucide-react'
import { useEffect } from 'react'
import { Link } from 'react-router'
import { fetchHomeBlock } from '../../api/home'
import { useAsync } from '../../hooks/useAsync'
import type { NavLink } from '../../types/api'
import { Logo } from '../ui/Logo'

interface CategoriesDrawerProps {
  open: boolean
  onClose: () => void
}

const itemClass = 'flex items-center px-5 py-2.5 text-[16px] leading-[19.2px] transition-colors duration-125 hover:text-yellow focus-visible:text-yellow focus-visible:outline-none'

export function CategoriesDrawer({ open, onClose }: CategoriesDrawerProps) {
  const { data } = useAsync(
    (signal) => (open ? fetchHomeBlock<NavLink>('/api/home/blocks/category-nav', signal) : Promise.resolve(null)),
    open ? 'categories' : 'closed',
  )
  const links = data?.items ?? []

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [open, onClose])

  return (
    <div inert={!open} className={`fixed inset-0 z-50 ${open ? '' : 'pointer-events-none'}`}>
      <button
        type="button"
        tabIndex={-1}
        aria-label="Close categories"
        onClick={onClose}
        className={`absolute inset-0 cursor-default bg-black/40 transition-opacity duration-250 ease-[ease] ${open ? 'opacity-100' : 'opacity-0'}`}
      />
      <aside
        role="dialog"
        aria-label="Categories"
        className={`absolute inset-y-0 left-0 flex w-[400px] max-w-[90vw] flex-col bg-brand drop-shadow-[0_6px_12px_rgba(0,0,0,0.25)] transition-transform duration-250 ease-[ease] ${
          open ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <header className="flex h-[62px] shrink-0 items-center justify-between border-b border-[#3c1395] px-5">
          <Logo width={102} />
          <button type="button" onClick={onClose} aria-label="Close categories" className="-mr-2.5 p-2.5 transition-colors duration-250 ease-[ease] hover:text-yellow">
            <X size={16} strokeWidth={2.5} />
          </button>
        </header>
        <nav className="overflow-y-auto py-3">
          <Link to="/store" onClick={onClose} className={itemClass}>
            All offers
          </Link>
          {links.map((link) => (
            <Link key={link.id} to={link.href} onClick={onClose} className={itemClass}>
              {link.label}
            </Link>
          ))}
        </nav>
      </aside>
    </div>
  )
}

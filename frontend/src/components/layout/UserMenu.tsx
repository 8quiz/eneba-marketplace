import { ChevronRight, CircleDollarSign, LogOut, ShoppingBasket, User } from 'lucide-react'
import { useCallback, useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router'
import { useAuth } from '../../context/authContext'
import { useAccountStats } from '../../hooks/useAccountStats'
import { formatPrice } from '../../lib/format'
import type { User as UserType } from '../../types/api'
import { Avatar } from '../account/Avatar'
import { ProfileProgress } from '../account/ProfileProgress'

const itemClass =
  'flex w-full items-center gap-[15px] px-5 py-2.5 text-left text-[15px] transition-colors hover:bg-brand-dark focus-visible:bg-brand-dark focus-visible:outline-none'

export function UserMenu({ user }: { user: UserType }) {
  const { logout } = useAuth()
  const navigate = useNavigate()
  const [open, setOpen] = useState(false)
  const close = useCallback(() => setOpen(false), [])
  const { stats, tasks } = useAccountStats(open)

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && close()
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [open, close])

  const signOut = () => {
    close()
    logout()
    navigate('/')
  }

  return (
    <div className="relative flex items-center self-stretch">
      <button
        type="button"
        aria-haspopup="menu"
        aria-expanded={open}
        aria-label={`Account menu for ${user.displayName}`}
        onClick={() => setOpen((o) => !o)}
        className="rounded-full p-1.5 transition-opacity hover:opacity-85"
      >
        <Avatar size="sm" />
      </button>

      {open && (
        <>
          <button type="button" tabIndex={-1} aria-label="Close account menu" onClick={close} className="fixed inset-0 z-40 animate-[fade-in_250ms_ease] cursor-default bg-black/40" />
          <div role="menu" className="absolute top-[calc(100%+8px)] -right-3 z-50 w-[290px] animate-[fade-in_100ms_ease-out] bg-brand-light pb-2.5 shadow-[0_7px_15px_0_rgba(0,0,0,0.2)]">
            <span aria-hidden="true" className="absolute -top-2 right-[22px] size-4 rotate-45 bg-brand-light" />
            <div className="relative flex items-center gap-3 px-5 pt-5 pb-4">
              <Avatar size="sm" />
              <div className="min-w-0">
                <p className="truncate text-[14px] font-extrabold">{user.displayName}</p>
                <p className="truncate text-[14px] text-soft">{user.email}</p>
              </div>
            </div>
            <Link to="/account" onClick={close} className="mx-5 flex items-center gap-3 border-y border-[#693bd1] py-5 hover:text-yellow">
              <span className="flex-1">
                <ProfileProgress tasks={tasks} />
              </span>
              <ChevronRight size={18} aria-hidden="true" />
            </Link>
            <div className="pt-2.5">
              <Link role="menuitem" to="/account" onClick={close} className={itemClass}>
                <User size={18} strokeWidth={1.75} /> My account
              </Link>
              <Link role="menuitem" to="/account" onClick={close} className={itemClass}>
                <CircleDollarSign size={18} strokeWidth={1.75} /> Cashback
                <span className="ml-auto font-extrabold text-[#3ddcb3]">{formatPrice(stats?.cashbackCents ?? 0)}</span>
              </Link>
              <Link role="menuitem" to="/orders" onClick={close} className={itemClass}>
                <ShoppingBasket size={18} strokeWidth={1.75} /> My Orders
              </Link>
              <button role="menuitem" type="button" onClick={signOut} className={itemClass}>
                <LogOut size={18} strokeWidth={1.75} /> Log out
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  )
}

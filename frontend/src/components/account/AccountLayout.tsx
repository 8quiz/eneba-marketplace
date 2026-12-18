import { LogOut, ShoppingBasket, User } from 'lucide-react'
import { NavLink, Outlet, useNavigate } from 'react-router'
import { useAuth } from '../../context/authContext'
import { Avatar } from './Avatar'

const linkClass = ({ isActive }: { isActive: boolean }) =>
  `flex items-center gap-[15px] border-l-4 px-5 py-3 text-[15px] transition-colors hover:bg-brand-dark ${
    isActive ? 'border-yellow bg-brand-dark font-extrabold text-yellow' : 'border-transparent'
  }`

export function AccountLayout() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  return (
    <div className="container-eneba grid gap-5 py-10 lg:grid-cols-[260px_1fr]">
      <aside className="self-start bg-brand-light pb-2.5">
        <div className="flex items-center gap-3 border-b border-[#693bd1] p-5">
          <Avatar />
          <div className="min-w-0">
            <p className="truncate text-[15px] font-extrabold">{user?.displayName}</p>
            <p className="truncate text-[13px] text-soft">{user?.email}</p>
          </div>
        </div>
        <nav aria-label="Account" className="pt-2.5">
          <NavLink to="/account" end className={linkClass}>
            <User size={18} strokeWidth={1.75} /> My account
          </NavLink>
          <NavLink to="/orders" className={linkClass}>
            <ShoppingBasket size={18} strokeWidth={1.75} /> My Orders
          </NavLink>
          <button
            type="button"
            onClick={() => {
              logout()
              navigate('/')
            }}
            className="flex w-full items-center gap-[15px] border-l-4 border-transparent px-5 py-3 text-[15px] transition-colors hover:bg-brand-dark"
          >
            <LogOut size={18} strokeWidth={1.75} /> Log out
          </button>
        </nav>
      </aside>
      <div className="min-w-0">
        <Outlet />
      </div>
    </div>
  )
}

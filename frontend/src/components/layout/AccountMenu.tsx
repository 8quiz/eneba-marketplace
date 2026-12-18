import { User } from 'lucide-react'
import { Link, useLocation } from 'react-router'
import { useAuth } from '../../context/authContext'
import { UserMenu } from './UserMenu'

const linkClass = 'flex items-center self-stretch p-2.5 text-[14px] font-semibold transition-colors hover:text-yellow'

export function AccountMenu() {
  const { user, loading } = useAuth()
  const { pathname, search } = useLocation()

  if (loading) return <span className="h-5 w-32 animate-pulse bg-skeleton/50" aria-hidden="true" />
  if (user) return <UserMenu user={user} />

  const next = encodeURIComponent(pathname + search)

  return (
    <div className="flex items-center self-stretch">
      <Link to={`/login?next=${next}`} className={linkClass}>
        <User size={22} className="mr-1.5" />
        Log in
      </Link>
      <span className="-mx-1 text-[14px]" aria-hidden="true">
        |
      </span>
      <Link to={`/register?next=${next}`} className={linkClass}>
        Register
      </Link>
    </div>
  )
}

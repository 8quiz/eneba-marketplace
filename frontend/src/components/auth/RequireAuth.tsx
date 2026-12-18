import { LoaderCircle } from 'lucide-react'
import { Navigate, Outlet, useLocation } from 'react-router'
import { useAuth } from '../../context/authContext'
import { loginUrl } from '../../lib/redirect'

export function RequireAuth() {
  const { user, loading } = useAuth()
  const { pathname, search } = useLocation()

  if (loading) {
    return (
      <div className="flex justify-center py-24" aria-busy="true">
        <LoaderCircle size={36} className="animate-spin text-muted" aria-label="Checking your session" />
      </div>
    )
  }
  if (!user) return <Navigate to={loginUrl(pathname, search)} replace />
  return <Outlet />
}

import { fetchOrders } from '../api/orders'
import { useAuth } from '../context/authContext'
import { profileTasks, summarizeOrders } from '../lib/accountStats'
import { useAsync } from './useAsync'

export function useAccountStats(enabled = true) {
  const { user } = useAuth()
  const { data: orders, error, reload } = useAsync(
    (signal) => (enabled ? fetchOrders(signal) : Promise.resolve(null)),
    enabled ? `account:${user?.id}` : 'account:idle',
  )
  const stats = orders ? summarizeOrders(orders) : null

  return {
    orders,
    stats,
    tasks: stats ? profileTasks(stats) : null,
    error,
    reload,
  }
}

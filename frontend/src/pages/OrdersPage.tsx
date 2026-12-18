import { Package } from 'lucide-react'
import { Link } from 'react-router'
import { fetchOrders } from '../api/orders'
import { OrderCard } from '../components/orders/OrderCard'
import { ErrorBlock } from '../components/ui/ErrorBlock'
import { Skeleton } from '../components/ui/Skeleton'
import { useAuth } from '../context/authContext'
import { useAsync } from '../hooks/useAsync'

export function OrdersPage() {
  const { user } = useAuth()
  const { data: orders, error, reload } = useAsync(fetchOrders, `orders:${user?.id}`)

  return (
    <div>
      <h1 className="text-[30px] font-extrabold">My Orders</h1>
      <p className="mb-8 text-[14px] text-muted">Your purchases and their activation keys.</p>

      {error ? (
        <ErrorBlock message="Your orders could not be loaded." onRetry={reload} />
      ) : !orders ? (
        <div className="flex flex-col gap-4" aria-busy="true">
          <Skeleton className="h-[200px]" />
          <Skeleton className="h-[200px]" />
        </div>
      ) : orders.length === 0 ? (
        <div className="flex flex-col items-center gap-3 bg-row px-5 py-16 text-center">
          <Package size={48} strokeWidth={1.25} className="text-yellow" aria-hidden="true" />
          <p className="text-[20px] font-extrabold">No orders yet</p>
          <p className="text-[14px] text-soft">When you buy a game or gift card, its key will appear here.</p>
          <Link to="/store" className="mt-2 bg-yellow px-6 py-2.5 text-[15px] font-extrabold text-black transition-colors hover:bg-yellow-hover focus-visible:bg-yellow-hover active:bg-yellow-active">
            Explore the store
          </Link>
        </div>
      ) : (
        <div className="flex flex-col gap-5">
          {orders.map((order) => (
            <OrderCard key={order.id} order={order} linkToDetail />
          ))}
        </div>
      )}
    </div>
  )
}

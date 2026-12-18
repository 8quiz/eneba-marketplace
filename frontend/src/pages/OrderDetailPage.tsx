import { ChevronLeft } from 'lucide-react'
import { Link, useParams } from 'react-router'
import { fetchOrder } from '../api/orders'
import { ApiError } from '../api/client'
import { OrderCard } from '../components/orders/OrderCard'
import { ErrorBlock } from '../components/ui/ErrorBlock'
import { Skeleton } from '../components/ui/Skeleton'
import { useAsync } from '../hooks/useAsync'

export function OrderDetailPage() {
  const { id = '' } = useParams()
  const { data: order, error, reload } = useAsync((signal) => fetchOrder(id, signal), `order:${id}`)

  const notFound = error instanceof ApiError && error.status === 404

  return (
    <div>
      <Link to="/orders" className="mb-5 inline-flex items-center gap-1 text-[14px] font-extrabold text-soft hover:text-yellow">
        <ChevronLeft size={16} aria-hidden="true" /> All orders
      </Link>

      {error ? (
        <ErrorBlock
          message={notFound ? 'This order does not exist.' : 'The order could not be loaded.'}
          onRetry={notFound ? undefined : reload}
        />
      ) : !order || String(order.id) !== id ? (
        <Skeleton className="h-[260px]" />
      ) : (
        <>
          <OrderCard order={order} />
          <p className="mt-4 text-[12px] text-muted">Payment reference: {order.paymentRef}</p>
        </>
      )}
    </div>
  )
}

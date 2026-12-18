import { Link, useParams } from 'react-router'
import { fetchOrder } from '../api/orders'
import { ApiError } from '../api/client'
import { OrderCard } from '../components/orders/OrderCard'
import { PurchaseSuccess } from '../components/orders/PurchaseSuccess'
import { ErrorBlock } from '../components/ui/ErrorBlock'
import { Skeleton } from '../components/ui/Skeleton'
import { useAsync } from '../hooks/useAsync'

export function CheckoutSuccessPage() {
  const { id = '' } = useParams()
  const { data: order, error, reload } = useAsync((signal) => fetchOrder(id, signal), `order:${id}`)
  const notFound = error instanceof ApiError && error.status === 404

  return (
    <div className="container-checkout">
      {error ? (
        <ErrorBlock
          message={notFound ? 'This order does not exist.' : 'The order could not be loaded.'}
          onRetry={notFound ? undefined : reload}
        />
      ) : !order || String(order.id) !== id ? (
        <Skeleton className="h-[360px]" />
      ) : (
        <>
          <PurchaseSuccess
            totalCents={order.totalCents}
            keyCount={order.items.reduce((sum, item) => sum + item.keys.length, 0)}
          />
          <OrderCard order={order} />
          <div className="mt-[30px] flex flex-wrap justify-center gap-[15px]">
            <Link
              to="/orders"
              className="flex h-[35px] min-w-[194px] items-center justify-center border border-white px-5 text-[15px] leading-none font-extrabold transition-colors hover:border-yellow hover:bg-black/30 focus-visible:bg-black/40 active:bg-black/40"
            >
              Go to My Orders
            </Link>
            <Link
              to="/store"
              className="flex h-[35px] min-w-[194px] items-center justify-center bg-yellow px-5 text-[15px] font-extrabold text-black transition-colors hover:bg-yellow-hover focus-visible:bg-yellow-hover active:bg-yellow-active"
            >
              Continue shopping
            </Link>
          </div>
        </>
      )}
    </div>
  )
}

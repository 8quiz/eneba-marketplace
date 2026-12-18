import { CircleCheck } from 'lucide-react'
import { Link } from 'react-router'
import { paymentLabel } from '../../config/paymentMethods'
import { formatPrice } from '../../lib/format'
import type { Order } from '../../types/order'
import { OrderItemRow } from './OrderItemRow'

const dateFormat = new Intl.DateTimeFormat('en-IE', { dateStyle: 'medium', timeStyle: 'short' })

export function OrderCard({ order, linkToDetail = false }: { order: Order; linkToDetail?: boolean }) {
  const units = order.items.reduce((sum, item) => sum + item.quantity, 0)

  return (
    <article className="bg-row" aria-labelledby={`order-${order.id}`}>
      <header className="flex flex-wrap items-center gap-x-6 gap-y-2 border-b border-white/10 px-5 py-4">
        <h2 id={`order-${order.id}`} className="text-[18px] font-extrabold">
          {linkToDetail ? (
            <Link to={`/orders/${order.id}`} className="hover:text-yellow">
              Order #{order.id}
            </Link>
          ) : (
            `Order #${order.id}`
          )}
        </h2>
        <span className="flex items-center gap-1.5 bg-teal/15 px-2 py-0.5 text-[12px] font-extrabold text-teal uppercase">
          <CircleCheck size={13} aria-hidden="true" /> {order.status}
        </span>
        <time dateTime={order.createdAt} className="text-[13px] text-muted">
          {dateFormat.format(new Date(order.createdAt))}
        </time>
        <span className="text-[13px] text-muted">
          {paymentLabel(order.paymentMethod)} · {units} key{units === 1 ? '' : 's'}
        </span>
        <span className="ml-auto text-[20px] font-extrabold">{formatPrice(order.totalCents)}</span>
      </header>

      <ul className="divide-y divide-white/10 px-5">
        {order.items.map((item) => (
          <OrderItemRow key={item.id} item={item} />
        ))}
      </ul>
    </article>
  )
}

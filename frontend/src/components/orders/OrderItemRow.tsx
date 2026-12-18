import { Link } from 'react-router'
import { formatPrice, optionLabel } from '../../lib/format'
import type { OrderItem } from '../../types/order'
import { KeyCode } from './KeyCode'

export function OrderItemRow({ item }: { item: OrderItem }) {
  return (
    <li className="flex flex-col gap-4 py-4 sm:flex-row">
      <img src={item.coverUrl} alt="" className="h-[96px] w-[72px] shrink-0 object-cover" />

      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-baseline justify-between gap-x-4">
          <Link to={`/product/${item.productSlug}`} className="text-[15px] font-extrabold hover:text-yellow">
            {item.productName}
          </Link>
          <span className="text-[14px] font-extrabold">
            {item.quantity} × {formatPrice(item.unitPriceCents)}
          </span>
        </div>
        <p className="mt-0.5 text-[12px] text-muted">
          <span className="font-extrabold text-teal uppercase">{optionLabel(item.region)}</span> ·{' '}
          {item.platform === 'Other' ? 'Gift card' : item.platform} · Seller: {item.sellerName}
        </p>

        <p className="mt-3 mb-1.5 text-[12px] font-extrabold tracking-wide text-soft uppercase">
          Activation key{item.keys.length === 1 ? '' : 's'}
        </p>
        <ul className="flex max-w-[460px] flex-col gap-2">
          {item.keys.map((key) => (
            <li key={key}>
              <KeyCode code={key} />
            </li>
          ))}
        </ul>
      </div>
    </li>
  )
}

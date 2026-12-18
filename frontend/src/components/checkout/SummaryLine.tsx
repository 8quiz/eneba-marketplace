import { Trash2 } from 'lucide-react'
import { Link } from 'react-router'
import { useCart } from '../../context/cartContext'
import { formatPrice } from '../../lib/format'
import { maxQuantity } from '../../lib/offers'
import type { CartItem } from '../../types/cart'
import type { PricedLine } from '../../types/order'
import { QuantityStepper } from '../ui/QuantityStepper'
import { DigitalProductNote } from './DigitalProductNote'
import { LineProblem } from './LineProblem'
import { SellerTag } from './SellerTag'

export function SummaryLine({ item, priced }: { item: CartItem; priced: PricedLine | undefined }) {
  const { setQuantity, removeItem } = useCart()
  const unitCents = priced?.unitPriceCents ?? item.unitPriceCents

  return (
    <li>
      <SellerTag name={item.sellerName} soldBy />
      <div className="mt-1 flex gap-2.5">
        <img src={item.coverUrl} alt="" className="h-[70px] w-[50px] shrink-0 object-cover" />
        <div className="min-w-0 flex-1">
          <div className="flex items-start justify-between gap-3">
            <Link
              to={`/product/${item.productSlug}`}
              className="line-clamp-2 text-[15px] leading-5 font-extrabold transition-colors hover:text-yellow"
            >
              {item.productName}
            </Link>
            <button
              type="button"
              aria-label={`Remove ${item.productName}`}
              onClick={() => removeItem(item.offerId)}
              className="p-0.5 text-white/90 transition-colors hover:text-[#ff7a9a]"
            >
              <Trash2 size={17} strokeWidth={1.5} />
            </button>
          </div>
          <DigitalProductNote className="mt-1" />
          <LineProblem priced={priced} />
          <div className="flex items-center justify-between">
            <QuantityStepper
              quantity={item.quantity}
              label={item.productName}
              max={maxQuantity(priced)}
              onChange={(quantity) => setQuantity(item.offerId, quantity)}
            />
            <span className="text-[15px] font-extrabold">{formatPrice(unitCents * item.quantity)}</span>
          </div>
        </div>
      </div>
    </li>
  )
}

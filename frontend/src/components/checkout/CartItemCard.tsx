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

export function CartItemCard({ item, priced }: { item: CartItem; priced: PricedLine | undefined }) {
  const { setQuantity, removeItem } = useCart()
  const unitCents = priced?.unitPriceCents ?? item.unitPriceCents

  return (
    <li className="flex bg-[#2f0f73]">
      <img src={item.coverUrl} alt="" className="h-[126px] w-[90px] shrink-0 object-cover" />
      <div className="flex min-w-0 flex-1 flex-col py-3.5 pr-5 pl-[19px]">
        <div className="flex items-start justify-between gap-3">
          <SellerTag name={item.sellerName} soldBy />
          <button
            type="button"
            aria-label={`Remove ${item.productName}`}
            onClick={() => removeItem(item.offerId)}
            className="-mt-0.5 p-0.5 text-white/90 transition-colors hover:text-[#ff7a9a]"
          >
            <Trash2 size={18} strokeWidth={1.5} />
          </button>
        </div>
        <Link
          to={`/product/${item.productSlug}`}
          className="mt-1.5 line-clamp-2 text-[15px] leading-5 font-extrabold transition-colors hover:text-yellow"
        >
          {item.productName}
        </Link>
        <LineProblem priced={priced} />

        <div className="mt-auto flex flex-wrap items-center gap-x-5 gap-y-2 pt-2">
          <DigitalProductNote className="flex-1" />
          <QuantityStepper
            size="md"
            quantity={item.quantity}
            label={item.productName}
            max={maxQuantity(priced)}
            onChange={(quantity) => setQuantity(item.offerId, quantity)}
          />
          <span className="min-w-[70px] text-right text-[15px] font-extrabold">
            {formatPrice(unitCents * item.quantity)}
          </span>
        </div>
      </div>
    </li>
  )
}

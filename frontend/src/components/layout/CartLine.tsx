import { Trash2 } from 'lucide-react'
import { Link } from 'react-router'
import { useCart } from '../../context/cartContext'
import { formatPrice } from '../../lib/format'
import type { CartItem } from '../../types/cart'
import { DigitalProductNote } from '../checkout/DigitalProductNote'
import { SellerTag } from '../checkout/SellerTag'
import { QuantityStepper } from '../ui/QuantityStepper'

export function CartLine({ item }: { item: CartItem }) {
  const { setQuantity, removeItem, closeCart } = useCart()

  return (
    <li className="relative flex gap-2.5 border-b border-[#693bd1] px-5 py-2.5 last:border-b-0">
      <img src={item.coverUrl} alt="" className="h-[70px] w-[50px] shrink-0 object-cover" />
      <div className="min-w-0 flex-1">
        <SellerTag name={item.sellerName} className="pr-7" />
        <Link
          to={`/product/${item.productSlug}`}
          onClick={closeCart}
          className="mt-1 line-clamp-2 text-[14px] leading-[18px] font-extrabold transition-colors hover:text-yellow"
        >
          {item.productName}
        </Link>
        <DigitalProductNote className="mt-1" />
        <div className="mt-0.5 flex items-center justify-between">
          <QuantityStepper
            quantity={item.quantity}
            label={item.productName}
            onChange={(quantity) => setQuantity(item.offerId, quantity)}
          />
          <span className="text-[14px] font-extrabold">{formatPrice(item.unitPriceCents * item.quantity)}</span>
        </div>
      </div>
      <button
        type="button"
        aria-label={`Remove ${item.productName}`}
        onClick={() => removeItem(item.offerId)}
        className="absolute top-2.5 right-4 p-1 text-white/80 transition-colors hover:text-[#ff7a9a]"
      >
        <Trash2 size={17} strokeWidth={1.5} />
      </button>
    </li>
  )
}

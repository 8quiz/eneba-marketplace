import { Plus, RefreshCw } from 'lucide-react'
import { discountPercent } from '../../lib/offers'
import { formatPrice } from '../../lib/format'
import type { Offer } from '../../types/catalog'
import type { PaymentMethod } from '../../types/order'
import { CartIcon } from '../ui/EnebaIcons'
import { HintIcon } from '../ui/HintIcon'
import { SafeCheckout } from './SafeCheckout'

interface BestOfferBoxProps {
  offer: Offer | undefined
  msrpCents: number
  cashbackPercent: number
  otherOffers: Offer[]
  onBuyNow: (offer: Offer, method?: PaymentMethod) => void
  onAddToCart: (offer: Offer) => void
}

export function BestOfferBox({ offer, msrpCents, cashbackPercent, otherOffers, onBuyNow, onAddToCart }: BestOfferBoxProps) {
  if (!offer) {
    return (
      <div className="flex flex-col gap-[5px]">
        <div className="bg-brand-light p-5 text-center">
          <p className="text-[18px] font-extrabold">Currently unavailable</p>
          <p className="mt-1 text-[14px] text-soft">No seller has this product in stock right now.</p>
        </div>
        <SafeCheckout />
      </div>
    )
  }

  const discount = discountPercent(msrpCents, offer.priceCents)
  const cheapestOther = Math.min(...otherOffers.map((o) => o.priceCents))

  return (
    <div className="flex flex-col gap-[5px]">
      <div className="bg-brand-light">
        <div className="p-5">
          <p className="text-[12px] font-extrabold text-yellow uppercase">Featured offer</p>
          {discount > 0 && (
            <p className="mt-4 flex items-center gap-1 text-[13px] font-extrabold">
              <s className="text-white/70">{formatPrice(msrpCents)}</s>
              <span className="text-lime">-{discount}%</span>
              <HintIcon hint="Compared with the recommended retail price." size={14} />
            </p>
          )}
          <p className={`text-[32px] leading-[40px] font-extrabold ${discount > 0 ? '' : 'mt-4'}`}>
            {formatPrice(offer.priceCents)}
          </p>
          {cashbackPercent > 0 && (
            <p className="mt-1 flex items-center gap-1.5 text-[15px] font-extrabold text-lime">
              <RefreshCw size={15} strokeWidth={2.5} aria-hidden="true" />
              {cashbackPercent}% Cashback
            </p>
          )}

          <button
            type="button"
            onClick={() => onBuyNow(offer, 'paypal')}
            aria-label="Buy now with PayPal"
            className="mt-6 flex h-[35px] w-full items-center justify-center bg-white transition-colors hover:bg-soft"
          >
            <img src="/eneba/payments/braintree_paypal.svg" alt="" className="h-[22px]" />
          </button>
          <div className="mt-[15px] flex gap-[15px]">
            <button
              type="button"
              onClick={() => onBuyNow(offer)}
              className="h-[35px] flex-1 bg-yellow text-[15px] leading-none font-extrabold text-black transition-colors hover:bg-yellow-hover focus-visible:bg-yellow-hover active:bg-yellow-active"
            >
              Buy now
            </button>
            <button
              type="button"
              onClick={() => onAddToCart(offer)}
              aria-label="Add to cart"
              title="Add to cart"
              className="flex h-[35px] w-[52px] items-center justify-center border border-white transition-colors hover:border-yellow hover:text-yellow"
            >
              <Plus size={14} strokeWidth={3.5} aria-hidden="true" />
              <CartIcon size={18} />
            </button>
          </div>
        </div>

        {otherOffers.length > 0 && (
          <a
            href="#offers-title"
            className="block border-t border-[#38148b] py-[11px] text-center text-[15px] text-yellow hover:underline"
          >
            +{otherOffers.length} offer{otherOffers.length === 1 ? '' : 's'} from {formatPrice(cheapestOther)}
          </a>
        )}
      </div>
      <SafeCheckout />
    </div>
  )
}

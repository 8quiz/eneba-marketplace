import { RefreshCw } from 'lucide-react'
import { discountPercent } from '../../lib/offers'
import { formatPrice } from '../../lib/format'
import type { Offer } from '../../types/catalog'
import { HintIcon } from '../ui/HintIcon'
import { SellerInfo } from './SellerInfo'

interface OfferRowProps {
  offer: Offer
  msrpCents: number
  cashbackPercent: number
  featuredCover?: string
  lowest: boolean
  onBuyNow: (offer: Offer) => void
}

export function OfferRow({ offer, msrpCents, cashbackPercent, featuredCover, lowest, onBuyNow }: OfferRowProps) {
  const discount = discountPercent(msrpCents, offer.priceCents)
  const soldOut = offer.stock <= 0

  return (
    <li className="flex flex-wrap items-center gap-x-5 gap-y-3 bg-row px-5 py-[21px]">
      <div className="min-w-[220px] flex-1">
        <SellerInfo offer={offer} featuredCover={featuredCover} />
      </div>

      <div className="flex flex-col items-end gap-0.5">
        {discount > 0 && (
          <p className="text-[13px] font-extrabold">
            <s className="text-muted">{formatPrice(msrpCents)}</s> <span className="text-lime">-{discount}%</span>
          </p>
        )}
        <p className="flex items-center gap-1.5 text-[20px] leading-6 font-extrabold">
          {formatPrice(offer.priceCents)}
          <HintIcon hint="Final price. No service fee is added at checkout." />
        </p>
        {lowest && (
          <span className="rounded-full border border-white px-1.5 text-[11px] leading-4 font-extrabold">Lowest price</span>
        )}
        {cashbackPercent > 0 && (
          <p
            className={`flex items-center gap-1 text-[12px] font-extrabold ${featuredCover ? 'text-lime' : 'text-white/50'}`}
          >
            <RefreshCw size={13} aria-hidden="true" />
            {cashbackPercent}% Cashback
          </p>
        )}
      </div>

      <button
        type="button"
        onClick={() => onBuyNow(offer)}
        disabled={soldOut}
        aria-label={`Buy now from ${offer.seller.name} for ${formatPrice(offer.priceCents)}`}
        className="h-[35px] border border-white px-[11px] text-[15px] leading-none font-extrabold transition-colors hover:border-yellow hover:bg-black/30 focus-visible:bg-black/40 active:bg-black/40 disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50"
      >
        {soldOut ? 'Sold out' : 'Buy now'}
      </button>
    </li>
  )
}

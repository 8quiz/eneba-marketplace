import { BadgeCheck, ShieldCheck, Star } from 'lucide-react'
import { sellerScore, stockStatus } from '../../lib/offers'
import type { Offer } from '../../types/catalog'
import { HintIcon } from '../ui/HintIcon'
import { SellerAvatar } from '../ui/SellerAvatar'

const toneClass = { ok: 'text-muted', low: 'text-yellow', out: 'text-[#ff7a9a]' }

function StockNote({ stock }: { stock: number }) {
  const status = stockStatus(stock)
  return <span className={`ml-1.5 ${toneClass[status.tone]}`}>· {status.label}</span>
}

export function SellerInfo({ offer, featuredCover }: { offer: Offer; featuredCover?: string }) {
  if (featuredCover) {
    return (
      <div className="flex min-w-0 items-center gap-3">
        <img src={featuredCover} alt="" className="size-10 shrink-0 rounded-full object-cover" />
        <div className="min-w-0">
          <p className="text-[15px] font-semibold">Featured offer</p>
          <p className="mt-0.5 flex flex-wrap items-center gap-1 text-[13px] text-muted">
            <ShieldCheck size={16} strokeWidth={1.5} className="text-teal" aria-hidden="true" />
            Verified by Eneba
            <HintIcon hint={`Sold by ${offer.seller.name}, a seller checked by Eneba.`} />
            <StockNote stock={offer.stock} />
          </p>
        </div>
      </div>
    )
  }

  const { score, label } = sellerScore(offer.seller)
  return (
    <div className="flex min-w-0 items-center gap-3">
      <SellerAvatar name={offer.seller.name} />
      <div className="min-w-0">
        <p className="flex items-center gap-1.5 text-[15px] font-semibold">
          <span className="truncate">{offer.seller.name}</span>
          <BadgeCheck size={17} className="shrink-0 fill-teal text-row" aria-label="Verified seller" />
        </p>
        <p className="mt-0.5 flex flex-wrap items-center gap-1 text-[12px]">
          <Star size={15} className="fill-yellow text-yellow" aria-hidden="true" />
          <span className="font-extrabold">
            {score} {label}
          </span>
          rating
          <HintIcon kind="help" hint={`Based on ${offer.seller.reviewsCount.toLocaleString('en-IE')} reviews`} />
          <StockNote stock={offer.stock} />
        </p>
      </div>
    </div>
  )
}

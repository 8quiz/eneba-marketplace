import type { OfferGroups } from '../../lib/offers'
import type { Offer } from '../../types/catalog'
import { HintIcon } from '../ui/HintIcon'
import { OfferRow } from './OfferRow'

interface OfferListProps {
  groups: OfferGroups
  coverUrl: string
  msrpCents: number
  cashbackPercent: number
  onBuyNow: (offer: Offer) => void
}

const heading = 'mb-5 flex scroll-mt-[170px] items-center gap-1.5 text-[18px] font-extrabold'

export function OfferList({ groups, coverUrl, msrpCents, cashbackPercent, onBuyNow }: OfferListProps) {
  const { recommended, others, featured, lowestId } = groups
  if (recommended.length + others.length === 0) return null

  const row = (offer: Offer) => (
    <OfferRow
      key={offer.id}
      offer={offer}
      msrpCents={msrpCents}
      cashbackPercent={cashbackPercent}
      featuredCover={offer === featured ? coverUrl : undefined}
      lowest={offer.id === lowestId}
      onBuyNow={onBuyNow}
    />
  )

  return (
    <section className="mt-10" aria-labelledby="offers-title">
      {recommended.length > 0 && (
        <>
          <h2 id="offers-title" className={heading}>
            Recommended offers <HintIcon hint="The best mix of price and seller rating." />
          </h2>
          <ul className="flex flex-col gap-2">{recommended.map(row)}</ul>
        </>
      )}
      {others.length > 0 && (
        <>
          <h2 id={recommended.length ? 'other-offers-title' : 'offers-title'} className={`${heading} mt-10`}>
            <span>
              <span className="text-teal">{others.length}</span> other offer{others.length === 1 ? '' : 's'}
            </span>
            <HintIcon hint="Every other seller of this product, cheapest first." />
          </h2>
          <ul className="flex flex-col gap-2">{others.map(row)}</ul>
        </>
      )}
    </section>
  )
}

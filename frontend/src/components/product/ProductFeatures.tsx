import { CircleCheck, Gift, HandCoins, KeyRound, MonitorPlay } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import type { ReactNode } from 'react'
import { optionLabel } from '../../lib/format'
import { activationRegion, redeemTarget } from '../../lib/productCopy'
import type { ProductDetail } from '../../types/catalog'

interface Feature {
  icon: LucideIcon
  iconClass?: string
  title: string
  body: ReactNode
}

const link = 'text-yellow hover:underline'

export function ProductFeatures({ product, cashbackPercent }: { product: ProductDetail; cashbackPercent: number }) {
  const target = redeemTarget(product)
  const features: Feature[] = [
    {
      icon: CircleCheck,
      iconClass: 'text-teal',
      title: optionLabel(product.region),
      body: (
        <>
          <p>
            Can be activated in <span className="text-white">{activationRegion(product.region)}</span>
          </p>
          <p>
            <span className="text-white">Check</span>{' '}
            <a href="#product-details" className={link}>
              region restrictions
            </a>
          </p>
        </>
      ),
    },
    {
      icon: product.kind === 'game' ? MonitorPlay : Gift,
      title: product.platform === 'Other' ? 'Gift card' : target,
      body: (
        <>
          <p>
            Activate/redeem on <span className="text-yellow">{target}</span>
          </p>
          <p>
            <span className="text-white">Check</span>{' '}
            <a href="#activation-notice" className={link}>
              activation guide
            </a>
          </p>
        </>
      ),
    },
    {
      icon: KeyRound,
      title: 'Digital key',
      body: (
        <>
          <p>This is a digital edition of the product (CD-KEY)</p>
          <p className="text-teal">Instant delivery</p>
        </>
      ),
    },
    {
      icon: HandCoins,
      title: `${cashbackPercent}% Cashback`,
      body: <p>Earn cashback on every purchase and follow it on your account page.</p>,
    },
  ]

  return (
    <ul className="grid gap-x-[30px] gap-y-6 sm:grid-cols-2">
      {features.map(({ icon: Icon, iconClass = 'text-white', title, body }) => (
        <li key={title} className="flex gap-3.5">
          <Icon size={36} strokeWidth={1.25} className={`shrink-0 ${iconClass}`} aria-hidden="true" />
          <div className="min-w-0 text-[13px] leading-[17px] text-muted">
            <p className="text-[16px] leading-5 font-extrabold text-white">{title}</p>
            {body}
          </div>
        </li>
      ))}
    </ul>
  )
}

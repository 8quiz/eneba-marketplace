import { CircleDollarSign, KeyRound, ShoppingBasket, Wallet, type LucideIcon } from 'lucide-react'
import type { AccountStats } from '../../lib/accountStats'
import { formatPrice } from '../../lib/format'

interface Tile {
  label: string
  value: string
  icon: LucideIcon
  accent?: string
}

function tilesFor(stats: AccountStats): Tile[] {
  return [
    { label: 'Orders', value: String(stats.orderCount), icon: ShoppingBasket },
    { label: 'Keys collected', value: String(stats.keyCount), icon: KeyRound },
    { label: 'Total spent', value: formatPrice(stats.spentCents), icon: Wallet },
    { label: 'Cashback earned', value: formatPrice(stats.cashbackCents), icon: CircleDollarSign, accent: 'text-[#3ddcb3]' },
  ]
}

export function StatTiles({ stats }: { stats: AccountStats }) {
  return (
    <ul className="grid grid-cols-2 gap-2.5 xl:grid-cols-4">
      {tilesFor(stats).map(({ label, value, icon: Icon, accent = '' }) => (
        <li key={label} className="flex items-center gap-4 bg-brand-light p-5">
          <span className="flex size-11 shrink-0 items-center justify-center bg-brand-dark text-yellow">
            <Icon size={22} strokeWidth={1.75} aria-hidden="true" />
          </span>
          <span>
            <span className="block text-[13px] text-soft">{label}</span>
            <span className={`block text-[22px] leading-tight font-extrabold ${accent}`}>{value}</span>
          </span>
        </li>
      ))}
    </ul>
  )
}

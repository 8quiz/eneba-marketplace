import { formatPrice } from '../../lib/format'
import { HintIcon } from '../ui/HintIcon'

interface SummaryRowsProps {
  label: string
  subtotalCents: number
  feeCents: number | null
  cashbackCents: number
}

export function SummaryRows({ label, subtotalCents, feeCents, cashbackCents }: SummaryRowsProps) {
  return (
    <dl className="flex flex-col gap-[5px] text-[13px]">
      <div className="flex items-center justify-between">
        <dt>{label}</dt>
        <dd className="font-extrabold">{formatPrice(subtotalCents)}</dd>
      </div>
      <div className="flex items-center justify-between">
        <dt className="flex items-center gap-1.5">
          Service fee <HintIcon kind="help" hint="This demo charges no service fee for any payment method." size={16} />
        </dt>
        <dd className="flex items-center gap-1 font-extrabold">
          {feeCents === null ? (
            <>
              -- <HintIcon kind="help" hint="Shown after you choose a payment method." size={16} />
            </>
          ) : (
            formatPrice(feeCents)
          )}
        </dd>
      </div>
      {cashbackCents > 0 && (
        <div className="flex items-center justify-between text-lime">
          <dt>Cashback you earn</dt>
          <dd className="font-extrabold">+{formatPrice(cashbackCents)}</dd>
        </div>
      )}
    </dl>
  )
}

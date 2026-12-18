import { useAuth } from '../../context/authContext'
import { formatPrice } from '../../lib/format'
import type { CartSummary } from '../../types/order'
import { SummaryRows } from './SummaryRows'

interface CartSummaryCardProps {
  summary: CartSummary | null
  itemCount: number
  totalCents: number
  onProceed: () => void
}

export function CartSummaryCard({ summary, itemCount, totalCents, onProceed }: CartSummaryCardProps) {
  const count = summary?.itemCount ?? itemCount
  const total = summary?.totalCents ?? totalCents
  const blocked = summary ? !summary.valid : false
  const { user } = useAuth()

  return (
    <section aria-labelledby="summary-title" className="bg-brand-dark">
      <div className="px-[30px] pt-[22px] pb-5">
        <h2 id="summary-title" className="mb-[15px] text-[18px] font-extrabold">
          Summary
        </h2>
        <button
          type="button"
          onClick={onProceed}
          disabled={blocked}
          className="mb-[15px] h-[35px] w-full bg-yellow text-[15px] leading-none font-extrabold text-black transition-colors hover:bg-yellow-hover focus-visible:bg-yellow-hover active:bg-yellow-active disabled:cursor-not-allowed disabled:opacity-50"
        >
          Proceed to checkout
        </button>
        <SummaryRows
          label={`${count} product${count === 1 ? '' : 's'}`}
          subtotalCents={total}
          feeCents={null}
          cashbackCents={summary?.cashbackCents ?? 0}
        />
      </div>
      <div className="flex items-center justify-between border-t border-brand px-[30px] py-5">
        <span className="text-[18px] font-extrabold">Total:</span>
        <span className="text-[30px] leading-9 font-extrabold">{formatPrice(total)}</span>
      </div>
      <p className="px-[30px] pb-[30px] text-[13px] text-muted">
        {blocked
          ? 'Some items changed since you added them. Fix them to continue.'
          : user
            ? 'Your keys appear on screen right after payment.'
            : 'You will sign in or create an account before paying.'}
      </p>
    </section>
  )
}

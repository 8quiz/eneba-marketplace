import { LoaderCircle } from 'lucide-react'
import { formatPrice } from '../../lib/format'
import type { CartItem } from '../../types/cart'
import type { CartSummary } from '../../types/order'
import { FormError } from '../auth/FormError'
import { SummaryLine } from './SummaryLine'
import { SummaryRows } from './SummaryRows'

interface PaymentSummaryProps {
  items: CartItem[]
  summary: CartSummary | null
  methodChosen: boolean
  busy: boolean
  pending: boolean
  error: string | null
  onPay: () => void
}

export function PaymentSummary({ items, summary, methodChosen, busy, pending, error, onPay }: PaymentSummaryProps) {
  const totalCents = summary?.totalCents ?? items.reduce((sum, i) => sum + i.unitPriceCents * i.quantity, 0)
  const sellers = [...new Set(items.map((item) => item.sellerName))].join(', ')
  const canPay = methodChosen && Boolean(summary?.valid) && !busy && !pending

  return (
    <section aria-labelledby="payment-summary-title" className="bg-brand-dark">
      <h2 id="payment-summary-title" className="sr-only">
        Order summary
      </h2>
      <ul className="flex flex-col gap-5 border-b border-white/10 px-[30px] pt-[30px] pb-2.5">
        {items.map((item) => (
          <SummaryLine key={item.offerId} item={item} priced={summary?.lines.find((l) => l.offerId === item.offerId)} />
        ))}
      </ul>

      <div className="px-[30px] pt-5 pb-[30px]">
        <SummaryRows
          label="Sub-total"
          subtotalCents={totalCents}
          feeCents={methodChosen ? 0 : null}
          cashbackCents={summary?.cashbackCents ?? 0}
        />
        <p className="mt-[30px] flex items-center justify-between">
          <span className="text-[18px] font-extrabold">Total:</span>
          <span className="text-[24px] font-extrabold">{formatPrice(totalCents)}</span>
        </p>
        <p className="mt-5 text-[13px] font-extrabold">Payment collected on behalf of {sellers}</p>

        <div className="mt-[15px] flex flex-col gap-[15px]">
          <FormError message={error} />
          <button
            type="button"
            onClick={onPay}
            disabled={!canPay}
            className="flex h-[35px] items-center justify-center gap-2 bg-yellow text-[15px] leading-none font-extrabold text-black transition-colors hover:bg-yellow-hover focus-visible:bg-yellow-hover active:bg-yellow-active disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:bg-yellow"
          >
            {pending && <LoaderCircle size={17} className="animate-spin" aria-hidden="true" />}
            {pending ? 'Processing payment…' : 'Continue'}
          </button>
        </div>
        <p className="mt-5 text-[12px] leading-[17px] text-soft">
          {methodChosen
            ? 'By clicking "Continue" you confirm a simulated payment: no real money is charged and no card details are collected.'
            : 'Choose a payment method to continue.'}
        </p>
      </div>
    </section>
  )
}

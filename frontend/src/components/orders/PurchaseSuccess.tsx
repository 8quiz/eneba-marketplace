import { CircleCheck } from 'lucide-react'
import { formatPrice } from '../../lib/format'

export function PurchaseSuccess({ totalCents, keyCount }: { totalCents: number; keyCount: number }) {
  const it = keyCount === 1 ? 'it' : 'them'

  return (
    <div role="status" className="mb-5 flex items-center gap-5 bg-brand-dark px-[30px] py-6">
      <CircleCheck size={48} strokeWidth={1.5} className="shrink-0 text-teal" aria-hidden="true" />
      <div>
        <h1 className="text-[24px] leading-tight font-extrabold">Thank you for your purchase!</h1>
        <p className="mt-1 text-[14px] text-soft">
          Your payment of {formatPrice(totalCents)} went through. Your {keyCount === 1 ? 'key is' : `${keyCount} keys are`}{' '}
          ready below: copy and redeem {it} on the platform. You can find {it} in My Orders at any time.
        </p>
      </div>
    </div>
  )
}

import { CircleAlert } from 'lucide-react'
import type { PricedLine } from '../../types/order'

export function LineProblem({ priced }: { priced: PricedLine | undefined }) {
  if (!priced?.problem) return null
  return (
    <p role="alert" className="mt-1 flex items-center gap-1.5 text-[13px] font-extrabold text-[#ff7a9a]">
      <CircleAlert size={15} className="shrink-0" aria-hidden="true" />
      {priced.problem === 'unavailable'
        ? 'This offer is no longer available. Please remove it.'
        : `Only ${priced.available} left in stock. Lower the quantity to continue.`}
    </p>
  )
}

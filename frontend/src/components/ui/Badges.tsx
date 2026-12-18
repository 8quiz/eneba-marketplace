import { RefreshCw } from 'lucide-react'

export function CashbackBadge({ className = '' }: { className?: string }) {
  return (
    <span
      className={`inline-flex items-center gap-[5px] bg-mint px-[5px] py-[7px] text-[12px] leading-4 font-extrabold text-surface uppercase ${className}`}
    >
      <RefreshCw size={16} strokeWidth={2.5} />
      Cashback
    </span>
  )
}

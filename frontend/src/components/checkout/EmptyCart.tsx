import { Info } from 'lucide-react'
import { Link } from 'react-router'

export function EmptyCart({ compact = false, onNavigate }: { compact?: boolean; onNavigate?: () => void }) {
  return (
    <div className={`flex flex-col items-center gap-2 text-center ${compact ? 'px-5 py-8' : 'container-eneba py-24'}`}>
      <span className="mb-2 flex size-10 items-center justify-center rounded-full bg-muted text-brand-light">
        <Info size={26} strokeWidth={2.5} aria-hidden="true" />
      </span>
      <p className="text-[18px] font-extrabold">Your shopping cart is empty</p>
      <p className="text-[13px] text-[#aca1c9]">It seems you haven’t chosen your products yet</p>
      {!compact && (
        <Link
          to="/store"
          onClick={onNavigate}
          className="mt-5 bg-yellow px-6 py-2.5 text-[15px] leading-none font-extrabold text-black transition-colors hover:bg-yellow-hover focus-visible:bg-yellow-hover active:bg-yellow-active"
        >
          Explore the store
        </Link>
      )}
    </div>
  )
}

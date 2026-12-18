import { HintIcon } from '../ui/HintIcon'

export function DigitalProductNote({ className = '' }: { className?: string }) {
  return (
    <p className={`flex items-center gap-1.5 text-[13px] text-white/60 ${className}`}>
      Digital product
      <HintIcon kind="help" hint="You get a key to redeem on the platform. Nothing is shipped." />
    </p>
  )
}

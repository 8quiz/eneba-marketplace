import { CircleHelp, Info } from 'lucide-react'

interface HintIconProps {
  hint: string
  kind?: 'info' | 'help'
  size?: number
  className?: string
}

export function HintIcon({ hint, kind = 'info', size = 15, className = '' }: HintIconProps) {
  const Icon = kind === 'info' ? Info : CircleHelp
  return (
    <span title={hint} className={`inline-flex shrink-0 cursor-help align-middle ${className}`}>
      <Icon size={size} strokeWidth={1.75} aria-hidden="true" />
      <span className="sr-only">{hint}</span>
    </span>
  )
}

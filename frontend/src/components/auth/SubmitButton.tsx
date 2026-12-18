import { LoaderCircle } from 'lucide-react'
import type { ReactNode } from 'react'

interface SubmitButtonProps {
  pending: boolean
  children: ReactNode
  className?: string
}

export function SubmitButton({ pending, children, className = '' }: SubmitButtonProps) {
  return (
    <button
      type="submit"
      disabled={pending}
      aria-busy={pending}
      className={`flex h-[35px] w-full items-center justify-center gap-2 bg-yellow text-[15px] leading-none font-extrabold text-black transition-colors hover:bg-yellow-hover focus-visible:bg-yellow-hover active:bg-yellow-active disabled:opacity-70 ${className}`}
    >
      {pending && <LoaderCircle size={16} className="animate-spin" aria-hidden="true" />}
      {children}
    </button>
  )
}

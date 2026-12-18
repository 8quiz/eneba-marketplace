import { Check } from 'lucide-react'
import { Link } from 'react-router'

const STEPS = ['Cart', 'Payment', 'Get your product']

type StepState = 'done' | 'current' | 'next' | 'later'

const badgeClass: Record<StepState, string> = {
  done: 'border-2 border-teal text-teal',
  current: 'bg-teal text-white',
  next: 'bg-white/40 text-brand-dark',
  later: 'bg-white/20 text-brand-dark',
}

const labelClass: Record<StepState, string> = {
  done: 'text-white',
  current: 'text-teal',
  next: 'text-white/45',
  later: 'text-white/20',
}

function stateOf(step: number, current: number): StepState {
  if (step < current) return 'done'
  if (step === current) return 'current'
  return step === current + 1 ? 'next' : 'later'
}

export function CheckoutStepper({ current }: { current: number }) {
  return (
    <ol aria-label="Checkout progress" className="flex min-w-0 flex-1 items-center text-[13px] font-semibold">
      {STEPS.map((label, index) => {
        const step = index + 1
        const state = stateOf(step, current)
        const content = (
          <>
            <span className={`flex size-[22px] shrink-0 items-center justify-center rounded-full text-[12px] font-extrabold ${badgeClass[state]}`}>
              {state === 'done' ? <Check size={13} strokeWidth={3} aria-hidden="true" /> : step}
            </span>
            <span className={`hidden whitespace-nowrap sm:inline ${labelClass[state]}`}>{label}</span>
          </>
        )
        return (
          <li
            key={label}
            aria-current={state === 'current' ? 'step' : undefined}
            className={`flex items-center ${step < STEPS.length ? 'flex-1' : ''}`}
          >
            {state === 'done' && step === 1 && current === 2 ? (
              <Link to="/cart" className="flex items-center gap-[11px] hover:text-yellow">
                {content}
              </Link>
            ) : (
              <span className="flex items-center gap-[11px]">{content}</span>
            )}
            {step < STEPS.length && <span aria-hidden="true" className="mx-[11px] h-px flex-1 bg-white/40" />}
          </li>
        )
      })}
    </ol>
  )
}

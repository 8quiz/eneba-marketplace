import { ChevronDown } from 'lucide-react'
import { paymentOptions } from '../../config/paymentMethods'
import type { PaymentMethod } from '../../types/order'

interface PaymentMethodListProps {
  method: PaymentMethod | null
  onMethod: (method: PaymentMethod) => void
  simulateDecline: boolean
  onSimulateDecline: (decline: boolean) => void
}

export function PaymentMethodList({ method, onMethod, simulateDecline, onSimulateDecline }: PaymentMethodListProps) {
  return (
    <fieldset className="min-w-0">
      <legend className="sr-only">Payment method</legend>
      <div className="flex flex-col gap-2.5">
        {paymentOptions.map((option) => {
          const checked = method === option.value
          return (
            <label
              key={option.value}
              className={`flex min-h-20 items-center gap-5 bg-brand-dark py-3 pr-4 pl-5 transition-colors has-focus-visible:outline-2 has-focus-visible:outline-yellow ${
                option.unavailable ? 'cursor-not-allowed' : 'cursor-pointer hover:bg-[#3d1594]'
              }`}
            >
              <span
                className={`flex h-[50px] w-[110px] shrink-0 items-center justify-center rounded-[2px] bg-white p-2 ${option.unavailable ? 'opacity-50' : ''}`}
              >
                <img src={option.logo} alt="" className="size-full object-contain" />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-[15px] font-extrabold">{option.title}</span>
                {option.detail && <span className="block text-[13px] leading-4 text-soft">{option.detail}</span>}
              </span>
              <input
                type="radio"
                name="payment-method"
                value={option.value}
                checked={checked}
                disabled={option.unavailable}
                onChange={() => onMethod(option.value)}
                className="sr-only"
              />
              {option.unavailable ? (
                <ChevronDown size={20} className="mr-0.5 text-white/90" aria-hidden="true" />
              ) : (
                <span
                  aria-hidden="true"
                  className={`flex size-5 shrink-0 items-center justify-center rounded-full border-2 ${checked ? 'border-yellow' : 'border-soft'}`}
                >
                  {checked && <span className="size-2.5 rounded-full bg-yellow" />}
                </span>
              )}
            </label>
          )
        })}
      </div>

      <label className="mt-5 flex cursor-pointer items-start gap-3 border border-dashed border-white/30 px-5 py-4 text-[13px]">
        <input
          type="checkbox"
          checked={simulateDecline}
          onChange={(e) => onSimulateDecline(e.target.checked)}
          className="mt-0.5 size-4 shrink-0 accent-sale"
        />
        <span>
          <span className="font-extrabold">Test mode: simulate a declined payment</span>
          <span className="block text-muted">
            The payment provider refuses the charge, so no order is created and no keys are used.
          </span>
        </span>
      </label>
    </fieldset>
  )
}

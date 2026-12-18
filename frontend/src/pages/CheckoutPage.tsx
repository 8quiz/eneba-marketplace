import { useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router'
import { checkout } from '../api/orders'
import { EmptyCart } from '../components/checkout/EmptyCart'
import { PaymentMethodList } from '../components/checkout/PaymentMethodList'
import { PaymentSummary } from '../components/checkout/PaymentSummary'
import { selectableMethod } from '../config/paymentMethods'
import { useCart } from '../context/cartContext'
import { useCartPricing } from '../hooks/useCartPricing'
import { useSubmit } from '../hooks/useSubmit'
import type { PaymentMethod } from '../types/order'

export function CheckoutPage() {
  const { items, clear } = useCart()
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()
  const [method, setMethod] = useState<PaymentMethod | null>(() => selectableMethod(searchParams.get('method')))
  const [simulateDecline, setSimulateDecline] = useState(false)
  const { pending, error, run } = useSubmit()
  const pricing = useCartPricing(items)

  if (items.length === 0) return <EmptyCart />

  const pay = () =>
    run(async () => {
      if (!method) return
      try {
        const order = await checkout(items, { method, simulate: simulateDecline ? 'decline' : undefined })
        navigate(`/checkout/success/${order.id}`, { replace: true })
        clear()
      } catch (err) {
        pricing.reload()
        throw err
      }
    })

  return (
    <div className="container-checkout">
      <h1 className="sr-only">Payment</h1>
      <div className="grid items-start justify-center gap-[30px] lg:grid-cols-[525px_445px]">
        <PaymentMethodList
          method={method}
          onMethod={setMethod}
          simulateDecline={simulateDecline}
          onSimulateDecline={setSimulateDecline}
        />
        <div className="lg:sticky lg:top-5">
          <PaymentSummary
            items={items}
            summary={pricing.data}
            methodChosen={method !== null}
            busy={pricing.loading}
            pending={pending}
            error={error ?? (pricing.error ? 'Could not check prices. Please try again.' : null)}
            onPay={pay}
          />
        </div>
      </div>
    </div>
  )
}

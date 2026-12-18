import type { PaymentMethod } from '../types/order'

export interface PaymentOption {
  value: PaymentMethod
  title: string
  short: string
  detail?: string
  logo: string
  unavailable?: boolean
}

const logo = (file: string) => `/eneba/payments/${file}`

export const paymentOptions: PaymentOption[] = [
  {
    value: 'card',
    title: 'Credit or debit card',
    short: 'Card',
    detail: 'Pay via Visa, Mastercard, or Maestro debit or credit card',
    logo: logo('payrails_card.svg'),
  },
  { value: 'paypal', title: 'PayPal', short: 'PayPal', logo: logo('braintree_paypal.svg') },
  { value: 'apple_pay', title: 'Apple Pay', short: 'Apple Pay', detail: 'Pay with Apple Pay', logo: logo('payrails_apple_pay.svg') },
  {
    value: 'google_pay',
    title: 'Google Pay',
    short: 'Google Pay',
    detail: 'Pay with Google Pay',
    logo: logo('payrails_google_pay.svg'),
  },
  {
    value: 'wallet',
    title: 'Eneba Wallet',
    short: 'Eneba Wallet',
    detail: 'Total available balance: €0.00',
    logo: logo('wallet.svg'),
    unavailable: true,
  },
  {
    value: 'crypto',
    title: 'Crypto currencies',
    short: 'Crypto',
    detail: 'Pay with BTC, ETH, USDT and more',
    logo: logo('nuvei_crypto.svg'),
  },
]

export function paymentLabel(method: string): string {
  return paymentOptions.find((option) => option.value === method)?.short ?? method
}

export function selectableMethod(value: string | null): PaymentMethod | null {
  const option = paymentOptions.find((o) => o.value === value)
  return option && !option.unavailable ? option.value : null
}

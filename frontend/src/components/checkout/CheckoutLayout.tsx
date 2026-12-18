import { Link, Outlet, useLocation } from 'react-router'
import { PaymentBadges } from '../layout/PaymentBadges'
import { GlobeIcon } from '../ui/EnebaIcons'
import { Logo } from '../ui/Logo'
import { CheckoutStepper } from './CheckoutStepper'

const YEAR = new Date().getFullYear()

function currentStep(pathname: string): number {
  if (pathname.startsWith('/checkout/success')) return 3
  return pathname.startsWith('/checkout') ? 2 : 1
}

export function CheckoutLayout() {
  const { pathname } = useLocation()

  return (
    <div className="flex min-h-screen flex-col">
      <header className="bg-brand-dark">
        <div className="container-eneba flex h-[94px] items-center gap-6 sm:gap-10">
          <Logo />
          <CheckoutStepper current={currentStep(pathname)} />
          <span className="ml-5 hidden items-center gap-[7px] text-[13px] font-semibold whitespace-nowrap lg:flex">
            <GlobeIcon />
            English EU
            <span className="h-3.5 border-l border-white" aria-hidden="true" />
            EUR
          </span>
        </div>
      </header>

      <main className="flex-1 pt-10 pb-[60px]">
        <Outlet />
      </main>

      <footer className="bg-surface">
        <PaymentBadges compact />
        <div className="container-eneba pt-[30px] pb-[25px] text-center">
          <p className="text-[16px] font-extrabold">Shopping on Eneba is risk-free & easy!</p>
          <p className="mt-3 text-[13px]">
            Questions about an order? Your keys are always saved in{' '}
            <Link to="/orders" className="text-yellow hover:underline">
              My Orders
            </Link>
            .
          </p>
          <p className="mt-[18px] border-t border-white/20 pt-[18px] text-[13px] text-soft">
            Copyright © {YEAR} Eneba-style marketplace built for the Eneba internship assignment. Demo only: payments
            are simulated. Not affiliated with Eneba.
          </p>
        </div>
      </footer>
    </div>
  )
}

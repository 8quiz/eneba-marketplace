import { X } from 'lucide-react'
import { useEffect, useRef } from 'react'
import { Link } from 'react-router'
import { useCart } from '../../context/cartContext'
import { formatPrice } from '../../lib/format'
import { EmptyCart } from '../checkout/EmptyCart'
import { HintIcon } from '../ui/HintIcon'
import { CartLine } from './CartLine'

const button = 'flex h-[35px] items-center justify-center text-[15px] leading-none font-extrabold transition-colors'

export function CartPopover() {
  const { items, totalCents, isOpen, closeCart } = useCart()
  const panelRef = useRef<HTMLElement>(null)

  useEffect(() => {
    if (!isOpen) return
    if (panelRef.current && panelRef.current.getBoundingClientRect().top < 0) window.scrollTo({ top: 0, behavior: 'smooth' })
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && closeCart()
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [isOpen, closeCart])

  return (
    <div inert={!isOpen} className={isOpen ? '' : 'pointer-events-none'}>
      <button
        type="button"
        aria-label="Close cart"
        tabIndex={-1}
        onClick={closeCart}
        className={`fixed inset-0 z-40 cursor-default bg-black/40 transition-opacity duration-250 ease-[ease] ${isOpen ? 'opacity-100' : 'opacity-0'}`}
      />
      <section
        ref={panelRef}
        role="dialog"
        aria-label="My shopping cart"
        className={`absolute top-[calc(100%+19px)] -right-8 z-50 flex max-h-[calc(100vh-120px)] w-[360px] max-w-[calc(100vw-20px)] flex-col bg-brand-light shadow-[0_7px_15px_0_rgba(0,0,0,0.2)] transition-opacity duration-100 ease-out ${
          isOpen ? 'opacity-100' : 'opacity-0'
        }`}
      >
        <span aria-hidden="true" className="absolute -top-2 right-[42px] size-4 rotate-45 bg-brand-light" />

        <header className="flex h-[54px] shrink-0 items-center justify-between border-b border-[#693bd1] px-5">
          <h2 className="text-[20px] font-extrabold">My shopping cart</h2>
          <button type="button" onClick={closeCart} aria-label="Close cart" className="-mr-2 p-2 hover:text-yellow">
            <X size={22} strokeWidth={2} />
          </button>
        </header>

        {items.length === 0 ? (
          <EmptyCart compact />
        ) : (
          <>
            <ul className="min-h-0 flex-1 overflow-y-auto">
              {items.map((item) => (
                <CartLine key={item.offerId} item={item} />
              ))}
            </ul>
            <footer className="shrink-0 border-t border-[#693bd1] p-5">
              <div className="flex items-center justify-between text-[13px]">
                <span>Service fee:</span>
                <span className="flex items-center gap-1 font-extrabold">
                  -- <HintIcon kind="help" hint="Shown after you choose a payment method." size={16} />
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-[18px] font-extrabold">Total</span>
                <span className="text-[30px] leading-9 font-extrabold">{formatPrice(totalCents)}</span>
              </div>
              <Link to="/cart" onClick={closeCart} className={`${button} mt-[15px] bg-yellow text-black hover:bg-yellow-hover focus-visible:bg-yellow-hover active:bg-yellow-active`}>
                View cart
              </Link>
              <Link
                to="/checkout"
                onClick={closeCart}
                className={`${button} mt-2.5 border border-white hover:border-yellow hover:bg-black/30 focus-visible:bg-black/40 active:bg-black/40`}
              >
                Checkout now
              </Link>
            </footer>
          </>
        )}
      </section>
    </div>
  )
}

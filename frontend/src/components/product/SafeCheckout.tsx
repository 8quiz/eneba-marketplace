import { paymentIcons } from '../../config/navigation'

export function SafeCheckout() {
  return (
    <div className="bg-brand-light p-5">
      <p className="text-[13px] font-extrabold">Safe Checkout Guaranteed</p>
      <p className="mt-2 text-[13px] text-muted">Trusted Payment Methods</p>
      <ul className="mt-2.5 flex flex-wrap gap-[5px]">
        {paymentIcons.map((icon) => (
          <li key={icon.name} className="flex h-7 w-[42px] items-center justify-center rounded-[2px] bg-white p-[3px]">
            <img src={icon.src} alt={icon.name} title={icon.name} loading="lazy" className="max-h-full max-w-full" />
          </li>
        ))}
      </ul>
      <p className="mt-5 border-t border-white/15 pt-4 text-[13px] text-muted">
        Payments on this demo are simulated: no real money is taken and no card details are asked for.
      </p>
    </div>
  )
}

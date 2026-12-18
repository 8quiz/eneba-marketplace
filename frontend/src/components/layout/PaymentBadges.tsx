import { paymentIcons } from '../../config/navigation'

export function PaymentBadges({ compact = false }: { compact?: boolean }) {
  if (compact) {
    return (
      <ul className="flex min-h-10 flex-wrap items-center justify-center gap-x-[34px] gap-y-2 bg-white px-5 py-2">
        {paymentIcons.map((icon) => (
          <li key={icon.name}>
            <img src={icon.src} alt={icon.name} title={icon.name} loading="lazy" className="h-[22px] w-auto" />
          </li>
        ))}
      </ul>
    )
  }

  return (
    <div className="min-h-[41px] bg-white">
      <ul className="mx-auto flex max-w-[1240px] flex-wrap items-center justify-around p-[5px]">
        {paymentIcons.map((icon) => (
          <li key={icon.name} className="flex flex-1 justify-center">
            <img
              src={icon.src}
              alt={icon.name}
              title={icon.name}
              loading="lazy"
              className="mx-auto my-[5px] max-h-[35px] w-3/5 max-w-[120px]"
            />
          </li>
        ))}
      </ul>
    </div>
  )
}

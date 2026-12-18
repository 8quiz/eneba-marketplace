import { CartIcon, GlobeIcon } from '../ui/EnebaIcons'
import { useCart } from '../../context/cartContext'
import { AccountMenu } from './AccountMenu'
import { CartPopover } from './CartPopover'

export function HeaderActions() {
  const { itemCount, openCart } = useCart()

  return (
    <div className="flex flex-1 items-center gap-2 self-stretch">
      <span className="group hidden cursor-default items-center gap-[7px] text-[14px] leading-none font-semibold whitespace-nowrap transition-colors hover:text-yellow lg:flex">
        <GlobeIcon />
        English EU
        <span className="h-3.5 border-l border-white" aria-hidden="true" />
        EUR
      </span>
      <span className="flex-1" aria-hidden="true" />

      <div className="relative self-stretch">
        <button
          type="button"
          onClick={openCart}
          aria-label={`Open cart, ${itemCount} item${itemCount === 1 ? '' : 's'}`}
          className="relative h-full p-2.5 transition-colors hover:text-yellow focus-visible:text-yellow"
        >
          <CartIcon size={24} />
          {itemCount > 0 && (
            <span className="absolute top-0 right-0 flex h-[19px] min-w-[19px] items-center justify-center rounded-full bg-sale px-1 text-[12px] font-extrabold text-white">
              {itemCount}
            </span>
          )}
        </button>
        <CartPopover />
      </div>

      <AccountMenu />
    </div>
  )
}

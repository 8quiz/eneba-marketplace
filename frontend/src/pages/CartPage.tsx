import { useNavigate } from 'react-router'
import { CartItemCard } from '../components/checkout/CartItemCard'
import { CartSummaryCard } from '../components/checkout/CartSummaryCard'
import { EmptyCart } from '../components/checkout/EmptyCart'
import { InspiredPicks } from '../components/checkout/InspiredPicks'
import { useCart } from '../context/cartContext'
import { useCartPricing } from '../hooks/useCartPricing'

export function CartPage() {
  const { items, itemCount, totalCents } = useCart()
  const navigate = useNavigate()
  const pricing = useCartPricing(items)

  if (items.length === 0) return <EmptyCart />

  return (
    <div className="container-checkout">
      <div className="grid items-start gap-5 lg:grid-cols-[minmax(0,1fr)_355px]">
        <section aria-labelledby="my-cart-title" className="bg-brand-dark p-5">
          <h1 id="my-cart-title" className="mb-[15px] text-[18px] font-extrabold">
            My cart
          </h1>
          <ul className="flex flex-col gap-2.5">
            {items.map((item) => (
              <CartItemCard
                key={item.offerId}
                item={item}
                priced={pricing.data?.lines.find((line) => line.offerId === item.offerId)}
              />
            ))}
          </ul>
        </section>
        <CartSummaryCard
          summary={pricing.data}
          itemCount={itemCount}
          totalCents={totalCents}
          onProceed={() => navigate('/checkout')}
        />
      </div>
      <InspiredPicks slug={items[0].productSlug} exclude={items.map((item) => item.productSlug)} />
    </div>
  )
}

import { Link } from 'react-router'
import { StatTiles } from '../components/account/StatTiles'
import { TaskList } from '../components/account/TaskList'
import { OrderCard } from '../components/orders/OrderCard'
import { ErrorBlock } from '../components/ui/ErrorBlock'
import { Skeleton } from '../components/ui/Skeleton'
import { useAuth } from '../context/authContext'
import { useAccountStats } from '../hooks/useAccountStats'

const RECENT_ORDERS = 2

const memberSince = (iso: string) =>
  new Intl.DateTimeFormat('en-IE', { month: 'long', year: 'numeric' }).format(new Date(iso))

export function AccountPage() {
  const { user } = useAuth()
  const { orders, stats, tasks, error, reload } = useAccountStats()

  return (
    <div className="flex flex-col gap-5">
      <header>
        <h1 className="text-[30px] leading-tight font-extrabold">My account</h1>
        {user && <p className="mt-1 text-[14px] text-muted">Member since {memberSince(user.createdAt)}</p>}
      </header>

      {error ? (
        <ErrorBlock message="Your account summary could not be loaded." onRetry={reload} />
      ) : !orders || !stats || !tasks ? (
        <div className="flex flex-col gap-2.5" aria-busy="true">
          <Skeleton className="h-[86px]" />
          <Skeleton className="h-[180px]" />
        </div>
      ) : (
        <>
          <StatTiles stats={stats} />
          <TaskList tasks={tasks} />
          <section>
            <div className="mb-4 flex items-baseline justify-between">
              <h2 className="text-[22px] font-extrabold">Recent orders</h2>
              {orders.length > 0 && (
                <Link to="/orders" className="text-[14px] font-extrabold text-yellow hover:underline">
                  View all orders
                </Link>
              )}
            </div>
            {orders.length === 0 ? (
              <p className="bg-brand-light p-5 text-[14px] text-soft">
                No orders yet. <Link to="/store" className="font-extrabold text-yellow hover:underline">Find your next game</Link>
              </p>
            ) : (
              <div className="flex flex-col gap-5">
                {orders.slice(0, RECENT_ORDERS).map((order) => (
                  <OrderCard key={order.id} order={order} linkToDetail />
                ))}
              </div>
            )}
          </section>
        </>
      )}
    </div>
  )
}

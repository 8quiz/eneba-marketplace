import type { Order } from '../types/order'

export interface AccountStats {
  orderCount: number
  keyCount: number
  spentCents: number
  cashbackCents: number
}

export interface ProfileTask {
  label: string
  done: boolean
}

const KEY_GOAL = 5
const CASHBACK_GOAL_CENTS = 500

export function summarizeOrders(orders: Order[]): AccountStats {
  return orders.reduce(
    (stats, order) => ({
      orderCount: stats.orderCount + 1,
      keyCount: stats.keyCount + order.items.reduce((sum, item) => sum + item.keys.length, 0),
      spentCents: stats.spentCents + order.totalCents,
      cashbackCents: stats.cashbackCents + order.cashbackCents,
    }),
    { orderCount: 0, keyCount: 0, spentCents: 0, cashbackCents: 0 },
  )
}

export function profileTasks(stats: AccountStats): ProfileTask[] {
  return [
    { label: 'Create your Eneba account', done: true },
    { label: 'Make your first purchase', done: stats.orderCount > 0 },
    { label: `Collect ${KEY_GOAL} activation keys`, done: stats.keyCount >= KEY_GOAL },
    { label: 'Earn €5.00 in cashback', done: stats.cashbackCents >= CASHBACK_GOAL_CENTS },
  ]
}

import {
  Apple,
  BadgePercent,
  Clapperboard,
  CreditCard,
  Flame,
  Gamepad,
  Gamepad2,
  Gift,
  Joystick,
  Music,
  Play,
  ShoppingBag,
  Tag,
  Trophy,
  Wallet,
  WalletCards,
  type LucideIcon,
} from 'lucide-react'

const icons: Record<string, LucideIcon> = {
  'gamepad-2': Gamepad2,
  'credit-card': CreditCard,
  gift: Gift,
  wallet: Wallet,
  flame: Flame,
  gamepad: Gamepad,
  joystick: Joystick,
  'badge-percent': BadgePercent,
  'wallet-cards': WalletCards,
  trophy: Trophy,
  'shopping-bag': ShoppingBag,
  apple: Apple,
  play: Play,
  music: Music,
  clapperboard: Clapperboard,
}

export function navIcon(name: string): LucideIcon {
  return icons[name] ?? Tag
}

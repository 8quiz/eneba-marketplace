export interface SiteLink {
  label: string
  to: string
}

export const headerLinks: SiteLink[] = [
  { label: 'Cheap Games', to: '/store?category=games&maxPrice=20&sort=price_asc' },
  { label: 'Gaming eCards', to: '/store?category=gaming-gift-cards' },
  { label: 'eGift Cards', to: '/store?category=egift-cards' },
  { label: 'Steam', to: '/store?platform=Steam' },
  { label: 'PlayStation', to: '/store?platform=PSN' },
  { label: 'Xbox', to: '/store?platform=Xbox' },
  { label: 'E-money', to: '/store?category=e-money' },
]

export const saleLink: SiteLink = { label: 'Sale', to: '/store?sort=price_asc' }

export const footerColumns: { title: string; links: SiteLink[] }[] = [
  {
    title: 'About Eneba',
    links: [
      { label: 'Store', to: '/store' },
      { label: 'Games', to: '/store?category=games' },
      { label: 'Gift cards', to: '/store?category=egift-cards' },
    ],
  },
  {
    title: 'Buy',
    links: [
      { label: 'Best sellers', to: '/store?sort=popular' },
      { label: 'Cheapest first', to: '/store?sort=price_asc' },
      { label: 'Gaming eCards', to: '/store?category=gaming-gift-cards' },
      { label: 'E-money', to: '/store?category=e-money' },
    ],
  },
  {
    title: 'Platforms',
    links: [
      { label: 'Steam', to: '/store?platform=Steam' },
      { label: 'PlayStation', to: '/store?platform=PSN' },
      { label: 'Xbox', to: '/store?platform=Xbox' },
      { label: 'GOG', to: '/store?platform=GOG' },
    ],
  },
  {
    title: 'Account',
    links: [
      { label: 'Log in', to: '/login' },
      { label: 'Register', to: '/register' },
      { label: 'My orders', to: '/orders' },
    ],
  },
]

export const paymentIcons: { name: string; src: string }[] = [
  { name: 'Eneba Wallet', src: '/eneba/payments/wallet.svg' },
  { name: 'PayPal', src: '/eneba/payments/braintree_paypal.svg' },
  { name: 'Card', src: '/eneba/payments/payrails_card.svg' },
  { name: 'Apple Pay', src: '/eneba/payments/payrails_apple_pay.svg' },
  { name: 'Google Pay', src: '/eneba/payments/payrails_google_pay.svg' },
  { name: 'Crypto', src: '/eneba/payments/nuvei_crypto.svg' },
]

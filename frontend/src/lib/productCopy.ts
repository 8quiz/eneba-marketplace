import type { ProductDetail } from '../types/catalog'

const LAUNCHERS: Record<string, string> = {
  Steam: 'Steam client',
  'EA App': 'EA app',
  GOG: 'GOG Galaxy client',
  Rockstar: 'Rockstar Games Launcher',
  Xbox: 'Microsoft Store on your Xbox or PC',
  PSN: 'PlayStation Store',
}

const CONSOLES: Record<string, string> = {
  Xbox: 'Xbox Series X|S, Xbox One',
  PSN: 'PlayStation 5, PlayStation 4',
}

const STORE_NAMES: Record<string, string> = {
  Rockstar: 'Rockstar Games Launcher',
  PSN: 'PlayStation Network',
}

export function redeemTarget(product: ProductDetail): string {
  if (product.platform === 'Other') return "the brand's website"
  return STORE_NAMES[product.platform] ?? product.platform
}

export function worksOn(product: ProductDetail): string | null {
  if (product.kind !== 'game') return null
  return CONSOLES[product.platform] ?? 'Windows'
}

export function activationNotice(product: ProductDetail): string {
  if (product.kind === 'game') return `Activate the code using the ${LAUNCHERS[product.platform] ?? product.platform}.`
  return `Redeem the code on ${redeemTarget(product)}. Keep it private: anyone who has the code can use it.`
}

export function activationRegion(region: string): string {
  return region.toUpperCase() === 'GLOBAL' ? 'all countries' : region
}

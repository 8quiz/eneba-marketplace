import type { ProductSummary } from '../types/api'

export interface PlatformBadge {
  label: string
  icon: string | null
}

const gameLabels: Record<string, string> = {
  Xbox: 'Xbox Live',
  Rockstar: 'Rockstar Games Launcher',
}

const cardLabels: Record<string, string> = {
  Steam: 'Steam Gift Card',
  Xbox: 'Xbox Live',
  'Razer Gold': 'Razer',
}

const icons: Record<string, string> = {
  Steam: 'steam',
  'Steam Gift Card': 'steam',
  'Xbox Live': 'xbox',
  'Rockstar Games Launcher': 'rockstar',
  Razer: 'razer',
  Zalando: 'zalando',
}

function brandName(name: string): string {
  return name.replace(/\s+(Gift Card|Premium|Gold|Nitro|\d).*$/, '')
}

function badgeLabel({ platform, kind, name }: Pick<ProductSummary, 'platform' | 'kind' | 'name'>): string {
  if (kind === 'game') return gameLabels[platform] ?? platform
  if (platform === 'Other') return brandName(name)
  return cardLabels[platform] ?? platform
}

export function platformBadge(product: Pick<ProductSummary, 'platform' | 'kind' | 'name'>): PlatformBadge {
  const label = badgeLabel(product)
  const icon = icons[label]
  return { label, icon: icon ? `/eneba/platforms/${icon}.png` : null }
}

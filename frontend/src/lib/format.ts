const euro = new Intl.NumberFormat('en-IE', { style: 'currency', currency: 'EUR' })

export function formatPrice(cents: number): string {
  return euro.format(cents / 100)
}

export function optionLabel(label: string): string {
  if (label.length <= 3 || label !== label.toUpperCase()) return label
  return label.toLowerCase().replace(/\b\p{L}/gu, (c) => c.toUpperCase())
}

const openRegions = new Set(['GLOBAL', 'EUROPE'])

export function isRegionLocked(region: string): boolean {
  return !openRegions.has(region.toUpperCase())
}

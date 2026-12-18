const PRODUCT_BLOCKS = new Set(['best-sellers', 'trending-deals', 'gift-cards'])

export function isProductBlock(type: string): boolean {
  return PRODUCT_BLOCKS.has(type)
}

const WINDOW = 5

export function pageWindow(page: number, totalPages: number): (number | '…')[] {
  if (totalPages <= WINDOW + 2) return Array.from({ length: totalPages }, (_, i) => i + 1)

  const start = Math.max(1, Math.min(page - 2, totalPages - WINDOW + 1))
  const end = start + WINDOW - 1
  const middle = Array.from({ length: WINDOW }, (_, i) => start + i)
  const head: (number | '…')[] = start > 1 ? (start > 2 ? [1, '…'] : [1]) : []
  const tail: (number | '…')[] = end < totalPages ? (end < totalPages - 1 ? ['…', totalPages] : [totalPages]) : []
  return [...head, ...middle, ...tail]
}

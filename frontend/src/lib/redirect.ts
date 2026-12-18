export function safeNext(next: string | null, fallback = '/'): string {
  if (!next || !next.startsWith('/') || next.startsWith('//') || next.startsWith('/\\')) return fallback
  return next
}

export function loginUrl(pathname: string, search = ''): string {
  return `/login?next=${encodeURIComponent(pathname + search)}`
}

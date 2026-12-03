// Pathname normalisation shared by the router and the request handlers.
// It lives on its own so the client entry can match a URL without pulling in
// lib/seo, which carries the route metadata and every guide's copy.
export function normalizePath(pathname: string): string {
  const trimmed = pathname.replace(/\/+$/, '').replace(/\.html$/, '')
  return trimmed === '' ? '/' : trimmed
}

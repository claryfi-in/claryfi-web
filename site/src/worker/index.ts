import { Hono } from 'hono'
import { bodyLimit } from 'hono/body-limit'

import { metaFor } from '../lib/seo'

// The Worker in front of the static site. It serves the built assets, but for
// HTML it writes the route's title, description, canonical, robots and JSON-LD
// into the shell first, so every URL ships correct SEO tags in the source.
type Env = {
  ASSETS: Fetcher
}

const app = new Hono<{ Bindings: Env }>()

app.use('/api/*', bodyLimit({ maxSize: 16 * 1024, onError: (c) => c.json({ error: 'Request is too large.' }, 413) }))

app.get('/api/health', (c) => c.json({ ok: true }))

app.all('/api/*', (c) => c.json({ error: 'Not found.' }, 404))

function escapeHtml(value: string): string {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
}

app.get('*', async (c) => {
  const asset = await c.env.ASSETS.fetch(c.req.raw)
  const contentType = asset.headers.get('content-type') ?? ''
  if (!contentType.includes('text/html')) return asset

  const meta = metaFor(new URL(c.req.url).pathname)
  const jsonLd = meta.jsonLd
    .map(
      (entry) =>
        `<script type="application/ld+json">${JSON.stringify(entry).replaceAll('<', '\\u003c')}</script>`,
    )
    .join('\n    ')

  const robots = meta.noindex
    ? 'noindex, follow'
    : 'index, follow, max-image-preview:large, max-snippet:-1'

  const html = (await asset.text())
    .replaceAll('__TITLE__', escapeHtml(meta.title))
    .replaceAll('__DESCRIPTION__', escapeHtml(meta.description))
    .replaceAll('__CANONICAL__', escapeHtml(meta.canonical))
    .replaceAll(
      '<meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1" />',
      `<meta name="robots" content="${robots}" />`,
    )
    .replace('<!--__JSONLD__-->', jsonLd)

  const headers = new Headers(asset.headers)
  headers.delete('content-length')
  headers.delete('etag')
  headers.delete('last-modified')
  headers.set('content-type', 'text/html; charset=utf-8')

  return new Response(html, { status: asset.status, headers })
})

export default app

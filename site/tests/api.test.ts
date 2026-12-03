import { expect, test } from 'bun:test'
import app from '../src/worker/index'

const shell =
  '<html><head><title>__TITLE__</title><meta name="description" content="__DESCRIPTION__" />' +
  '<meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1" />' +
  '<link rel="canonical" href="__CANONICAL__" /><!--__JSONLD__--></head><body></body></html>'

const env = {
  ASSETS: {
    fetch: async () => new Response(shell, { headers: { 'content-type': 'text/html; charset=utf-8' } }),
  },
} as unknown as { ASSETS: Fetcher }

test('unknown API routes return JSON and oversized bodies are rejected', async () => {
  const oversized = await app.request(
    'https://example.test/api/health',
    { method: 'POST', body: 'x'.repeat(20_000) },
    env,
  )
  expect(oversized.status).toBe(413)

  const missing = await app.request('https://example.test/api/missing', undefined, env)
  expect(missing.status).toBe(404)
  expect((await missing.json()).error).toBeString()

  const health = await app.request('https://example.test/api/health', undefined, env)
  expect(health.status).toBe(200)
})

test('every route ships its own title, canonical and structured data', async () => {
  const response = await app.request('https://example.test/career-guidance-thrissur', undefined, env)
  const body = await response.text()

  expect(body).toContain('<title>Career Guidance in Thrissur')
  expect(body).toContain('href="https://claryfi.in/career-guidance-thrissur"')
  expect(body).toContain('application/ld+json')
  expect(body).toContain('FAQPage')
  expect(body).not.toContain('__TITLE__')
  expect(body).not.toContain('__DESCRIPTION__')
  expect(body).not.toContain('__CANONICAL__')
})

test('unknown paths are marked noindex', async () => {
  const body = await (await app.request('https://example.test/does-not-exist', undefined, env)).text()
  expect(body).toContain('content="noindex, follow"')
})

// Build-time prerender.
//
// Runs after `vite build`: renders the real page components to HTML with
// renderToStaticMarkup and writes one file per route, so every page ships its
// copy, head tags and JSON-LD in the page source instead of only after
// JavaScript runs. The client bundle still mounts over the markup, which makes
// the same output work on a plain static host (GitHub Pages) and on the Worker.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { renderToStaticMarkup } from 'react-dom/server'

import { cities } from '../src/content'
import { metaFor } from '../src/lib/seo'
import { CareerClarity } from '../src/pages/CareerClarity'
import { CityPage } from '../src/pages/City'
import { Home } from '../src/pages/Home'
import { Kerala } from '../src/pages/Kerala'
import { Legal } from '../src/pages/Legal'
import { NotFound } from '../src/pages/NotFound'

const dist = join(import.meta.dir, '..', 'dist', 'client')
const shell = readFileSync(join(dist, 'index.html'), 'utf8')

const escapeHtml = (value: string) =>
  value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;')

const routes: { path: string; element: React.ReactElement }[] = [
  { path: '/', element: <Home /> },
  { path: '/career-clarity', element: <CareerClarity /> },
  { path: '/career-guidance-kerala', element: <Kerala /> },
  ...cities.items.map((city) => ({
    path: `/${city.slug}`,
    element: <CityPage city={city} others={cities.items.filter((item) => item.slug !== city.slug)} />,
  })),
  { path: '/privacy', element: <Legal doc="privacy" /> },
  { path: '/terms', element: <Legal doc="terms" /> },
]

function buildPage(path: string, element: React.ReactElement) {
  const meta = metaFor(path)
  const jsonLd = meta.jsonLd
    .map(
      (entry) =>
        `<script type="application/ld+json">${JSON.stringify(entry).replaceAll('<', '\\u003c')}</script>`,
    )
    .join('\n    ')

  const markup = renderToStaticMarkup(element)

  return shell
    .replaceAll('__TITLE__', escapeHtml(meta.title))
    .replaceAll('__DESCRIPTION__', escapeHtml(meta.description))
    .replaceAll('__CANONICAL__', escapeHtml(meta.canonical))
    .replace(
      '<meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1" />',
      `<meta name="robots" content="${meta.noindex ? 'noindex, follow' : 'index, follow, max-image-preview:large, max-snippet:-1'}" />`,
    )
    .replace('<!--__JSONLD__-->', jsonLd)
    .replace('<div id="root"></div>', `<div id="root">${markup}</div>`)
}

for (const route of routes) {
  const html = buildPage(route.path, route.element)
  if (route.path === '/') {
    writeFileSync(join(dist, 'index.html'), html)
    console.log(`prerendered / (${(html.length / 1024).toFixed(1)} kB)`)
    continue
  }
  const outDir = join(dist, route.path)
  mkdirSync(outDir, { recursive: true })
  writeFileSync(join(outDir, 'index.html'), html)
  console.log(`prerendered ${route.path} (${(html.length / 1024).toFixed(1)} kB)`)
}

// Custom 404 for static hosts that support one (GitHub Pages, Netlify).
writeFileSync(join(dist, '404.html'), buildPage('/404', <NotFound />))
console.log('prerendered /404.html')

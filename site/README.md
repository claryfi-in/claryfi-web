# ClaryFi — career guidance website

The marketing site for [claryfi.in](https://claryfi.in): online career guidance,
career counselling and roadmap planning for students, graduates and working
professionals in Kerala.

Built with React 19, Vite, Tailwind v4 and a Cloudflare Worker. The palette is
ClaryFi's own: warm paper `#F6F4EF`, navy ink `#17324D`, teal `#16868C` and
brass `#B98422`.

## Run it

```sh
bun install
bun run dev        # http://localhost:5173 (Vite + the Worker in workerd)
bun run build      # dist/client (assets) + dist/saas_landing/index.js (Worker)
bun run typecheck
bun test tests
```

## Routes

| Path | Page |
| --- | --- |
| `/` | Homepage: hero, services, process, blueprint, pricing, testimonials, Kerala, FAQ, booking |
| `/career-clarity` | Dedicated ₹99 session landing page |
| `/career-guidance-kerala` | Kerala hub with all 14 districts |
| `/career-guidance-{ernakulam,thrissur,kozhikode,kottayam,kollam,trivandrum}` | City landing pages |
| `/privacy`, `/terms` | Legal |

Old `.html` URLs (for example `/career-guidance-thrissur.html`) resolve to the
same pages, so existing links and rankings keep working.

## Edit it

- **`src/content.ts`** — every string, price and link. Plans, the comparison
  matrix and add-on prices live in `pricing`; city page copy lives in `cities`.
- **`src/sections/*`** — page sections. `src/pages/*` composes them per route,
  `src/App.tsx` maps pathnames to pages.
- **`src/legal.ts`** — privacy policy and terms copy.
- **`src/styles.css`** — design tokens (colours, radii, fonts, keyframes).
  Rounded surfaces use the `depth` utility for the inset edge and top highlight.
- **`src/lib/seo.ts`** — the per-route title, description, canonical and JSON-LD.
  The Worker in `src/worker/index.ts` writes these into the HTML shell before it
  is served, so every URL ships correct head tags.
- **`public/sitemap.xml`, `public/robots.txt`** — update both when adding a route.

The booking form still posts to the existing Google Apps Script lead sheet
(`site.leadEndpoint` in `src/content.ts`).

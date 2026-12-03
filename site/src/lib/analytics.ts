// One place that talks to the tag manager.
//
// GTM (GTM-WFFFWSNL) is already in the shell, but nothing on the site ever
// pushed an event, so form submissions and WhatsApp taps were invisible. Every
// conversion point now calls track() with a stable event name, and a single
// delegated listener covers the plain <a> CTAs that are scattered across the
// sections.
type Params = Record<string, string | number | boolean | undefined | null>

declare global {
  interface Window {
    dataLayer?: Record<string, unknown>[]
  }
}

function env(name: string): string | undefined {
  const meta = import.meta as unknown as { env?: Record<string, string | undefined> }
  return meta.env?.[name]
}

export const analyticsEnabled = env('VITE_ANALYTICS') !== 'off'

export function track(event: string, params: Params = {}) {
  if (typeof window === 'undefined' || !analyticsEnabled) return
  const payload: Record<string, unknown> = { event }
  for (const [key, value] of Object.entries(params)) {
    if (value !== undefined && value !== null && value !== '') payload[key] = value
  }
  window.dataLayer = window.dataLayer ?? []
  window.dataLayer.push(payload)
}

export function trackPageView(path: string, title: string) {
  track('page_view', {
    page_path: path,
    page_title: title,
    page_location: typeof window === 'undefined' ? undefined : window.location.href,
  })
}

const ctaSelectors = [
  'a[data-track]',
  'a[href^="https://wa.me"]',
  'a[href^="tel:"]',
  'a[href^="mailto:"]',
]

function labelFor(anchor: HTMLAnchorElement): string {
  const explicit = anchor.dataset.track
  if (explicit) return explicit
  const href = anchor.getAttribute('href') ?? ''
  if (href.startsWith('https://wa.me')) return 'whatsapp'
  if (href.startsWith('tel:')) return 'phone'
  if (href.startsWith('mailto:')) return 'email'
  return (anchor.textContent ?? '').trim().slice(0, 60).toLowerCase() || 'cta'
}

export function installAnalytics() {
  if (typeof window === 'undefined') return

  trackPageView(window.location.pathname, document.title)

  document.addEventListener(
    'click',
    (event) => {
      const target = event.target
      if (!(target instanceof Element)) return
      const anchor = target.closest<HTMLAnchorElement>(ctaSelectors.join(','))
      if (!anchor) return
      if (anchor.dataset.trackSkip === 'true') return
      const section = anchor.closest('section, header, footer')
      track('cta_click', {
        cta: labelFor(anchor),
        cta_href: anchor.getAttribute('href') ?? undefined,
        cta_section: section?.id || section?.tagName.toLowerCase() || 'unknown',
        page_path: window.location.pathname,
      })
    },
    { capture: true },
  )
}

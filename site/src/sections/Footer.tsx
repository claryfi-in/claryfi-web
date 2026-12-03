import { Container } from '../components/Container'
import { Logo } from '../components/Logo'
import { footer, site } from '../content'
import { cx } from '../lib/cx'

// Malayalam labels need lang="ml" so the right font face is picked; the regex
// keeps that automatic for any label added later.
const mlText = /[\u0D00-\u0D7F]/
const langOf = (label: string) => (mlText.test(label) ? ('ml' as const) : undefined)

// lucide v1 drops brand marks, so the three socials are drawn inline.
const socials = [
  {
    label: 'ClaryFi on LinkedIn',
    href: site.linkedin,
    path: 'M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.13 1.45-2.13 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z',
  },
  {
    label: 'ClaryFi on Instagram',
    href: site.instagram,
    path: 'M12 2.2c3.2 0 3.6 0 4.9.1 1.2.1 1.8.3 2.2.4.6.2 1 .5 1.4.9.4.4.7.8.9 1.4.2.4.3 1 .4 2.2.1 1.3.1 1.7.1 4.9s0 3.6-.1 4.9c-.1 1.2-.3 1.8-.4 2.2-.2.6-.5 1-.9 1.4-.4.4-.8.7-1.4.9-.4.2-1 .3-2.2.4-1.3.1-1.7.1-4.9.1s-3.6 0-4.9-.1c-1.2-.1-1.8-.3-2.2-.4-.6-.2-1-.5-1.4-.9-.4-.4-.7-.8-.9-1.4-.2-.4-.3-1-.4-2.2C2.2 15.6 2.2 15.2 2.2 12s0-3.6.1-4.9c.1-1.2.3-1.8.4-2.2.2-.6.5-1 .9-1.4.4-.4.8-.7 1.4-.9.4-.2 1-.3 2.2-.4C8.4 2.2 8.8 2.2 12 2.2zm0 1.9c-3.1 0-3.5 0-4.7.1-1.1.1-1.7.2-2.1.4-.5.2-.9.4-1.3.8-.4.4-.6.8-.8 1.3-.2.4-.3 1-.4 2.1-.1 1.2-.1 1.6-.1 4.7s0 3.5.1 4.7c.1 1.1.2 1.7.4 2.1.2.5.4.9.8 1.3.4.4.8.6 1.3.8.4.2 1 .3 2.1.4 1.2.1 1.6.1 4.7.1s3.5 0 4.7-.1c1.1-.1 1.7-.2 2.1-.4.5-.2.9-.4 1.3-.8.4-.4.6-.8.8-1.3.2-.4.3-1 .4-2.1.1-1.2.1-1.6.1-4.7s0-3.5-.1-4.7c-.1-1.1-.2-1.7-.4-2.1-.2-.5-.4-.9-.8-1.3-.4-.4-.8-.6-1.3-.8-.4-.2-1-.3-2.1-.4-1.2-.1-1.6-.1-4.7-.1zM12 7a5 5 0 1 0 0 10 5 5 0 0 0 0-10zm0 8.2a3.2 3.2 0 1 1 0-6.4 3.2 3.2 0 0 1 0 6.4zm6.4-8.4a1.2 1.2 0 1 1-2.4 0 1.2 1.2 0 0 1 2.4 0z',
  },
  {
    label: 'ClaryFi on Facebook',
    href: site.facebook,
    path: 'M24 12.07C24 5.44 18.63.07 12 .07S0 5.44 0 12.07c0 5.99 4.39 10.95 10.13 11.85v-8.38H7.08v-3.47h3.05V9.43c0-3 1.79-4.67 4.53-4.67 1.31 0 2.69.24 2.69.24v2.95h-1.51c-1.49 0-1.96.93-1.96 1.87v2.25h3.33l-.53 3.47h-2.8v8.38C19.61 23.02 24 18.06 24 12.07z',
  },
]

export function Footer() {
  return (
    <footer className="border-t border-line pb-12 pt-16">
      <Container>
        {/* Two link columns on phones keeps the footer from running three
            screens long; the brand block spans both and widens at md. */}
        <div className="grid grid-cols-2 gap-x-6 gap-y-9 md:grid-cols-[1.5fr_repeat(3,1fr)] md:gap-10">
          <div className="col-span-2 md:col-span-1">
            <Logo />
            <p className="mt-4 max-w-[280px] text-[13.5px] leading-relaxed text-muted">{footer.blurb}</p>
            <div className="mt-5 flex items-center gap-1.5">
              {socials.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="grid size-10 place-items-center rounded-[11px] border border-line bg-surface-2 text-muted transition-colors hover:border-teal/30 hover:text-teal-dark"
                >
                  <svg viewBox="0 0 24 24" className="size-4" fill="currentColor" aria-hidden>
                    <path d={social.path} />
                  </svg>
                </a>
              ))}
            </div>
            <div className="mt-5 flex flex-col gap-1 text-[13px] text-muted">
              <a href={site.phoneHref} className="py-0.5 hover:text-fg">
                {site.phone}
              </a>
              <a href={`mailto:${site.email}`} className="py-0.5 hover:text-fg">
                {site.email}
              </a>
            </div>
          </div>

          {footer.columns.map((column) => (
            <nav key={column.title} aria-label={column.title}>
              <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-fg">{column.title}</p>
              <ul className="mt-4 flex flex-col gap-2.5">
                {column.links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      lang={langOf(link.label)}
                      className={cx(
                        'block py-1 text-muted transition-colors hover:text-fg',
                        langOf(link.label) ? 'py-0.5 text-[15px] font-medium' : 'text-[13.5px]',
                      )}
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        <div className="mt-12 rounded-[16px] border border-line bg-surface/70 px-5 py-4">
          <p className="text-[11.5px] leading-relaxed text-faint">{footer.disclaimer}</p>
        </div>

        <div className="mt-6 flex flex-col items-start justify-between gap-2 border-t border-line pt-6 sm:flex-row sm:items-center">
          <p className="text-[12.5px] text-faint">{footer.legal}</p>
          <div className="flex items-center gap-4 text-[12.5px] text-faint">
            <a href="/privacy" className="py-1 hover:text-fg">
              Privacy
            </a>
            <a href="/terms" className="py-1 hover:text-fg">
              Terms
            </a>
            <a href="/sitemap.xml" className="py-1 hover:text-fg">
              Sitemap
            </a>
          </div>
        </div>
      </Container>
    </footer>
  )
}

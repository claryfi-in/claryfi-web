import { AnimatePresence, motion } from 'motion/react'
import { Menu, Phone, X } from 'lucide-react'
import { useEffect, useState } from 'react'

import { Button } from '../components/Button'
import { Logo } from '../components/Logo'
import { nav, site } from '../content'
import { cx } from '../lib/cx'
import { initialState } from '../lib/prerender'

export function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  return (
    <header className="fixed inset-x-0 top-0 z-50 flex justify-center px-3 pt-3 sm:px-4 sm:pt-4">
      <motion.nav
        initial={initialState({ y: -14, opacity: 0 })}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        aria-label="Primary"
        className={cx(
          'relative flex h-16 w-full max-w-[1140px] items-center justify-between rounded-control-lg pl-4 pr-2.5 transition-[background-color,box-shadow] duration-300',
          scrolled || open
            ? 'depth bg-bg/85 shadow-[0_10px_40px_-24px_rgb(23_50_77/0.5)] backdrop-blur-xl'
            : 'bg-transparent',
        )}
      >
        <Logo />

        <ul className="hidden items-center gap-0.5 lg:flex">
          {nav.links.map((link) => (
            <li key={link.label}>
              <a
                href={link.href}
                className="inline-flex h-9 items-center rounded-[12px] px-3 text-[14px] font-medium text-muted transition-colors hover:bg-navy/[0.05] hover:text-fg"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="hidden items-center gap-1.5 lg:flex">
          <a
            href={site.phoneHref}
            className="inline-flex h-10 items-center gap-2 rounded-[12px] px-3 text-[13.5px] font-medium text-muted transition-colors hover:text-fg"
          >
            <Phone className="size-3.5" />
            {site.phone}
          </a>
          <Button href={nav.cta.href} className="h-10 rounded-[12px] px-4 text-[14px]">
            {nav.cta.label}
          </Button>
        </div>

        <button
          type="button"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen((v) => !v)}
          className="grid size-11 place-items-center rounded-[12px] text-fg transition-colors hover:bg-navy/[0.05] lg:hidden"
        >
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </motion.nav>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-nav"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.22 }}
            className="depth absolute inset-x-3 top-[78px] rounded-card bg-surface p-3 shadow-card lg:hidden"
          >
            <ul className="flex flex-col">
              {nav.links.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className="flex h-12 items-center rounded-control px-3 text-[16px] font-medium text-fg transition-colors hover:bg-navy/[0.04]"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
            <div className="mt-2 flex flex-col gap-2 border-t border-line pt-3">
              <Button href={nav.cta.href} onClick={() => setOpen(false)} className="w-full">
                {nav.cta.label}
              </Button>
              <Button href={site.whatsapp} variant="secondary" className="w-full" onClick={() => setOpen(false)}>
                Chat on WhatsApp
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}

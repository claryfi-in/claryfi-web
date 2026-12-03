import { AnimatePresence, motion } from 'motion/react'
import { Plus } from 'lucide-react'
import { useState } from 'react'

import { Container } from '../components/Container'
import { Reveal } from '../components/Reveal'
import { SectionHeading } from '../components/SectionHeading'
import { faq, site } from '../content'
import { cx } from '../lib/cx'

export function Faq({ items = faq.items, eyebrow = faq.eyebrow, title = faq.title, description = faq.description }) {
  const [open, setOpen] = useState<number | null>(0)

  return (
    <section id="faq" className="scroll-mt-24 py-20 sm:py-28">
      <Container className="max-w-[840px]">
        <SectionHeading eyebrow={eyebrow} title={title} description={description} />
        <Reveal className="mt-10">
          <ul className="depth relative divide-y divide-line rounded-card bg-surface-2 shadow-soft">
            {items.map((item, i) => {
              const isOpen = open === i
              return (
                <li key={item.q}>
                  <h3>
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setOpen(isOpen ? null : i)}
                      className="flex w-full items-center justify-between gap-6 px-6 py-5 text-left"
                    >
                      <span className="text-[15px] font-semibold text-fg">{item.q}</span>
                      <span
                        className={cx(
                          'grid size-7 shrink-0 place-items-center rounded-[9px] border border-line bg-bg text-muted transition-transform duration-300',
                          isOpen && 'rotate-45 border-teal/30 bg-teal-tint text-teal-dark',
                        )}
                        aria-hidden
                      >
                        <Plus className="size-3.5" />
                      </span>
                    </button>
                  </h3>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        key="body"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <p className="px-6 pb-6 pr-12 text-[14px] leading-relaxed text-muted">{item.a}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </li>
              )
            })}
          </ul>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="mt-6 text-center text-[13.5px] text-muted">
            Something else?{' '}
            <a href={site.whatsapp} className="font-semibold text-teal-dark underline decoration-teal/30 underline-offset-2 hover:decoration-teal">
              Ask on WhatsApp
            </a>{' '}
            or call{' '}
            <a href={site.phoneHref} className="font-semibold text-teal-dark hover:underline">
              {site.phone}
            </a>
            .
          </p>
        </Reveal>
      </Container>
    </section>
  )
}

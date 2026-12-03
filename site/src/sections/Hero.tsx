import { motion } from 'motion/react'
import { ArrowRight, ShieldCheck, Sparkles } from 'lucide-react'

import { Aurora } from '../components/Aurora'
import { BlueprintMock } from '../components/BlueprintMock'
import { Button } from '../components/Button'
import { Container } from '../components/Container'
import { hero } from '../content'
import { initialState } from '../lib/prerender'

const ease = [0.22, 1, 0.36, 1] as const

export function Hero() {
  const [line1, line2] = hero.title
  const split = line2.indexOf(hero.highlight)
  const before = line2.slice(0, split)
  const after = line2.slice(split + hero.highlight.length)

  return (
    <section className="relative overflow-hidden pt-28 pb-14 sm:pt-36 sm:pb-20">
      <Aurora intensity={0.9} />
      <div aria-hidden className="grid-lines absolute inset-x-0 top-0 h-[640px]" />
      <div aria-hidden className="noise pointer-events-none absolute inset-0" />

      <Container className="relative">
        <div className="grid items-center gap-12 lg:grid-cols-[1.06fr_0.94fr] lg:gap-14">
          <div>
            <motion.div
              initial={initialState({ opacity: 0, y: 10 })}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease }}
              className="depth relative inline-flex items-center gap-2 rounded-full bg-surface-2/70 py-1.5 pl-2.5 pr-4 text-[12.5px] font-medium text-muted shadow-soft backdrop-blur"
            >
              <Sparkles className="size-3.5 text-teal" />
              {hero.badge}
            </motion.div>

            <motion.h1
              initial={initialState({ opacity: 0, y: 16 })}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.08, ease }}
              className="mt-5 text-balance text-[33px] font-extrabold leading-[1.05] text-fg min-[400px]:text-[38px] min-[400px]:leading-[1.03] sm:text-[56px] sm:leading-[1.02] lg:text-[62px]"
            >
              {line1}
              <br />
              {before}
              <span className="relative inline-block">
                <span className="text-gradient">{hero.highlight}</span>
                <svg
                  aria-hidden
                  viewBox="0 0 200 12"
                  className="absolute -bottom-1.5 left-0 h-2.5 w-full text-gold/50"
                  preserveAspectRatio="none"
                >
                  <path d="M2 8c40-6 100-7 196-3" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
                </svg>
              </span>
              {after}
            </motion.h1>

            <motion.p
              initial={initialState({ opacity: 0, y: 16 })}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.16, ease }}
              className="mt-6 max-w-xl text-pretty text-[15.5px] leading-relaxed text-muted min-[400px]:text-[16.5px] sm:text-[18px]"
            >
              {hero.description}
            </motion.p>

            <motion.div
              initial={initialState({ opacity: 0, y: 16 })}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.24, ease }}
              className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center"
            >
              <Button size="lg" href={hero.primary.href} className="w-full sm:w-auto">
                {hero.primary.label} <ArrowRight />
              </Button>
              <Button size="lg" variant="secondary" href={hero.secondary.href} className="w-full sm:w-auto">
                {hero.secondary.label}
              </Button>
            </motion.div>

            <motion.p
              initial={initialState({ opacity: 0 })}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="mt-4 flex items-start gap-2 text-[12.5px] leading-relaxed text-faint"
            >
              <ShieldCheck className="mt-0.5 size-3.5 shrink-0 text-teal/70" />
              {hero.footnote}
            </motion.p>

            <motion.dl
              initial={initialState({ opacity: 0 })}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.9, delay: 0.5 }}
              className="mt-9 flex flex-wrap gap-x-10 gap-y-4 border-t border-line pt-6"
            >
              {hero.stats.map((stat) => (
                <div key={stat.label}>
                  <dd className="font-display text-[26px] font-extrabold leading-none text-fg">{stat.value}</dd>
                  <dt className="mt-1.5 text-[12.5px] text-muted">{stat.label}</dt>
                </div>
              ))}
            </motion.dl>
          </div>

          <motion.div
            initial={initialState({ opacity: 0, y: 34, rotateX: 8 })}
            animate={{ opacity: 1, y: 0, rotateX: 0 }}
            transition={{ duration: 1, delay: 0.3, ease }}
            style={{ transformPerspective: 1200 }}
            className="relative mx-auto w-full max-w-[440px] lg:max-w-none"
          >
            <div
              aria-hidden
              className="absolute -inset-x-8 -top-8 bottom-2 -z-10 rounded-[40px] bg-[radial-gradient(60%_50%_at_50%_0%,rgb(22_134_140/0.16),transparent)] blur-2xl"
            />
            <BlueprintMock />
            <div className="absolute -bottom-4 -left-3 hidden items-center gap-2 rounded-full bg-navy px-3.5 py-2 text-[11.5px] font-semibold text-white shadow-card sm:flex">
              <span className="round size-1.5 bg-[#4ecdc4]" />
              Session notes sent on WhatsApp
            </div>
          </motion.div>
        </div>
      </Container>
    </section>
  )
}

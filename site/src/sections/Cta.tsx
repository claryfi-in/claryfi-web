import { ArrowRight } from 'lucide-react'

import { Aurora } from '../components/Aurora'
import { Button } from '../components/Button'
import { Container } from '../components/Container'
import { Reveal } from '../components/Reveal'
import { cta } from '../content'

export function Cta() {
  return (
    <section className="py-12 sm:py-16">
      <Container>
        <Reveal>
          <div className="relative overflow-hidden rounded-[30px] bg-navy px-6 py-16 text-center shadow-card sm:px-12 sm:py-20">
            <Aurora intensity={0.85} />
            <div
              aria-hidden
              className="pointer-events-none absolute inset-0 opacity-[0.15]"
              style={{
                backgroundImage: 'radial-gradient(rgba(255,255,255,0.65) 0.7px, transparent 0.7px)',
                backgroundSize: '20px 20px',
              }}
            />
            <div className="relative mx-auto max-w-[620px]">
              <h2 className="text-balance font-display text-[30px] font-extrabold leading-[1.06] text-white sm:text-[44px]">
                {cta.title}
              </h2>
              <p className="mx-auto mt-4 max-w-[560px] text-pretty text-[15px] leading-relaxed text-white/70 sm:text-[16.5px]">
                {cta.description}
              </p>
              <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
                <Button size="lg" href={cta.primary.href} variant="teal" className="w-full sm:w-auto">
                  {cta.primary.label} <ArrowRight />
                </Button>
                <Button
                  size="lg"
                  href={cta.secondary.href}
                  className="w-full border border-white/20 bg-white/10 text-white shadow-none hover:bg-white/[0.16] sm:w-auto"
                >
                  {cta.secondary.label}
                </Button>
              </div>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  )
}

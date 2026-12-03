import { Compass, FileCheck2, HeartHandshake } from 'lucide-react'
import type { ReactElement } from 'react'

import { Container } from '../components/Container'
import { Reveal } from '../components/Reveal'
import { SectionHeading } from '../components/SectionHeading'
import { about } from '../content'

const icons: ReactElement[] = [
  <Compass key="a" className="size-5" />,
  <FileCheck2 key="b" className="size-5" />,
  <HeartHandshake key="c" className="size-5" />,
]

export function About() {
  return (
    <section id="about" className="scroll-mt-24 py-20 sm:py-28">
      <Container>
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[0.92fr_1.08fr] lg:gap-16">
          <div>
            <SectionHeading eyebrow={about.eyebrow} title={about.title} description={about.description} align="left" />
            <Reveal delay={0.1} className="mt-8">
              <div className="depth relative overflow-hidden rounded-card bg-navy p-6 text-white shadow-card">
                <div
                  aria-hidden
                  className="pointer-events-none absolute inset-0 opacity-[0.18]"
                  style={{
                    backgroundImage: 'radial-gradient(rgba(255,255,255,0.6) 0.7px, transparent 0.7px)',
                    backgroundSize: '18px 18px',
                  }}
                />
                <p className="relative font-display text-[19px] font-bold leading-snug">
                  “The goal is not to pick a career for you. It is to make sure you understand the one you pick.”
                </p>
                <p className="relative mt-3 text-[13px] text-white/65">ClaryFi counselling principle</p>
              </div>
            </Reveal>
          </div>

          <ul className="flex flex-col gap-3">
            {about.pillars.map((pillar, i) => (
              <Reveal key={pillar.title} delay={i * 0.08}>
                <li className="depth relative flex gap-4 rounded-card bg-surface-2 p-6 shadow-soft">
                  <span className="mt-0.5 grid size-11 shrink-0 place-items-center rounded-[14px] bg-teal-tint text-teal-dark">
                    {icons[i]}
                  </span>
                  <div>
                    <h3 className="text-[16.5px] font-bold text-fg">{pillar.title}</h3>
                    <p className="mt-1.5 text-[14.5px] leading-relaxed text-muted">{pillar.body}</p>
                  </div>
                </li>
              </Reveal>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  )
}

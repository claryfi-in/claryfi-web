import { BriefcaseBusiness, Globe2, Route } from 'lucide-react'
import type { ReactElement } from 'react'

import { Container } from '../components/Container'
import { Reveal } from '../components/Reveal'
import { SectionHeading } from '../components/SectionHeading'
import { services } from '../content'
import { cx } from '../lib/cx'

const visuals: Record<string, ReactElement> = {
  stream: <StreamVisual />,
  graduate: <PathVisual />,
  switch: <SwitchVisual />,
  abroad: <AbroadVisual />,
}

export function Services() {
  return (
    <section id="services" className="scroll-mt-24 border-t border-line bg-surface/60 py-20 sm:py-28">
      <Container>
        <SectionHeading eyebrow={services.eyebrow} title={services.title} description={services.description} />

        <div className="mt-12 grid grid-cols-1 gap-4 md:grid-cols-3">
          {services.items.map((item, i) => (
            <Reveal key={item.key} delay={(i % 3) * 0.08} className={cx(item.span === 2 && 'md:col-span-2')}>
              <article className="depth group relative flex h-full flex-col overflow-hidden rounded-card bg-surface-2 shadow-soft transition-shadow duration-300 hover:shadow-card">
                <div className="relative flex-1 overflow-hidden border-b border-line/70 bg-bg/60">
                  {visuals[item.key]}
                </div>
                <div className="px-6 py-5">
                  <h3 className="text-[16.5px] font-bold text-fg">{item.title}</h3>
                  <p className="mt-1.5 text-[14px] leading-relaxed text-muted">{item.description}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  )
}

function StreamVisual() {
  const options = [
    { label: 'Science', note: 'PCM / PCB', active: true },
    { label: 'Commerce', note: 'with Maths', active: false },
    { label: 'Humanities', note: 'Law, design, civil service', active: false },
  ]
  return (
    <div className="flex h-full flex-col justify-center gap-2 p-6">
      {options.map((option) => (
        <div
          key={option.label}
          className={cx(
            'depth relative flex items-center justify-between rounded-[14px] px-4 py-3',
            option.active ? 'bg-teal-tint [--depth-edge:rgb(22_134_140/0.35)]' : 'bg-surface-2',
          )}
        >
          <span className={cx('text-[13.5px] font-semibold', option.active ? 'text-teal-dark' : 'text-fg')}>
            {option.label}
          </span>
          <span className="text-[11.5px] text-faint">{option.note}</span>
        </div>
      ))}
    </div>
  )
}

function PathVisual() {
  const steps = ['Degree', 'Skill', 'First role', 'Growth']
  return (
    <div className="flex h-full items-center justify-center p-6">
      <div className="flex w-full flex-col gap-2.5">
        {steps.map((step, i) => (
          <div key={step} className="flex items-center gap-3">
            <span className="round grid size-6 shrink-0 place-items-center bg-navy/[0.06] text-[10px] font-bold text-navy">
              {i + 1}
            </span>
            <span className="flex-1 border-b border-dashed border-line pb-1 text-[13px] font-medium text-fg">
              {step}
            </span>
            {i === steps.length - 1 && <BriefcaseBusiness className="size-3.5 text-teal" />}
          </div>
        ))}
      </div>
    </div>
  )
}

function SwitchVisual() {
  return (
    <div className="flex h-full items-center justify-center p-6">
      <div className="relative flex w-full max-w-[210px] items-center justify-between">
        <div className="flex flex-col items-center gap-2">
          <span className="grid size-11 place-items-center rounded-[14px] bg-surface-2 text-muted shadow-soft">
            <Route className="size-5" />
          </span>
          <span className="text-[11px] text-faint">Now</span>
        </div>
        <svg viewBox="0 0 60 12" className="mx-2 h-3 flex-1 text-teal/40" aria-hidden>
          <line x1="0" y1="6" x2="60" y2="6" stroke="currentColor" strokeWidth="1.6" strokeDasharray="3 5" className="animate-dash" />
        </svg>
        <div className="flex flex-col items-center gap-2">
          <span className="grid size-11 place-items-center rounded-[14px] bg-teal text-white shadow-soft">
            <BriefcaseBusiness className="size-5" />
          </span>
          <span className="text-[11px] font-medium text-teal-dark">Target</span>
        </div>
      </div>
    </div>
  )
}

function AbroadVisual() {
  const rows = [
    { name: 'University shortlist', state: 'Eligible' },
    { name: 'Funding check', state: '3 routes' },
    { name: 'Application timeline', state: 'Sep intake' },
  ]
  return (
    <div className="flex h-full flex-col justify-center gap-2 p-6">
      <div className="mb-1 flex items-center gap-2 text-[11.5px] font-semibold uppercase tracking-[0.12em] text-faint">
        <Globe2 className="size-3.5 text-teal" /> Checked before you apply
      </div>
      {rows.map((row) => (
        <div key={row.name} className="flex items-center justify-between rounded-[12px] bg-surface-2 px-3.5 py-2.5 shadow-soft">
          <span className="text-[13px] text-fg">{row.name}</span>
          <span className="rounded-full bg-teal/10 px-2 py-0.5 text-[11px] font-semibold text-teal-dark">{row.state}</span>
        </div>
      ))}
    </div>
  )
}

import { AnimatePresence, motion } from 'motion/react'
import { Check } from 'lucide-react'
import { useState } from 'react'

import { Container } from '../components/Container'
import { Reveal } from '../components/Reveal'
import { SectionHeading } from '../components/SectionHeading'
import { blueprint } from '../content'
import { cx } from '../lib/cx'
import { initialState } from '../lib/prerender'

export function Blueprint() {
  const [active, setActive] = useState(blueprint.tabs[0].key)

  return (
    <section id="blueprint" className="scroll-mt-24 border-t border-line py-20 sm:py-28">
      <Container>
        <SectionHeading eyebrow={blueprint.eyebrow} title={blueprint.title} description={blueprint.description} />

        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-[340px_1fr] lg:gap-12">
          <Reveal>
            <ul className="flex flex-col gap-1.5">
              {blueprint.tabs.map((tab) => {
                const isActive = tab.key === active
                return (
                  <li key={tab.key}>
                    <button
                      type="button"
                      onClick={() => setActive(tab.key)}
                      aria-pressed={isActive}
                      className={cx(
                        'relative w-full rounded-card-sm px-5 py-4 text-left transition-colors',
                        isActive ? 'bg-surface-2 shadow-soft' : 'hover:bg-navy/[0.03]',
                      )}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="blueprint-active"
                          className="depth absolute inset-0 rounded-card-sm [--depth-edge:rgb(22_134_140/0.32)]"
                          transition={{ type: 'spring', stiffness: 400, damping: 36 }}
                        />
                      )}
                      <span className={cx('relative block text-[15.5px] font-bold', isActive ? 'text-teal-dark' : 'text-fg')}>
                        {tab.title}
                      </span>
                      <span className="relative mt-1 block text-[13.5px] leading-relaxed text-muted">{tab.description}</span>
                    </button>
                  </li>
                )
              })}
            </ul>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="depth relative min-h-[380px] overflow-hidden rounded-card bg-surface-2 p-5 shadow-card sm:p-7">
              <AnimatePresence mode="wait">
                <motion.div
                  key={active}
                  initial={initialState({ opacity: 0, y: 12 })}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                  className="h-full"
                >
                  {active === 'roadmap' && <RoadmapPanel />}
                  {active === 'skills' && <SkillsPanel />}
                  {active === 'market' && <MarketPanel />}
                  {active === 'funding' && <FundingPanel />}
                </motion.div>
              </AnimatePresence>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  )
}

function PanelHead({ title, note }: { title: string; note: string }) {
  return (
    <div className="mb-5 flex items-baseline justify-between gap-4 border-b border-line pb-3">
      <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-teal-dark">{title}</p>
      <p className="text-[11.5px] text-faint">{note}</p>
    </div>
  )
}

function RoadmapPanel() {
  const phases = [
    { when: 'Now – 3 months', what: 'Complete the free SQL and Excel track; shortlist 5 colleges', done: true },
    { when: '3 – 9 months', what: 'Board exams, then entrance attempt with a backup course applied', done: false },
    { when: '9 – 18 months', what: 'Degree year one + first internship or freelance project', done: false },
    { when: '18 – 36 months', what: 'Portfolio, second internship, decide on masters or work', done: false },
  ]
  return (
    <div>
      <PanelHead title="Career roadmap" note="Path · milestones · backup" />
      <ol className="relative flex flex-col gap-4 pl-1">
        <svg aria-hidden className="absolute left-[9px] top-2 h-[calc(100%-24px)] w-px overflow-visible">
          <line x1="0.5" y1="0" x2="0.5" y2="100%" stroke="rgb(23 50 77 / 0.16)" strokeWidth="1.5" strokeDasharray="4 6" className="animate-dash" />
        </svg>
        {phases.map((phase) => (
          <li key={phase.when} className="relative flex gap-4 pl-6">
            <span
              className={cx(
                'round absolute left-0 top-1 grid size-[19px] place-items-center',
                phase.done ? 'bg-teal text-white' : 'border border-line-strong bg-surface-2',
              )}
            >
              {phase.done && <Check className="size-2.5" strokeWidth={3.5} />}
            </span>
            <div>
              <p className="text-[11.5px] font-semibold uppercase tracking-[0.1em] text-faint">{phase.when}</p>
              <p className="mt-0.5 text-[13.5px] leading-snug text-fg">{phase.what}</p>
            </div>
          </li>
        ))}
      </ol>
      <p className="mt-5 rounded-[12px] bg-gold-tint/60 px-3.5 py-2.5 text-[12px] leading-relaxed text-[#7a5a15] ring-1 ring-gold/20">
        Backup route: B.Com + CA foundation if the entrance score misses the cut-off.
      </p>
    </div>
  )
}

function SkillsPanel() {
  const rows = [
    { name: 'Excel & spreadsheets', you: 3, need: 4 },
    { name: 'SQL', you: 1, need: 4 },
    { name: 'Statistics basics', you: 2, need: 3 },
    { name: 'Communication', you: 4, need: 4 },
    { name: 'Portfolio / projects', you: 1, need: 4 },
  ]
  return (
    <div>
      <PanelHead title="Skill gap" note="You vs. the role you want" />
      <ul className="flex flex-col gap-3.5">
        {rows.map((row) => (
          <li key={row.name}>
            <div className="flex items-center justify-between text-[13px]">
              <span className="text-fg">{row.name}</span>
              <span className="text-[11.5px] tabular-nums text-faint">
                {row.you}/5 → {row.need}/5
              </span>
            </div>
            <div className="mt-1.5 flex gap-1">
              {Array.from({ length: 5 }).map((_, i) => (
                <span
                  key={i}
                  className={cx(
                    'h-1.5 flex-1 rounded-full',
                    i < row.you ? 'bg-teal' : i < row.need ? 'bg-teal/20' : 'bg-navy/[0.07]',
                  )}
                />
              ))}
            </div>
          </li>
        ))}
      </ul>
      <p className="mt-5 text-[12px] leading-relaxed text-muted">
        Filled bars are what you have; pale bars are what the role asks for. The plan closes the gap in that order.
      </p>
    </div>
  )
}

function MarketPanel() {
  const roles = [
    { name: 'Data analyst (entry)', demand: 'High', pay: '₹3.2–5.5 LPA' },
    { name: 'Accounts executive', demand: 'Steady', pay: '₹2.4–4 LPA' },
    { name: 'Nursing (Gulf route)', demand: 'High', pay: '₹4–9 LPA' },
    { name: 'Content / marketing', demand: 'Steady', pay: '₹2.5–6 LPA' },
  ]
  return (
    <div>
      <PanelHead title="Market view" note="Kerala + national, entry level" />
      <ul className="flex flex-col divide-y divide-line">
        {roles.map((role) => (
          <li key={role.name} className="flex items-center justify-between gap-3 py-3">
            <span className="min-w-0 flex-1 truncate text-[13.5px] text-fg">{role.name}</span>
            <span
              className={cx(
                'shrink-0 rounded-full px-2 py-0.5 text-[10.5px] font-semibold',
                role.demand === 'High' ? 'bg-teal/12 text-teal-dark' : 'bg-navy/[0.06] text-muted',
              )}
            >
              {role.demand}
            </span>
            <span className="w-[92px] shrink-0 text-right text-[12px] tabular-nums text-muted">{role.pay}</span>
          </li>
        ))}
      </ul>
      <p className="mt-4 text-[12px] leading-relaxed text-muted">
        Ranges are indicative entry-level figures from public job listings, not a promise of salary.
      </p>
    </div>
  )
}

function FundingPanel() {
  const routes = [
    { name: 'Kerala state scholarship', check: 'Income + category eligible', state: 'Apply' },
    { name: 'Central sector scheme', check: 'Marks above 80th percentile', state: 'Apply' },
    { name: 'Education loan (bank)', check: 'Co-applicant required', state: 'Compare' },
    { name: 'Merit tuition waiver', check: 'College-specific', state: 'Ask' },
  ]
  return (
    <div>
      <PanelHead title="Exams & funding" note="Eligibility-checked shortlist" />
      <ul className="flex flex-col gap-2">
        {routes.map((route) => (
          <li key={route.name} className="depth relative flex items-center gap-3 rounded-[13px] bg-bg/70 px-3.5 py-3">
            <div className="min-w-0 flex-1">
              <p className="truncate text-[13px] font-medium text-fg">{route.name}</p>
              <p className="truncate text-[11.5px] text-faint">{route.check}</p>
            </div>
            <span className="shrink-0 rounded-full bg-gold-tint px-2 py-0.5 text-[10.5px] font-semibold text-[#7a5a15]">
              {route.state}
            </span>
          </li>
        ))}
      </ul>
      <p className="mt-4 text-[12px] leading-relaxed text-muted">
        Every route is checked against your marks, income slab and category before it reaches this list.
      </p>
    </div>
  )
}

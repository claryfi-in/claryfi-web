import { motion } from 'motion/react'
import { Check } from 'lucide-react'

import { initialState } from '../lib/prerender'

// The hero artefact: a printable career blueprint rather than a dashboard. It
// is the promise of the product made visible — paths ranked, a 30-day plan and
// the shortlist that comes out of the session.
const paths = [
  { name: 'Data analyst → analytics engineer', match: 86, tone: 'teal' },
  { name: 'B.Com + CA articleship', match: 74, tone: 'gold' },
  { name: 'Nursing, then Gulf placement', match: 61, tone: 'navy' },
]

const plan = [
  'Shortlist 3 colleges with cut-offs you can meet',
  'Start the free SQL + Excel track (4 weeks)',
  'Book the CA foundation eligibility check',
]

const chips = ['Kerala', 'Plus Two · Science', 'Budget: ₹1.5L/yr', 'Open to moving']

const barTone: Record<string, string> = {
  teal: 'from-teal to-teal-dark',
  gold: 'from-[#d9a63f] to-gold',
  navy: 'from-[#3a5670] to-navy',
}

export function BlueprintMock() {
  return (
    <div className="depth relative w-full overflow-hidden rounded-window bg-surface-2 text-left shadow-float">
      <div className="flex items-center gap-3 border-b border-line/80 px-4 py-3.5 sm:px-5">
        <span className="round grid size-8 shrink-0 place-items-center bg-teal-tint text-[11px] font-bold text-teal-dark">
          AR
        </span>
        <div className="min-w-0 flex-1">
          <p className="truncate text-[13px] font-semibold leading-tight text-fg">Career Blueprint</p>
          <p className="truncate text-[11px] text-faint">Anjana R. · Plus Two, Science · Thrissur</p>
        </div>
        <span className="shrink-0 rounded-[8px] border border-line bg-bg px-2 py-1 text-[10px] font-semibold uppercase tracking-[0.1em] text-muted">
          PDF
        </span>
      </div>

      <div className="px-4 py-4 sm:px-5 sm:py-5">
        <div className="flex items-baseline justify-between">
          <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-faint">Best-fit paths</p>
          <p className="text-[11px] text-faint">on your marks &amp; budget</p>
        </div>

        <ul className="mt-3 flex flex-col gap-3">
          {paths.map((path, i) => (
            <li key={path.name}>
              <div className="flex items-center justify-between gap-3">
                <span className="min-w-0 truncate text-[12.5px] font-medium text-fg">{path.name}</span>
                <span className="shrink-0 text-[12px] font-semibold tabular-nums text-muted">{path.match}%</span>
              </div>
              <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-navy/[0.07]">
                <motion.div
                  className={`h-full rounded-full bg-gradient-to-r ${barTone[path.tone]}`}
                  initial={initialState({ width: 0 })}
                  animate={{ width: `${path.match}%` }}
                  transition={{ delay: 0.6 + i * 0.15, duration: 1, ease: [0.22, 1, 0.36, 1] }}
                />
              </div>
            </li>
          ))}
        </ul>

        <div className="mt-5 rounded-[16px] bg-bg/80 p-3.5 ring-1 ring-line/70">
          <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-teal-dark">Next 30 days</p>
          <ul className="mt-2.5 flex flex-col gap-2">
            {plan.map((item, i) => (
              <motion.li
                key={item}
                initial={initialState({ opacity: 0, x: -6 })}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 1 + i * 0.12, duration: 0.45 }}
                className="flex items-start gap-2.5"
              >
                <span className="mt-px grid size-4 shrink-0 place-items-center rounded-[5px] bg-teal/12 text-teal-dark">
                  <Check className="size-2.5" strokeWidth={3} />
                </span>
                <span className="text-[12px] leading-snug text-muted">{item}</span>
              </motion.li>
            ))}
          </ul>
        </div>

        <div className="mt-3.5 flex flex-wrap gap-1.5">
          {chips.map((chip) => (
            <span
              key={chip}
              className="rounded-full border border-line bg-surface px-2.5 py-1 text-[10.5px] font-medium text-muted"
            >
              {chip}
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}

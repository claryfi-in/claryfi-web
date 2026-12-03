import { ArrowRight, Check, RotateCcw } from 'lucide-react'
import { useMemo, useState } from 'react'

import { Button } from '../components/Button'
import { Container } from '../components/Container'
import { PageHero } from '../components/PageHero'
import { Reveal } from '../components/Reveal'
import { planFinder, type PlanKey } from '../content'
import { track } from '../lib/analytics'
import { cx } from '../lib/cx'
import { Footer } from '../sections/Footer'
import { Nav } from '../sections/Nav'

const planIds: Record<PlanKey, 'clarity' | 'blueprint' | 'launch'> = {
  clarity: 'clarity',
  blueprint: 'blueprint',
  launch: 'launch',
}

function recommend(answers: number[]): PlanKey {
  const totals: Record<PlanKey, number> = { clarity: 0, blueprint: 0, launch: 0 }
  planFinder.questions.forEach((question, index) => {
    const option = question.options[answers[index]]
    if (!option) return
    totals.clarity += option.scores.clarity
    totals.blueprint += option.scores.blueprint
    totals.launch += option.scores.launch
  })
  const ranked = (Object.keys(totals) as PlanKey[]).sort((a, b) => totals[b] - totals[a])
  // Ties go to the middle plan: it covers the most ground for the money.
  if (totals[ranked[0]] === totals[ranked[1]]) return 'blueprint'
  return ranked[0]
}

export function PlanFinder() {
  const [answers, setAnswers] = useState<number[]>([])
  const [step, setStep] = useState(0)
  const [done, setDone] = useState(false)

  const question = planFinder.questions[step]
  const result = useMemo(() => (done ? recommend(answers) : null), [done, answers])

  function choose(index: number) {
    const next = [...answers]
    next[step] = index
    setAnswers(next)
    track('quiz_answer', { step: planFinder.questions[step].id, option: index })

    if (step + 1 < planFinder.questions.length) {
      setStep(step + 1)
      return
    }
    const winner = recommend(next)
    setDone(true)
    track('quiz_complete', { result: winner })
  }

  function restart() {
    setAnswers([])
    setStep(0)
    setDone(false)
    track('quiz_restart')
  }

  return (
    <>
      <Nav />
      <main id="main-content">
        <PageHero
          eyebrow={planFinder.eyebrow}
          title={planFinder.title}
          description={planFinder.description}
          breadcrumb={
            <nav aria-label="Breadcrumb">
              <a href="/" className="hover:text-fg">
                Home
              </a>
              <span className="mx-2 text-faint">/</span>
              <span className="text-fg">Plan finder</span>
            </nav>
          }
        />

        <section className="border-t border-line bg-surface/60 py-16 sm:py-20">
          <Container>
            <div className="mx-auto max-w-[720px]">
              {!done && (
                <Reveal>
                  <div className="depth rounded-card bg-surface-2 p-6 shadow-card sm:p-8">
                    <div className="flex items-center justify-between text-[12px] font-semibold uppercase tracking-[0.14em] text-faint">
                      <span>
                        Question {step + 1} of {planFinder.questions.length}
                      </span>
                      <span>{Math.round((step / planFinder.questions.length) * 100)}%</span>
                    </div>
                    <div
                      className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-line"
                      role="progressbar"
                      aria-valuemin={1}
                      aria-valuemax={planFinder.questions.length}
                      aria-valuenow={step + 1}
                    >
                      <div
                        className="h-full rounded-full bg-teal transition-[width] duration-300"
                        style={{ width: `${((step + 1) / planFinder.questions.length) * 100}%` }}
                      />
                    </div>

                    <h2 className="mt-6 text-[22px] font-bold leading-snug text-fg sm:text-[26px]">
                      {question.question}
                    </h2>

                    <div className="mt-5 flex flex-col gap-2">
                      {question.options.map((option, index) => (
                        <button
                          key={option.label}
                          type="button"
                          onClick={() => choose(index)}
                          className={cx(
                            'depth flex items-center justify-between gap-3 rounded-control bg-bg px-4 py-3.5 text-left text-[14.5px] font-medium text-fg shadow-soft transition-colors',
                            'hover:bg-white hover:[--depth-edge:rgb(22_134_140/0.4)]',
                          )}
                        >
                          {option.label}
                          <ArrowRight className="size-4 shrink-0 text-faint" />
                        </button>
                      ))}
                    </div>

                    {step > 0 && (
                      <button
                        type="button"
                        onClick={() => setStep(step - 1)}
                        className="mt-5 text-[12.5px] font-medium text-muted underline decoration-line underline-offset-2 hover:text-fg"
                      >
                        Back
                      </button>
                    )}
                  </div>
                </Reveal>
              )}

              {done && result && (
                <Reveal>
                  <div className="depth rounded-card bg-surface-2 p-6 shadow-card sm:p-8">
                    <p className="text-[12px] font-semibold uppercase tracking-[0.16em] text-teal-dark">
                      Your recommendation
                    </p>
                    <h2 className="mt-2 font-display text-[26px] font-extrabold leading-tight text-fg sm:text-[32px]">
                      {planFinder.results[result].title}
                    </h2>
                    <p className="mt-3 text-[15px] leading-relaxed text-muted">{planFinder.results[result].reason}</p>

                    <ul className="mt-5 flex flex-col gap-2 border-t border-line pt-5">
                      {planFinder.questions.map((item, index) => (
                        <li key={item.id} className="flex items-start gap-2 text-[13px] leading-snug text-muted">
                          <Check className="mt-0.5 size-3.5 shrink-0 text-teal" strokeWidth={3} />
                          <span>
                            <span className="text-fg">{item.question}</span> {item.options[answers[index]]?.label}
                          </span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-6 flex flex-col gap-2.5 sm:flex-row">
                      <Button
                        href={`/career-clarity?plan=${planIds[result]}`}
                        size="lg"
                        className="w-full sm:w-auto"
                        data-track={`quiz_cta_${result}`}
                      >
                        Continue with {planFinder.results[result].title.split(' — ')[0]} <ArrowRight />
                      </Button>
                      <Button href="/#book" variant="secondary" size="lg" className="w-full sm:w-auto">
                        Book a slot
                      </Button>
                    </div>

                    <button
                      type="button"
                      onClick={restart}
                      className="mt-5 inline-flex items-center gap-1.5 text-[12.5px] font-medium text-muted hover:text-fg"
                    >
                      <RotateCcw className="size-3.5" /> Start again
                    </button>

                    <p className="mt-5 border-t border-line pt-4 text-[12px] leading-relaxed text-faint">
                      This is a recommendation, not a rule. If the plan above is more than you need, book the ₹99
                      session and we will tell you honestly.
                    </p>
                  </div>
                </Reveal>
              )}
            </div>
          </Container>
        </section>
      </main>
      <Footer />
    </>
  )
}

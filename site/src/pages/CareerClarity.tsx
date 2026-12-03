import { ArrowRight, Check, Clock, ShieldCheck, Video } from 'lucide-react'

import { BookingForm } from '../components/BookingForm'
import { Button } from '../components/Button'
import { Container } from '../components/Container'
import { PageHero } from '../components/PageHero'
import { Reveal } from '../components/Reveal'
import { site } from '../content'
import { Faq } from '../sections/Faq'
import { Footer } from '../sections/Footer'
import { Nav } from '../sections/Nav'
import { Pricing } from '../sections/Pricing'

const included = [
  'A 45-minute 1-on-1 video call with a counsellor',
  'Your options compared on marks, cost and eligibility',
  'A written next-step checklist you keep',
  'A WhatsApp summary within a few hours of the call',
  'Seven days to come back with follow-up doubts',
]

const suitable = [
  'After 10th or 12th and unsure about the stream or degree',
  'Graduating and torn between higher study and a job',
  'Working, and thinking about a switch you keep postponing',
  'A parent trying to understand a child’s options',
]

const facts = [
  { icon: Video, label: 'Google Meet or WhatsApp video' },
  { icon: Clock, label: '45 minutes, one sitting' },
  { icon: ShieldCheck, label: 'No job or admission promises' },
]

// The plan finder links here with ?plan=blueprint, so the form opens on the
// recommendation instead of always defaulting to the ₹99 session.
function presetPlan(): 'clarity' | 'blueprint' | 'launch' | 'unsure' {
  if (typeof window === 'undefined') return 'clarity'
  const value = new URLSearchParams(window.location.search).get('plan')
  return value === 'blueprint' || value === 'launch' || value === 'unsure' || value === 'clarity' ? value : 'clarity'
}

export function CareerClarity() {
  return (
    <>
      <Nav />
      <main id="main-content">
        <PageHero
          eyebrow="Career clarity session"
          title="One focused call to settle the decision in front of you"
          description="45 minutes, 1-on-1, online. You tell us what you are stuck on; you leave with the realistic options, the order to try them in, and the next step for this week."
          breadcrumb={
            <nav aria-label="Breadcrumb">
              <a href="/" className="hover:text-fg">
                Home
              </a>
              <span className="mx-2 text-faint">/</span>
              <span className="text-fg">Career Clarity Session</span>
            </nav>
          }
        >
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <div className="flex items-baseline gap-2">
              <span className="font-display text-[38px] font-extrabold leading-none text-fg">₹99</span>
              <span className="text-[13px] text-muted">intro price</span>
            </div>
            <Button href="#book" size="lg" className="sm:ml-3">
              Book this session <ArrowRight />
            </Button>
            <Button href={site.whatsappSession} variant="secondary" size="lg">
              Ask on WhatsApp
            </Button>
          </div>
          <ul className="mt-7 flex flex-wrap gap-x-6 gap-y-2.5">
            {facts.map(({ icon: Icon, label }) => (
              <li key={label} className="flex items-center gap-2 text-[13px] text-muted">
                <Icon className="size-3.5 text-teal" />
                {label}
              </li>
            ))}
          </ul>
        </PageHero>

        <section className="border-t border-line bg-surface/60 py-16 sm:py-20">
          <Container>
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-[1fr_1fr] lg:gap-16">
              <div>
                <Reveal>
                  <h2 className="text-[27px] font-bold leading-tight text-fg sm:text-[32px]">What you get in 45 minutes</h2>
                  <ul className="mt-6 flex flex-col gap-3">
                    {included.map((item) => (
                      <li key={item} className="flex items-start gap-3 text-[14.5px] leading-relaxed text-fg">
                        <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-teal/12 text-teal-dark">
                          <Check className="size-3" strokeWidth={3} />
                        </span>
                        {item}
                      </li>
                    ))}
                  </ul>
                </Reveal>

                <Reveal delay={0.08} className="mt-8">
                  <div className="depth rounded-card bg-surface-2 p-6 shadow-soft">
                    <h3 className="text-[14px] font-semibold uppercase tracking-[0.12em] text-faint">This is for you if</h3>
                    <ul className="mt-4 flex flex-col gap-2.5">
                      {suitable.map((item) => (
                        <li key={item} className="flex items-start gap-2.5 text-[14px] leading-relaxed text-muted">
                          <span className="mt-1.5 size-1 shrink-0 rounded-full bg-gold" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </Reveal>

                <Reveal delay={0.12} className="mt-4">
                  <p className="text-[13px] leading-relaxed text-muted">
                    If the call shows you need something deeper — a written roadmap, skill-gap analysis or a 90-day push —
                    we will say so, and you can upgrade for the difference. Nothing is upsold in the session itself.
                  </p>
                </Reveal>
              </div>

              <Reveal delay={0.06}>
                <div id="book" className="depth scroll-mt-28 rounded-card bg-surface-2 p-6 shadow-card sm:p-8">
                  <h2 className="font-display text-[20px] font-bold text-fg">Request the ₹99 session</h2>
                  <p className="mb-6 mt-1 text-[13px] text-muted">Nothing is charged until your slot is confirmed.</p>
                  <BookingForm presetPlan={presetPlan()} />
                </div>
              </Reveal>
            </div>
          </Container>
        </section>

        <Pricing />
        <Faq />
      </main>
      <Footer />
    </>
  )
}

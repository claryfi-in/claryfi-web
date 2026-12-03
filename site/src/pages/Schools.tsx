import { ArrowRight, Building2, MessageCircle } from 'lucide-react'

import { Button } from '../components/Button'
import { Container } from '../components/Container'
import { PageHero } from '../components/PageHero'
import { Reveal } from '../components/Reveal'
import { schools, site } from '../content'
import { Booking } from '../sections/Booking'
import { Faq } from '../sections/Faq'
import { Footer } from '../sections/Footer'
import { Nav } from '../sections/Nav'

export function Schools() {
  return (
    <>
      <Nav />
      <main id="main-content">
        <PageHero
          eyebrow={schools.eyebrow}
          title={schools.title}
          description={schools.description}
          breadcrumb={
            <nav aria-label="Breadcrumb">
              <a href="/" className="hover:text-fg">
                Home
              </a>
              <span className="mx-2 text-faint">/</span>
              <span className="text-fg">For schools</span>
            </nav>
          }
        >
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button href="#book" size="lg" data-track="schools_enquiry">
              Request a programme <ArrowRight />
            </Button>
            <Button
              href={site.whatsapp}
              variant="secondary"
              size="lg"
              data-track="schools_whatsapp"
              className="w-full sm:w-auto"
            >
              <MessageCircle /> Discuss on WhatsApp
            </Button>
          </div>
        </PageHero>

        <section className="border-t border-line bg-surface/60 py-16 sm:py-20">
          <Container>
            <h2 className="text-[26px] font-bold leading-tight text-fg sm:text-[30px]">
              Four formats, all run in Malayalam or English
            </h2>
            <div className="mt-7 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {schools.formats.map((format, index) => (
                <Reveal key={format.name} delay={index * 0.06}>
                  <div className="depth h-full rounded-card bg-surface-2 p-6 shadow-soft">
                    <div className="flex items-center gap-2 text-[11.5px] font-semibold uppercase tracking-[0.14em] text-teal-dark">
                      <Building2 className="size-3.5" /> {format.note}
                    </div>
                    <h3 className="mt-3 text-[17px] font-bold text-fg">{format.name}</h3>
                    <p className="mt-2 text-[13.5px] leading-relaxed text-muted">{format.detail}</p>
                  </div>
                </Reveal>
              ))}
            </div>

            <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-[0.9fr_1.1fr]">
              <div>
                <h2 className="text-[24px] font-bold leading-tight text-fg">How a programme is set up</h2>
                <p className="mt-3 text-[14.5px] leading-relaxed text-muted">
                  Nothing is confirmed until the date, the format and the fee are in writing. Most programmes are
                  scheduled one to three weeks ahead, and the counsellor reads the group's stream mix before the
                  session.
                </p>
                <p className="mt-3 text-[14.5px] leading-relaxed text-muted">
                  Institutions that already run their own counselling cell use these sessions to cover what the cell
                  cannot: the current job market, entry-level pay, and the routes students ask about privately.
                </p>
              </div>

              <ol className="flex flex-col gap-3">
                {schools.steps.map((step, index) => (
                  <li key={step.title} className="depth flex gap-4 rounded-card bg-surface-2 p-5 shadow-soft">
                    <span className="grid size-7 shrink-0 place-items-center rounded-full bg-teal/12 text-[11.5px] font-bold text-teal-dark">
                      {index + 1}
                    </span>
                    <div>
                      <p className="text-[14.5px] font-semibold text-fg">{step.title}</p>
                      <p className="mt-1 text-[13px] leading-relaxed text-muted">{step.body}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </Container>
        </section>

        <Faq
          eyebrow="For administrators"
          title="What schools and colleges ask"
          description="Practical answers before you put a date in the calendar."
          items={schools.faq}
        />

        <Booking />
      </main>
      <Footer />
    </>
  )
}

import { ArrowRight, Check, Clock } from 'lucide-react'

import { Button } from '../components/Button'
import { Container } from '../components/Container'
import { PageHero } from '../components/PageHero'

import { faq as siteFaq } from '../content'
import { findGuide, guides, type Guide as GuideType } from '../content-guides'
import { Faq } from '../sections/Faq'
import { Footer } from '../sections/Footer'
import { Nav } from '../sections/Nav'

export function Guide({ guide }: { guide: GuideType }) {
  const related = guide.related.map((slug) => findGuide(slug)).filter((item): item is GuideType => Boolean(item))

  return (
    <>
      <Nav />
      <main id="main-content">
        <PageHero
          eyebrow="Guide"
          title={guide.h1}
          description={guide.description}
          breadcrumb={
            <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1">
              <a href="/" className="hover:text-fg">
                Home
              </a>
              <span className="mx-1 text-faint">/</span>
              <a href="/guides" className="hover:text-fg">
                Guides
              </a>
              <span className="mx-1 text-faint">/</span>
              <span className="text-fg">This guide</span>
            </nav>
          }
        >
          <p className="mt-6 flex items-center gap-2 text-[12.5px] text-muted">
            <Clock className="size-3.5 text-teal" /> {guide.readMinutes} min read · Updated{' '}
            {new Date(guide.updated).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })}
          </p>
        </PageHero>

        <section className="border-t border-line bg-surface/60 py-16 sm:py-20">
          <Container>
            <div className="mx-auto grid grid-cols-1 max-w-[1040px] gap-10 lg:grid-cols-[minmax(0,1fr)_260px] lg:gap-14">
              <article className="min-w-0">
                <p className="text-[17px] leading-relaxed text-fg">{guide.intro}</p>

                {guide.sections.map((section) => (
                  <div key={section.heading} className="mt-9">
                    <h2 className="text-[23px] font-bold leading-snug text-fg sm:text-[26px]">{section.heading}</h2>
                    {section.paragraphs.map((paragraph) => (
                      <p key={paragraph} className="mt-3 text-[15.5px] leading-relaxed text-muted">
                        {paragraph}
                      </p>
                    ))}
                    {section.bullets && (
                      <ul className="mt-4 flex flex-col gap-2 rounded-card bg-surface-2 p-5 shadow-soft">
                        {section.bullets.map((bullet) => (
                          <li key={bullet} className="flex items-start gap-2.5 text-[14px] leading-relaxed text-fg">
                            <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-teal" />
                            {bullet}
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                ))}

                <div className="mt-10 rounded-card bg-gold-tint/50 p-6 ring-1 ring-gold/20">
                  <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-[#7a5a15]">
                    Take this away
                  </p>
                  <ul className="mt-3 flex flex-col gap-2">
                    {guide.takeaways.map((takeaway) => (
                      <li key={takeaway} className="flex items-start gap-2.5 text-[14px] leading-relaxed text-[#6b4f14]">
                        <Check className="mt-0.5 size-4 shrink-0 text-[#7a5a15]" strokeWidth={3} />
                        {takeaway}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-10 rounded-card bg-navy p-6 text-white sm:p-8">
                  <h2 className="font-display text-[22px] font-bold leading-tight sm:text-[26px]">
                    Want this checked against your own marks and budget?
                  </h2>
                  <p className="mt-2 text-[14.5px] leading-relaxed text-white/70">
                    A 45-minute session covers exactly this — the options, the eligibility, the cost and the order to do
                    them in. ₹99, online, nothing charged until the slot is confirmed.
                  </p>
                  <div className="mt-5 flex flex-col gap-2.5 sm:flex-row">
                    <Button href="/career-clarity" variant="teal" size="lg" className="w-full sm:w-auto">
                      Book the ₹99 session <ArrowRight />
                    </Button>
                    <Button
                      href="/plan-finder"
                      size="lg"
                      className="w-full border border-white/20 bg-white/10 text-white shadow-none hover:bg-white/[0.16] sm:w-auto"
                    >
                      Find my plan
                    </Button>
                  </div>
                </div>
              </article>

              <aside className="lg:sticky lg:top-28 lg:self-start">
                <p className="text-[11.5px] font-semibold uppercase tracking-[0.14em] text-faint">In this guide</p>
                <ul className="mt-3 flex flex-col gap-2 border-l border-line pl-4">
                  {guide.sections.map((section) => (
                    <li key={section.heading} className="text-[13px] leading-snug text-muted">
                      {section.heading}
                    </li>
                  ))}
                </ul>
                {related.length > 0 && (
                  <>
                    <p className="mt-7 text-[11.5px] font-semibold uppercase tracking-[0.14em] text-faint">
                      Read next
                    </p>
                    <ul className="mt-3 flex flex-col gap-2">
                      {related.map((item) => (
                        <li key={item.slug}>
                          <a
                            href={`/guides/${item.slug}`}
                            className="text-[13px] leading-snug text-teal-dark underline decoration-teal/25 underline-offset-2 hover:decoration-teal"
                          >
                            {item.h1}
                          </a>
                        </li>
                      ))}
                    </ul>
                  </>
                )}
                <a
                  href="/career-guidance-kerala"
                  className="mt-7 block text-[13px] leading-snug text-teal-dark underline decoration-teal/25 underline-offset-2 hover:decoration-teal"
                >
                  Career guidance across all 14 districts
                </a>
              </aside>
            </div>
          </Container>
        </section>

        <Faq
          eyebrow="Questions"
          title="Before you act on any of this"
          description="The questions that come up most often after reading a guide."
          items={guide.faq.length >= 3 ? guide.faq : siteFaq.items.slice(0, 4)}
        />
        <section className="border-t border-line py-12">
          <Container>
            <p className="text-[12px] font-semibold uppercase tracking-[0.16em] text-faint">All guides</p>
            <div className="mt-4 flex flex-wrap gap-2">
              {guides.map((item) => (
                <a
                  key={item.slug}
                  href={`/guides/${item.slug}`}
                  className="rounded-full border border-line bg-surface-2 px-3.5 py-1.5 text-[12.5px] font-medium text-muted transition-colors hover:border-teal/30 hover:text-teal-dark"
                >
                  {item.h1}
                </a>
              ))}
            </div>
          </Container>
        </section>
      </main>
      <Footer />
    </>
  )
}

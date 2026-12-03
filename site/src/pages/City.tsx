import { Building2, MapPin } from 'lucide-react'

import { Button } from '../components/Button'
import { Container } from '../components/Container'
import { PageHero } from '../components/PageHero'
import { Reveal } from '../components/Reveal'
import { cities as cityData, cityFaqs } from '../content'
import { Booking } from '../sections/Booking'
import { Cities } from '../sections/Cities'
import { Faq } from '../sections/Faq'
import { Footer } from '../sections/Footer'
import { Nav } from '../sections/Nav'
import { Pricing } from '../sections/Pricing'
import { Steps } from '../sections/Steps'

type City = (typeof cityData.items)[number]

const audiences = [
  {
    title: 'After 10th and 12th',
    body: 'Stream, degree and entrance-route decisions, checked against your marks and what the course actually leads to.',
  },
  {
    title: 'Graduates',
    body: 'Whether to study further, which exam to attempt, and which two skills make the first job realistic.',
  },
  {
    title: 'Working professionals',
    body: 'Switching roles or industries without wasting the years already spent, including a timeline that fits around work.',
  },
]

export function CityPage({ city, others }: { city: City; others: City[] }) {
  return (
    <>
      <Nav />
      <main id="main-content">
        <PageHero
          eyebrow={`Career guidance in ${city.name}`}
          title={`Career counselling in ${city.name} for students, graduates and professionals`}
          description={city.line}
          breadcrumb={
            <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1">
              <a href="/" className="hover:text-fg">
                Home
              </a>
              <span className="mx-1 text-faint">/</span>
              <a href="/career-guidance-kerala" className="hover:text-fg">
                Kerala
              </a>
              <span className="mx-1 text-faint">/</span>
              <span className="text-fg">{city.name}</span>
            </nav>
          }
        >
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button href="/#book" size="lg">
              Book a session from ₹99
            </Button>
            <Button href="/#pricing" variant="secondary" size="lg">
              Compare plans
            </Button>
          </div>
        </PageHero>

        <section className="border-t border-line bg-surface/60 py-16 sm:py-20">
          <Container>
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:gap-14">
              <div>
                <Reveal>
                  <h2 className="text-[27px] font-bold leading-tight text-fg sm:text-[32px]">
                    What career guidance in {city.name} usually comes down to
                  </h2>
                  <p className="mt-4 text-[15.5px] leading-relaxed text-muted">{city.text}</p>
                  <p className="mt-3 text-[15.5px] leading-relaxed text-muted">
                    Sessions are online, so you get the same counsellor and the same written plan without travelling to
                    Kochi or Trivandrum. Most clients in {city.name} book an evening or weekend slot.
                  </p>
                </Reveal>

                <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-3">
                  {audiences.map((audience, i) => (
                    <Reveal key={audience.title} delay={i * 0.07}>
                      <div className="depth h-full rounded-card-sm bg-surface-2 p-5 shadow-soft">
                        <h3 className="text-[14px] font-bold text-fg">{audience.title}</h3>
                        <p className="mt-1.5 text-[13px] leading-relaxed text-muted">{audience.body}</p>
                      </div>
                    </Reveal>
                  ))}
                </div>
              </div>

              <Reveal delay={0.08}>
                <div className="depth rounded-card bg-surface-2 p-6 shadow-soft">
                  <div className="flex items-center gap-2 text-[12px] font-semibold uppercase tracking-[0.14em] text-teal-dark">
                    <Building2 className="size-3.5" /> Where {city.name} works
                  </div>
                  <ul className="mt-4 flex flex-col divide-y divide-line">
                    {city.industries.map((industry) => (
                      <li key={industry} className="py-2.5 text-[13.5px] text-fg first:pt-0">
                        {industry}
                      </li>
                    ))}
                  </ul>

                  <div className="mt-6 flex items-center gap-2 text-[12px] font-semibold uppercase tracking-[0.14em] text-teal-dark">
                    <MapPin className="size-3.5" /> Areas covered
                  </div>
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {city.areas.map((area) => (
                      <span
                        key={area}
                        className="rounded-full border border-line bg-bg px-2.5 py-1 text-[11.5px] font-medium text-muted"
                      >
                        {area}
                      </span>
                    ))}
                  </div>
                  <p className="mt-5 border-t border-line pt-4 text-[12px] leading-relaxed text-faint">
                    Not on the list? Sessions are online, so anyone in {city.name} district can book.
                  </p>
                </div>
              </Reveal>
            </div>
          </Container>
        </section>

        <Steps />
        <Pricing />
        <Faq
          eyebrow="FAQs"
          title={`Career counselling in ${city.name} — questions`}
          description="What people ask before booking a session from this district."
          items={cityFaqs}
        />

        <section className="border-t border-line py-14">
          <Container>
            <p className="text-[12px] font-semibold uppercase tracking-[0.16em] text-faint">
              Career guidance in other districts
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              {others.map((other) => (
                <a
                  key={other.slug}
                  href={`/${other.slug}`}
                  className="rounded-full border border-line bg-surface-2 px-3.5 py-1.5 text-[12.5px] font-medium text-muted transition-colors hover:border-teal/30 hover:text-teal-dark"
                >
                  {other.name}
                </a>
              ))}
            </div>
          </Container>
        </section>

        <Booking />
        <Cities />
      </main>
      <Footer />
    </>
  )
}

import { ArrowRight, MessageCircle } from 'lucide-react'

import { Button } from '../components/Button'
import { Container } from '../components/Container'
import { PageHero } from '../components/PageHero'
import { Reveal } from '../components/Reveal'
import { malayalam, pricing, site } from '../content'
import { Booking } from '../sections/Booking'
import { Faq } from '../sections/Faq'
import { Footer } from '../sections/Footer'
import { Nav } from '../sections/Nav'

export function Malayalam() {
  return (
    <>
      <Nav />
      <main id="main-content">
        <PageHero
          eyebrow={malayalam.eyebrow}
          title={malayalam.title}
          description={malayalam.description}
          breadcrumb={
            <nav aria-label="Breadcrumb" lang="en">
              <a href="/" className="hover:text-fg">
                Home
              </a>
              <span className="mx-2 text-faint">/</span>
              <span className="text-fg">മലയാളം</span>
            </nav>
          }
        >
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button href="#book" size="lg" data-track="malayalam_book">
              സെഷൻ ബുക്ക് ചെയ്യൂ <ArrowRight />
            </Button>
            <Button
              href={site.whatsapp}
              variant="secondary"
              size="lg"
              data-track="malayalam_whatsapp"
              className="w-full sm:w-auto"
            >
              <MessageCircle /> വാട്ട്സ്ആപ്പിൽ ചോദിക്കൂ
            </Button>
          </div>
        </PageHero>

        <section lang="ml" className="border-t border-line bg-surface/60 py-16 sm:py-20">
          <Container>
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              {malayalam.sections.map((section, index) => (
                <Reveal key={section.title} delay={index * 0.06}>
                  <div className="depth h-full rounded-card bg-surface-2 p-6 shadow-soft">
                    <h2 className="text-[19px] font-bold leading-snug text-fg">{section.title}</h2>
                    <p className="mt-2.5 text-[14.5px] leading-relaxed text-muted">{section.body}</p>
                  </div>
                </Reveal>
              ))}
            </div>

            <Reveal delay={0.1}>
              <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
                {pricing.tiers.map((tier) => (
                  <div key={tier.name} className="depth rounded-card bg-surface-2 p-5 shadow-soft">
                    <p className="text-[12px] font-semibold uppercase tracking-[0.12em] text-teal-dark" lang="en">
                      {tier.name}
                    </p>
                    <p className="mt-1 font-display text-[30px] font-extrabold leading-none text-fg" lang="en">
                      ₹{tier.price.toLocaleString('en-IN')}
                    </p>
                    <p className="mt-2 text-[12.5px] leading-relaxed text-muted" lang="en">
                      {tier.description}
                    </p>
                  </div>
                ))}
              </div>
            </Reveal>

            <p className="mt-5 text-[12.5px] leading-relaxed text-faint" lang="en">
              Fees are in INR and include GST. Nothing is charged until the slot is confirmed, and rescheduling is free
              with 12 hours notice.
            </p>
          </Container>
        </section>

        <Faq
          eyebrow="ചോദ്യങ്ങൾ"
          title="മാതാപിതാക്കൾ ചോദിക്കുന്നത്"
          description="സെഷൻ ബുക്ക് ചെയ്യുന്നതിന് മുൻപ് ഉയരുന്ന ചോദ്യങ്ങൾ."
          items={malayalam.faq}
        />

        <Booking />
      </main>
      <Footer />
    </>
  )
}

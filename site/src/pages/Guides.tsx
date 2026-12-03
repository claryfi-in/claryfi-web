import { ArrowRight, Clock } from 'lucide-react'

import { Container } from '../components/Container'
import { PageHero } from '../components/PageHero'
import { Reveal } from '../components/Reveal'
import { guides } from '../content-guides'
import { Footer } from '../sections/Footer'
import { Nav } from '../sections/Nav'

export function Guides() {
  return (
    <>
      <Nav />
      <main id="main-content">
        <PageHero
          eyebrow="Guides"
          title="Career decisions in Kerala, explained properly"
          description="The questions that come before a booking: which stream, which exam, and what the job actually pays. Written to be read once and used for a year."
          breadcrumb={
            <nav aria-label="Breadcrumb">
              <a href="/" className="hover:text-fg">
                Home
              </a>
              <span className="mx-2 text-faint">/</span>
              <span className="text-fg">Guides</span>
            </nav>
          }
        />

        <section className="border-t border-line bg-surface/60 py-16 sm:py-20">
          <Container>
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
              {guides.map((guide, index) => (
                <Reveal key={guide.slug} delay={index * 0.07}>
                  <a
                    href={`/guides/${guide.slug}`}
                    className="depth group flex h-full flex-col rounded-card bg-surface-2 p-6 shadow-soft transition-colors hover:[--depth-edge:rgb(22_134_140/0.36)]"
                  >
                    <p className="flex items-center gap-1.5 text-[11.5px] font-semibold uppercase tracking-[0.14em] text-teal-dark">
                      <Clock className="size-3" /> {guide.readMinutes} min read
                    </p>
                    <h2 className="mt-3 text-[18px] font-bold leading-snug text-fg">{guide.h1}</h2>
                    <p className="mt-2 flex-1 text-[13.5px] leading-relaxed text-muted">{guide.description}</p>
                    <span className="mt-4 inline-flex items-center gap-1.5 text-[13px] font-semibold text-teal-dark">
                      Read the guide <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" />
                    </span>
                  </a>
                </Reveal>
              ))}
            </div>
          </Container>
        </section>
      </main>
      <Footer />
    </>
  )
}

import { ArrowUpRight, MapPin } from 'lucide-react'

import { Container } from '../components/Container'
import { Reveal } from '../components/Reveal'
import { SectionHeading } from '../components/SectionHeading'
import { cities } from '../content'

export function Cities() {
  return (
    <section id="kerala" className="scroll-mt-24 border-t border-line bg-surface/60 py-20 sm:py-28">
      <Container>
        <SectionHeading eyebrow={cities.eyebrow} title={cities.title} description={cities.description} />

        <div className="mt-12 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {cities.items.map((city, i) => (
            <Reveal key={city.slug} delay={(i % 3) * 0.06}>
              <a
                href={`/${city.slug}`}
                className="depth group relative flex h-full flex-col rounded-card bg-surface-2 p-5 shadow-soft transition-transform duration-200 hover:-translate-y-0.5 hover:[--depth-edge:rgb(22_134_140/0.35)]"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-2">
                    <MapPin className="size-3.5 text-teal" />
                    <h3 className="text-[15.5px] font-bold text-fg">{city.short}</h3>
                  </div>
                  <ArrowUpRight className="size-4 shrink-0 text-faint transition-colors group-hover:text-teal" />
                </div>
                <p className="mt-2 text-[13px] leading-relaxed text-muted">{city.line}</p>
              </a>
            </Reveal>
          ))}
          <Reveal delay={0.24}>
            <a
              href="/career-guidance-kerala"
              className="depth group relative flex h-full flex-col justify-center rounded-card bg-navy p-5 text-white shadow-soft transition-transform duration-200 hover:-translate-y-0.5"
            >
              <div className="flex items-center justify-between gap-3">
                <h3 className="text-[15.5px] font-bold">All of Kerala</h3>
                <ArrowUpRight className="size-4 shrink-0 text-white/60 transition-colors group-hover:text-white" />
              </div>
              <p className="mt-2 text-[13px] leading-relaxed text-white/70">
                Online sessions in all 14 districts, plus Gulf and rest-of-India timings.
              </p>
            </a>
          </Reveal>
        </div>
      </Container>
    </section>
  )
}

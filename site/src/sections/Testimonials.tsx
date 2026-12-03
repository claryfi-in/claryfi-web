import { Container } from '../components/Container'
import { Reveal } from '../components/Reveal'
import { SectionHeading } from '../components/SectionHeading'
import { testimonials } from '../content'

function Monogram({ initials, hue }: { initials: string; hue: number }) {
  return (
    <span
      className="round grid size-9 shrink-0 place-items-center text-[12px] font-bold text-white"
      style={{ background: `linear-gradient(140deg, hsl(${hue} 45% 42%), hsl(${hue + 24} 40% 28%))` }}
      aria-hidden
    >
      {initials}
    </span>
  )
}

export function Testimonials() {
  return (
    <section id="stories" className="scroll-mt-24 border-t border-line py-20 sm:py-28">
      <Container>
        <SectionHeading eyebrow={testimonials.eyebrow} title={testimonials.title} />
        <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {testimonials.items.map((item, i) => (
            <Reveal key={item.name} delay={(i % 3) * 0.07} className="h-full">
              <figure className="depth relative flex h-full flex-col justify-between rounded-card bg-surface-2 p-6 shadow-soft">
                <blockquote className="text-pretty text-[14.5px] leading-relaxed text-fg/90">
                  <span className="mr-1 font-display text-[18px] leading-none text-gold/70">“</span>
                  {item.quote}
                </blockquote>
                <figcaption className="mt-6 flex items-center gap-3">
                  <Monogram
                    initials={item.name
                      .split(' ')
                      .map((part) => part[0])
                      .join('')}
                    hue={item.hue}
                  />
                  <div className="min-w-0">
                    <p className="truncate text-[13.5px] font-semibold text-fg">{item.name}</p>
                    <p className="truncate text-[12.5px] text-muted">{item.role}</p>
                  </div>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  )
}

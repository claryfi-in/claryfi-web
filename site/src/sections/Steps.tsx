import { Container } from '../components/Container'
import { Reveal } from '../components/Reveal'
import { SectionHeading } from '../components/SectionHeading'
import { steps } from '../content'

export function Steps() {
  return (
    <section id="how-it-works" className="scroll-mt-24 py-20 sm:py-28">
      <Container>
        <SectionHeading eyebrow={steps.eyebrow} title={steps.title} description={steps.description} />
        <ol className="relative mt-14 grid grid-cols-1 gap-4 md:grid-cols-3">
          <div
            aria-hidden
            className="absolute left-[16%] right-[16%] top-7 hidden h-px bg-gradient-to-r from-transparent via-line-strong to-transparent md:block"
          />
          {steps.items.map((step, i) => (
            <Reveal key={step.title} delay={i * 0.1}>
              <li className="depth relative flex h-full flex-col items-center gap-4 rounded-card bg-surface-2 px-6 py-8 text-center shadow-soft">
                <span className="round grid size-12 place-items-center bg-navy font-display text-[15px] font-extrabold text-white shadow-soft">
                  {i + 1}
                </span>
                <div>
                  <h3 className="text-[17px] font-bold text-fg">{step.title}</h3>
                  <p className="mt-2 text-[14.5px] leading-relaxed text-muted">{step.description}</p>
                </div>
              </li>
            </Reveal>
          ))}
        </ol>
      </Container>
    </section>
  )
}

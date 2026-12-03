import { CalendarCheck, Clock, MessageCircle, Phone } from 'lucide-react'

import { BookingForm } from '../components/BookingForm'
import { Container } from '../components/Container'
import { Reveal } from '../components/Reveal'
import { booking, site } from '../content'

const next = [
  'You submit the form — takes about two minutes.',
  'We confirm a slot on WhatsApp within 24 hours.',
  'You pay after the slot is confirmed, then join the call.',
]

export function Booking() {
  return (
    <section id="book" className="scroll-mt-24 border-t border-line bg-surface/60 py-20 sm:py-28">
      <Container>
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[0.92fr_1.08fr] lg:gap-16">
          <div>
            <Reveal>
              <p className="mb-3.5 text-[12px] font-semibold uppercase tracking-[0.2em] text-teal">{booking.eyebrow}</p>
              <h2 className="text-balance text-[31px] font-bold leading-[1.08] text-fg sm:text-[40px]">
                {booking.title}
              </h2>
              <p className="mt-4 text-[16px] leading-relaxed text-muted">{booking.description}</p>
            </Reveal>

            <Reveal delay={0.08} className="mt-8">
              <ol className="flex flex-col gap-3">
                {next.map((item, i) => (
                  <li key={item} className="flex items-start gap-3 text-[14px] leading-relaxed text-fg">
                    <span className="round mt-0.5 grid size-6 shrink-0 place-items-center bg-teal/12 text-[11px] font-bold text-teal-dark">
                      {i + 1}
                    </span>
                    {item}
                  </li>
                ))}
              </ol>
            </Reveal>

            <Reveal delay={0.14} className="mt-8">
              <div className="flex flex-col gap-2.5">
                <a
                  href={site.whatsapp}
                  className="depth group relative flex items-center gap-3 rounded-control bg-surface-2 px-4 py-3 shadow-soft transition-colors hover:[--depth-edge:rgb(22_134_140/0.3)]"
                >
                  <span className="grid size-9 shrink-0 place-items-center rounded-[11px] bg-[#25D366]/12 text-[#128C4B]">
                    <MessageCircle className="size-4" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-[13.5px] font-semibold text-fg">WhatsApp</span>
                    <span className="block text-[12.5px] text-muted">Fastest way to get a slot</span>
                  </span>
                </a>
                <a
                  href={site.phoneHref}
                  className="depth group relative flex items-center gap-3 rounded-control bg-surface-2 px-4 py-3 shadow-soft transition-colors hover:[--depth-edge:rgb(22_134_140/0.3)]"
                >
                  <span className="grid size-9 shrink-0 place-items-center rounded-[11px] bg-teal/12 text-teal-dark">
                    <Phone className="size-4" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-[13.5px] font-semibold text-fg">{site.phone}</span>
                    <span className="block text-[12.5px] text-muted">Call or leave a message</span>
                  </span>
                </a>
              </div>
              <p className="mt-4 flex items-center gap-2 text-[12.5px] text-muted">
                <Clock className="size-3.5 text-teal" /> Mon–Sat, 9:00 to 20:00 IST
              </p>
            </Reveal>
          </div>

          <Reveal delay={0.06}>
            <div className="depth relative rounded-card bg-surface-2 p-6 shadow-card sm:p-8">
              <div className="mb-6 flex items-center gap-3 border-b border-line pb-4">
                <span className="grid size-9 place-items-center rounded-[11px] bg-navy text-white">
                  <CalendarCheck className="size-4" />
                </span>
                <div>
                  <h3 className="font-display text-[17px] font-bold text-fg">{booking.formTitle}</h3>
                  <p className="text-[12.5px] text-muted">{booking.formNote}</p>
                </div>
              </div>
              <BookingForm />
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  )
}

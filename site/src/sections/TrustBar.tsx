import { Check } from 'lucide-react'

import { Container } from '../components/Container'
import { trust } from '../content'

export function TrustBar() {
  const doubled = [...trust, ...trust]
  return (
    <section aria-label="Why clients choose ClaryFi" className="border-y border-line bg-surface/70 py-4">
      <Container>
        <div className="relative overflow-hidden [mask-image:linear-gradient(to_right,transparent,#000_6%,#000_94%,transparent)]">
          <ul className="flex w-max animate-marquee items-center gap-9 pr-9 hover:[animation-play-state:paused]">
            {doubled.map((item, i) => (
              <li
                key={`${item}-${i}`}
                className="flex items-center gap-2 whitespace-nowrap text-[13px] font-medium text-muted"
                aria-hidden={i >= trust.length}
              >
                <span className="grid size-4 place-items-center rounded-full bg-teal/12 text-teal-dark">
                  <Check className="size-2.5" strokeWidth={3} />
                </span>
                {item}
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  )
}

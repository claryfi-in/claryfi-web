import type { ReactNode } from 'react'

import { Aurora } from '../components/Aurora'
import { Container } from '../components/Container'

// Shared hero for inner pages (city landing pages, booking, legal).
export function PageHero({
  eyebrow,
  title,
  description,
  breadcrumb,
  children,
}: {
  eyebrow: string
  title: string
  description: string
  breadcrumb?: ReactNode
  children?: ReactNode
}) {
  return (
    <section className="relative overflow-hidden pb-12 pt-28 sm:pb-16 sm:pt-36">
      <Aurora intensity={0.7} />
      <div aria-hidden className="grid-lines absolute inset-x-0 top-0 h-[420px]" />
      <div aria-hidden className="noise pointer-events-none absolute inset-0" />
      <Container className="relative">
        {breadcrumb && <div className="mb-5 text-[12.5px] font-medium text-muted">{breadcrumb}</div>}
        <div className="max-w-[720px]">
          <p className="text-[12px] font-semibold uppercase tracking-[0.2em] text-teal">{eyebrow}</p>
          <h1 className="mt-3 text-balance text-[33px] font-extrabold leading-[1.05] text-fg sm:text-[46px]">
            {title}
          </h1>
          <p className="mt-4 text-pretty text-[16px] leading-relaxed text-muted sm:text-[17.5px]">{description}</p>
        </div>
        {children}
      </Container>
    </section>
  )
}

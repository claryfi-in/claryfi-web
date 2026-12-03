import { cx } from '../lib/cx'
import { Reveal } from './Reveal'

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'center',
  className,
  as = 'h2',
}: {
  eyebrow?: string
  title: string
  description?: string
  align?: 'center' | 'left'
  className?: string
  as?: 'h1' | 'h2'
}) {
  const Heading = as
  return (
    <Reveal className={cx('max-w-2xl', align === 'center' && 'mx-auto text-center', className)}>
      {eyebrow && (
        <p className="mb-3.5 text-[12px] font-semibold uppercase tracking-[0.2em] text-teal">{eyebrow}</p>
      )}
      <Heading className="text-balance text-[31px] font-bold leading-[1.08] text-fg sm:text-[42px]">{title}</Heading>
      {description && (
        <p className="mt-4 text-pretty text-[16px] leading-relaxed text-muted sm:text-[17px]">{description}</p>
      )}
    </Reveal>
  )
}

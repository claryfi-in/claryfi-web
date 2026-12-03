import { Check, Info, Minus } from 'lucide-react'
import { Fragment } from 'react'

import { Button } from '../components/Button'
import { Container } from '../components/Container'
import { Reveal } from '../components/Reveal'
import { SectionHeading } from '../components/SectionHeading'
import { pricing } from '../content'
import { cx } from '../lib/cx'

function priceLabel(value: number) {
  return `₹${value.toLocaleString('en-IN')}`
}

export function Pricing() {
  return (
    <section id="pricing" className="scroll-mt-24 border-t border-line bg-surface/60 py-20 sm:py-28">
      <Container>
        <SectionHeading eyebrow={pricing.eyebrow} title={pricing.title} description={pricing.description} />

        <div className="mt-12 grid items-stretch gap-4 lg:grid-cols-3">
          {pricing.tiers.map((tier, i) => (
            <Reveal key={tier.name} delay={i * 0.08} className="h-full">
              <article
                className={cx(
                  'relative flex h-full flex-col rounded-card p-7',
                  tier.popular
                    ? 'bg-navy text-white shadow-card'
                    : 'depth bg-surface-2 text-fg shadow-soft',
                )}
              >
                {tier.popular && (
                  <>
                    <div
                      aria-hidden
                      className="pointer-events-none absolute inset-0 overflow-hidden rounded-card opacity-40"
                      style={{
                        backgroundImage:
                          'radial-gradient(120% 70% at 90% 0%, rgb(22 134 140 / 0.55), transparent 60%)',
                      }}
                    />
                    <span className="absolute right-6 top-6 rounded-full bg-white/12 px-2.5 py-1 text-[10.5px] font-semibold uppercase tracking-[0.12em] text-white">
                      Most chosen
                    </span>
                  </>
                )}

                <div className="relative">
                  <h3 className={cx('text-[17px] font-bold', tier.popular ? 'text-white' : 'text-fg')}>{tier.name}</h3>
                  <p className={cx('mt-2 min-h-[42px] text-[13.5px] leading-snug', tier.popular ? 'text-white/70' : 'text-muted')}>
                    {tier.description}
                  </p>

                  <div className="mt-5 flex items-baseline gap-2">
                    <span
                      className={cx(
                        'font-display text-[42px] font-extrabold leading-none tracking-[-0.03em] tabular-nums',
                        tier.popular ? 'text-white' : 'text-fg',
                      )}
                    >
                      {priceLabel(tier.price)}
                    </span>
                    <span className={cx('text-[12px]', tier.popular ? 'text-white/60' : 'text-faint')}>
                      {tier.priceNote}
                    </span>
                  </div>

                  <Button
                    href={tier.href}
                    variant={tier.popular ? 'teal' : 'secondary'}
                    className="mt-6 w-full"
                  >
                    {tier.cta}
                  </Button>

                  <ul
                    className={cx(
                      'mt-6 flex flex-col gap-2.5 border-t pt-6',
                      tier.popular ? 'border-white/12' : 'border-line',
                    )}
                  >
                    {tier.features.map((feature) => (
                      <li
                        key={feature}
                        className={cx(
                          'flex items-start gap-2.5 text-[13.5px] leading-snug',
                          tier.popular ? 'text-white/85' : 'text-muted',
                        )}
                      >
                        <span
                          className={cx(
                            'mt-0.5 grid size-4 shrink-0 place-items-center rounded-full',
                            tier.popular ? 'bg-teal text-white' : 'bg-teal/12 text-teal-dark',
                          )}
                        >
                          <Check className="size-2.5" strokeWidth={3.5} />
                        </span>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        {/* Comparison */}
        <Reveal className="mt-14">
          <h3 className="text-[19px] font-bold text-fg">{pricing.compare.title}</h3>
          <p className="mt-2 text-[12px] text-faint sm:hidden">Swipe the table sideways to compare all three plans →</p>
          <div className="mt-4 overflow-x-auto rounded-card bg-surface-2 shadow-soft [scrollbar-width:thin]">
            <table className="w-full min-w-[560px] border-collapse text-left">
              <thead>
                <tr className="border-b border-line">
                  <th scope="col" className="px-5 py-4 text-[12px] font-semibold uppercase tracking-[0.12em] text-faint">
                    Included
                  </th>
                  {pricing.tiers.map((tier) => (
                    <th
                      key={tier.name}
                      scope="col"
                      className={cx(
                        'px-4 py-4 text-center text-[12.5px] font-bold',
                        tier.popular ? 'text-teal-dark' : 'text-fg',
                      )}
                    >
                      {tier.name}
                      <span className="mt-0.5 block text-[11px] font-medium text-faint">{priceLabel(tier.price)}</span>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {pricing.compare.groups.map((group) => (
                  <Fragment key={group.title}>
                    <tr className="bg-bg/60">
                      <th
                        colSpan={4}
                        scope="colgroup"
                        className="px-5 py-2 text-left text-[11px] font-semibold uppercase tracking-[0.14em] text-muted"
                      >
                        {group.title}
                      </th>
                    </tr>
                    {group.rows.map((row) => (
                      <tr key={row.label} className="border-b border-line/70 last:border-0">
                        <th scope="row" className="px-5 py-3 text-left text-[13.5px] font-normal text-fg">
                          {row.label}
                        </th>
                        {row.values.map((value, i) => (
                          <td key={i} className="px-4 py-3 text-center text-[13px] text-muted">
                            {typeof value === 'boolean' ? (
                              value ? (
                                <Check className="mx-auto size-4 text-teal" strokeWidth={2.6} aria-label="Included" />
                              ) : (
                                <Minus className="mx-auto size-4 text-faint/60" aria-label="Not included" />
                              )
                            ) : (
                              value
                            )}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </Fragment>
                ))}
              </tbody>
            </table>
          </div>
        </Reveal>

        {/* Add-ons */}
        <div className="mt-10 grid gap-4 lg:grid-cols-[1.15fr_0.85fr]">
          <Reveal>
            <div className="depth h-full rounded-card bg-surface-2 p-6 shadow-soft">
              <h3 className="text-[15px] font-bold text-fg">{pricing.addOns.title}</h3>
              <ul className="mt-4 flex flex-col divide-y divide-line">
                {pricing.addOns.items.map((item) => (
                  <li key={item.name} className="flex items-start justify-between gap-4 py-3 first:pt-0 last:pb-0">
                    <div>
                      <p className="text-[13.5px] font-semibold text-fg">{item.name}</p>
                      <p className="mt-0.5 text-[12.5px] leading-snug text-muted">{item.note}</p>
                    </div>
                    <span className="shrink-0 text-[13.5px] font-bold tabular-nums text-teal-dark">{item.price}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <div className="depth h-full rounded-card bg-gold-tint/50 p-6 shadow-soft [--depth-edge:rgb(185_132_34/0.28)]">
              <div className="flex items-center gap-2 text-[12px] font-semibold uppercase tracking-[0.12em] text-[#7a5a15]">
                <Info className="size-3.5" /> Before you pay
              </div>
              <ul className="mt-4 flex flex-col gap-2.5">
                {pricing.notes.map((note) => (
                  <li key={note} className="flex gap-2.5 text-[13px] leading-relaxed text-[#6b4f14]">
                    <span className="mt-1.5 size-1 shrink-0 rounded-full bg-gold" />
                    {note}
                  </li>
                ))}
              </ul>
              <p className="mt-4 border-t border-gold/20 pt-3 text-[12px] leading-relaxed text-[#7a5a15]/80">
                {pricing.anchor}
              </p>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  )
}

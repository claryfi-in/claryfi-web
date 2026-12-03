import { AlertCircle, ArrowRight, Check, Loader2, MessageCircle } from 'lucide-react'
import { useRef, useState, type FormEvent } from 'react'

import { Button } from './Button'
import { booking, site } from '../content'
import { track } from '../lib/analytics'
import {
  flushPendingLeads,
  submitLead,
  validateLead,
  whatsappLeadUrl,
  type FieldErrors,
  type Lead,
  type LeadDraft,
  type PlanId,
} from '../lib/leads'
import { cx } from '../lib/cx'

type State = 'idle' | 'sending' | 'sent' | 'handoff'

const fieldClass =
  'depth relative h-12 w-full rounded-control bg-surface-2 px-4 text-[15px] text-fg shadow-soft placeholder:text-faint focus:outline-none focus:[--depth-edge:rgb(22_134_140/0.55)]'
const invalidClass = '[--depth-edge:rgb(180_67_47/0.6)] bg-[#fdf3f0]'
const labelClass = 'mb-2 block text-[13px] font-semibold text-fg'
const errorClass = 'mt-1.5 text-[12.5px] font-medium text-[#b4432f]'

const plans: { id: PlanId; label: string }[] = [
  { id: 'clarity', label: booking.plans[0] },
  { id: 'blueprint', label: booking.plans[1] },
  { id: 'launch', label: booking.plans[2] },
  { id: 'unsure', label: booking.plans[3] },
]

const emptyDraft: LeadDraft = {
  name: '',
  phone: '',
  email: '',
  plan: booking.plans[1],
  planId: 'blueprint',
  status: '',
  message: '',
}

export function BookingForm({ presetPlan }: { presetPlan?: PlanId }) {
  const [state, setState] = useState<State>('idle')
  const [errors, setErrors] = useState<FieldErrors>({})
  const [draft, setDraft] = useState<LeadDraft>(() => {
    const match = plans.find((plan) => plan.id === presetPlan) ?? plans.find((plan) => plan.id === 'blueprint')!
    return { ...emptyDraft, planId: match.id, plan: match.label }
  })
  const [submitted, setSubmitted] = useState<Lead | null>(null)
  const started = useRef(false)
  const formRef = useRef<HTMLFormElement>(null)

  function set<K extends keyof LeadDraft>(key: K, value: LeadDraft[K]) {
    if (!started.current) {
      started.current = true
      track('form_start', { form: 'booking' })
    }
    setDraft((current) => ({ ...current, [key]: value }))
    if (errors[key]) setErrors((current) => ({ ...current, [key]: undefined }))
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (state === 'sending') return

    // Honeypot: a real person never fills a field they cannot see.
    const honeypot = new FormData(event.currentTarget).get('company')
    if (typeof honeypot === 'string' && honeypot.trim() !== '') {
      track('lead_blocked', { reason: 'honeypot' })
      return
    }

    const result = validateLead(draft)
    if (!result.ok) {
      setErrors(result.errors)
      const first = Object.keys(result.errors)[0]
      const target = formRef.current?.querySelector<HTMLElement>(`[name="${first}"]`)
      target?.focus()
      track('lead_invalid', { reason: first })
      return
    }

    setErrors({})
    setState('sending')
    const outcome = await submitLead(result.lead)
    setSubmitted(outcome.lead)
    setState(outcome.status === 'sent' ? 'sent' : 'handoff')
    track(outcome.status === 'sent' ? 'lead_submit' : 'lead_handoff', {
      form: 'booking',
      plan: outcome.lead.planId,
      district: outcome.lead.city ?? 'unknown',
      source: outcome.lead.source,
      transport: outcome.status === 'sent' ? 'endpoint' : 'whatsapp',
      duplicate: outcome.status === 'duplicate',
    })
    if (outcome.status === 'sent') {
      void flushPendingLeads()
      setDraft((current) => ({ ...emptyDraft, planId: current.planId, plan: current.plan }))
    }
  }

  if (state === 'sent' || state === 'handoff') {
    const lead = submitted
    const needsWhatsApp = state === 'handoff'
    return (
      <div className="flex flex-col items-start gap-3 rounded-[18px] bg-teal-tint/70 p-6 ring-1 ring-teal/20">
        <span className="grid size-10 place-items-center rounded-full bg-teal text-white">
          <Check className="size-5" strokeWidth={3} />
        </span>
        <p className="text-[17px] font-semibold text-fg">
          {needsWhatsApp ? 'One tap left — send it on WhatsApp' : 'Request received'}
        </p>
        <p className="text-[14px] leading-relaxed text-muted">
          {needsWhatsApp
            ? 'Your details are filled in the message below. Tapping send puts them straight in our WhatsApp, with nothing to retype.'
            : booking.success}
        </p>

        {lead && needsWhatsApp && (
          <div className="w-full rounded-[12px] border border-line bg-white/70 p-3 text-[12.5px] leading-relaxed text-muted">
            <p className="font-semibold text-fg">{lead.name}</p>
            <p>{lead.phone}</p>
            <p>{lead.plan}</p>
            {lead.message && <p className="mt-1">{lead.message}</p>}
          </div>
        )}

        {lead && (
          <Button
            href={whatsappLeadUrl(lead)}
            variant="teal"
            size="md"
            className="mt-1 w-full sm:w-auto"
            data-track="whatsapp_lead_handoff"
          >
            <MessageCircle /> {needsWhatsApp ? 'Send on WhatsApp' : 'Message us on WhatsApp'}
          </Button>
        )}

        <p className="text-[12px] leading-relaxed text-faint">
          {needsWhatsApp
            ? 'Prefer a call? ' + site.phone + ' · Mon–Sat, 9:00–20:00 IST.'
            : 'We reply within 24 hours, usually much sooner.'}
        </p>
      </div>
    )
  }

  return (
    <form ref={formRef} onSubmit={submit} noValidate className="flex flex-col gap-4">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label className={labelClass} htmlFor="name">
            Full name
          </label>
          <input
            id="name"
            name="name"
            type="text"
            autoComplete="name"
            placeholder="Your name"
            value={draft.name}
            onChange={(event) => set('name', event.target.value)}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? 'name-error' : undefined}
            className={cx(fieldClass, errors.name && invalidClass)}
          />
          {errors.name && (
            <p id="name-error" role="alert" className={errorClass}>
              {errors.name}
            </p>
          )}
        </div>
        <div>
          <label className={labelClass} htmlFor="phone">
            WhatsApp number
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            inputMode="tel"
            placeholder="+91"
            value={draft.phone}
            onChange={(event) => set('phone', event.target.value)}
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={errors.phone ? 'phone-error' : undefined}
            className={cx(fieldClass, errors.phone && invalidClass)}
          />
          {errors.phone && (
            <p id="phone-error" role="alert" className={errorClass}>
              {errors.phone}
            </p>
          )}
        </div>
      </div>

      <div>
        <label className={labelClass} htmlFor="email">
          Email
        </label>
        <input
          id="email"
          name="email"
          type="email"
          autoComplete="email"
          placeholder="you@example.com"
          value={draft.email}
          onChange={(event) => set('email', event.target.value)}
          aria-invalid={Boolean(errors.email)}
          aria-describedby={errors.email ? 'email-error' : undefined}
          className={cx(fieldClass, errors.email && invalidClass)}
        />
        {errors.email && (
          <p id="email-error" role="alert" className={errorClass}>
            {errors.email}
          </p>
        )}
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label className={labelClass} htmlFor="plan">
            Plan
          </label>
          <select
            id="plan"
            name="plan"
            value={draft.planId}
            onChange={(event) => {
              const next = plans.find((plan) => plan.id === event.target.value) ?? plans[3]
              set('planId', next.id)
              set('plan', next.label)
              track('plan_select', { plan: next.id, where: 'booking_form' })
            }}
            className={fieldClass}
          >
            {plans.map((plan) => (
              <option key={plan.id} value={plan.id}>
                {plan.label}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className={labelClass} htmlFor="status">
            You are
          </label>
          <select
            id="status"
            name="status"
            value={draft.status}
            onChange={(event) => set('status', event.target.value)}
            aria-invalid={Boolean(errors.status)}
            aria-describedby={errors.status ? 'status-error' : undefined}
            className={cx(fieldClass, errors.status && invalidClass)}
          >
            <option value="" disabled>
              Select one
            </option>
            {booking.statuses.map((status) => (
              <option key={status} value={status}>
                {status}
              </option>
            ))}
          </select>
          {errors.status && (
            <p id="status-error" role="alert" className={errorClass}>
              {errors.status}
            </p>
          )}
        </div>
      </div>

      <div>
        <label className={labelClass} htmlFor="message">
          What are you deciding? <span className="font-normal text-faint">(optional)</span>
        </label>
        <textarea
          id="message"
          name="message"
          rows={3}
          value={draft.message}
          onChange={(event) => set('message', event.target.value)}
          placeholder="Marks, subjects, current job, or the decision you are stuck on."
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? 'message-error' : undefined}
          className={cx(
            'depth relative w-full rounded-control bg-surface-2 px-4 py-3 text-[15px] text-fg shadow-soft placeholder:text-faint focus:outline-none focus:[--depth-edge:rgb(22_134_140/0.55)]',
            errors.message && invalidClass,
          )}
        />
        {errors.message && (
          <p id="message-error" role="alert" className={errorClass}>
            {errors.message}
          </p>
        )}
      </div>

      {/* Bots fill this; people never see it. */}
      <div aria-hidden className="absolute -left-[9999px] top-auto h-px w-px overflow-hidden">
        <label htmlFor="company">Company</label>
        <input id="company" name="company" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <p className="text-[12.5px] leading-relaxed text-muted">
        By submitting you agree to our{' '}
        <a
          href="/privacy"
          className="font-medium text-teal-dark underline decoration-teal/30 underline-offset-2 hover:decoration-teal"
        >
          privacy policy
        </a>{' '}
        and{' '}
        <a
          href="/terms"
          className="font-medium text-teal-dark underline decoration-teal/30 underline-offset-2 hover:decoration-teal"
        >
          terms
        </a>
        . We never sell your details.
      </p>

      {errors.form && (
        <p role="alert" className="flex items-start gap-2 rounded-[12px] bg-[#fdf3f0] p-3 text-[13px] text-[#8f3526]">
          <AlertCircle className="mt-0.5 size-4 shrink-0" /> {errors.form}
        </p>
      )}

      <Button type="submit" size="lg" disabled={state === 'sending'} className="w-full" data-track="book_submit">
        {state === 'sending' ? (
          <>
            <Loader2 className="animate-spin" /> Sending
          </>
        ) : (
          <>
            Request my slot <ArrowRight />
          </>
        )}
      </Button>
      <p className="text-center text-[12.5px] text-faint">{booking.formNote} Nothing is charged now.</p>
    </form>
  )
}

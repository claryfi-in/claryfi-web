import { ArrowRight, Check, Loader2 } from 'lucide-react'
import { useState, type FormEvent } from 'react'

import { Button } from './Button'
import { booking, site } from '../content'

type State = 'idle' | 'sending' | 'done' | 'error'

const fieldClass =
  'depth relative h-12 w-full rounded-control bg-surface-2 px-4 text-[15px] text-fg shadow-soft placeholder:text-faint focus:outline-none focus:[--depth-edge:rgb(22_134_140/0.55)]'
const labelClass = 'mb-2 block text-[13px] font-semibold text-fg'

export function BookingForm({ presetPlan }: { presetPlan?: string }) {
  const [state, setState] = useState<State>('idle')

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = event.currentTarget
    setState('sending')
    try {
      // Existing ClaryFi lead sheet (Google Apps Script), unchanged so leads
      // keep landing where they already do.
      const response = await fetch(site.leadEndpoint, { method: 'POST', body: new FormData(form) })
      if (!response.ok) throw new Error('Lead endpoint rejected the request.')
      setState('done')
      form.reset()
    } catch {
      setState('error')
    }
  }

  if (state === 'done') {
    return (
      <div className="flex flex-col items-start gap-3 rounded-[18px] bg-teal-tint/70 p-6 ring-1 ring-teal/20">
        <span className="grid size-10 place-items-center rounded-full bg-teal text-white">
          <Check className="size-5" strokeWidth={3} />
        </span>
        <p className="text-[17px] font-semibold text-fg">Request received</p>
        <p className="text-[14px] leading-relaxed text-muted">{booking.success}</p>
        <Button href={site.whatsappSession} variant="teal" size="md" className="mt-1">
          Message us on WhatsApp
        </Button>
      </div>
    )
  }

  return (
    <form onSubmit={submit} className="flex flex-col gap-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className={labelClass} htmlFor="name">
            Full name
          </label>
          <input id="name" name="name" type="text" required autoComplete="name" placeholder="Your name" className={fieldClass} />
        </div>
        <div>
          <label className={labelClass} htmlFor="phone">
            WhatsApp number
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            required
            autoComplete="tel"
            inputMode="tel"
            placeholder="+91"
            className={fieldClass}
          />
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
          required
          autoComplete="email"
          placeholder="you@example.com"
          className={fieldClass}
        />
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className={labelClass} htmlFor="plan">
            Plan
          </label>
          <select id="plan" name="plan" defaultValue={presetPlan ?? booking.plans[1]} className={fieldClass}>
            {booking.plans.map((plan) => (
              <option key={plan} value={plan}>
                {plan}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className={labelClass} htmlFor="status">
            You are
          </label>
          <select id="status" name="status" defaultValue="" required className={fieldClass}>
            <option value="" disabled>
              Select one
            </option>
            {booking.statuses.map((status) => (
              <option key={status} value={status}>
                {status}
              </option>
            ))}
          </select>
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
          placeholder="Marks, subjects, current job, or the decision you are stuck on."
          className="depth relative w-full rounded-control bg-surface-2 px-4 py-3 text-[15px] text-fg shadow-soft placeholder:text-faint focus:outline-none focus:[--depth-edge:rgb(22_134_140/0.55)]"
        />
      </div>

      <p className="text-[12.5px] leading-relaxed text-muted">
        By submitting you agree to our{' '}
        <a href="/privacy" className="font-medium text-teal-dark underline decoration-teal/30 underline-offset-2 hover:decoration-teal">
          privacy policy
        </a>{' '}
        and{' '}
        <a href="/terms" className="font-medium text-teal-dark underline decoration-teal/30 underline-offset-2 hover:decoration-teal">
          terms
        </a>
        . We never sell your details.
      </p>

      <Button type="submit" size="lg" disabled={state === 'sending'} className="w-full">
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
      {state === 'error' && <p className="text-[13px] text-[#b4432f]">{booking.error}</p>}
    </form>
  )
}

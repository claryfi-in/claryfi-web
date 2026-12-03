// Lead capture.
//
// This replaces the single `fetch(AppsScript)` call the old form made. It keeps
// the same job — get a name, a number and a decision into ClaryFi's hands — but
// does it in a way that cannot silently lose a lead:
//
//   1. validate and normalise locally (phone → +91 E.164-ish, email, required)
//   2. de-duplicate: the same number twice in half an hour is one lead
//   3. POST JSON to the configured endpoint with a timeout
//   4. if there is no endpoint, or the request fails, queue the lead in
//      localStorage and hand it to WhatsApp in one tap, prefilled
//   5. retry the queue on the next page load
//
// The endpoint is `VITE_LEAD_ENDPOINT`: any HTTPS URL that accepts a JSON POST
// (a Cloudflare Worker, Apps Script, or a form service). With it unset the site
// still captures every lead through WhatsApp, which is the channel ClaryFi
// already answers on.

export type PlanId = 'clarity' | 'blueprint' | 'launch' | 'unsure'

export type LeadDraft = {
  name: string
  phone: string
  email: string
  plan: string
  planId: PlanId
  status: string
  message: string
}

export type Lead = LeadDraft & {
  id: string
  submittedAt: string
  page: string
  city: string | null
  referrer: string
  utm: Record<string, string>
  source: string
  transport: 'endpoint' | 'whatsapp'
}

export type FieldErrors = Partial<Record<keyof LeadDraft | 'form', string>>

const PENDING_KEY = 'claryfi:leads:pending'
const SENT_KEY = 'claryfi:leads:sent'
const DEDUPE_WINDOW_MS = 30 * 60 * 1000
const REQUEST_TIMEOUT_MS = 12_000

function env(name: string): string | undefined {
  const meta = import.meta as unknown as { env?: Record<string, string | undefined> }
  return meta.env?.[name]
}

export function leadEndpoint(): string {
  return (env('VITE_LEAD_ENDPOINT') ?? '').trim()
}

export function leadFallbackWhatsApp(): string {
  const meta = import.meta as unknown as { env?: Record<string, string | undefined> }
  return (meta.env?.VITE_LEAD_WHATSAPP ?? 'https://wa.me/917510623028').trim()
}

function storage(): Storage | null {
  try {
    return typeof window === 'undefined' ? null : window.localStorage
  } catch {
    return null
  }
}

function readJson<T>(key: string, fallback: T): T {
  const store = storage()
  if (!store) return fallback
  try {
    const raw = store.getItem(key)
    return raw ? (JSON.parse(raw) as T) : fallback
  } catch {
    return fallback
  }
}

function writeJson(key: string, value: unknown) {
  const store = storage()
  if (!store) return
  try {
    store.setItem(key, JSON.stringify(value))
  } catch {
    // Storage full or blocked (private mode). The WhatsApp handoff still works.
  }
}

export function normalisePhone(input: string): string | null {
  const digits = input.replace(/\D/g, '')
  if (digits.length === 10 && /^[6-9]/.test(digits)) return `+91${digits}`
  if (digits.length === 11 && digits.startsWith('0') && /^[6-9]/.test(digits.slice(1))) {
    return `+91${digits.slice(1)}`
  }
  if (digits.length === 12 && digits.startsWith('91') && /^[6-9]/.test(digits.slice(2))) {
    return `+${digits}`
  }
  if (digits.length >= 11 && digits.length <= 15) return `+${digits}`
  return null
}

function normaliseEmail(input: string): string | null {
  const value = input.trim().toLowerCase()
  return /^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i.test(value) ? value : null
}

function uid(): string {
  if (typeof crypto !== 'undefined' && 'randomUUID' in crypto) return crypto.randomUUID()
  return `lead_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 8)}`
}

function utmParams(): Record<string, string> {
  if (typeof window === 'undefined') return {}
  const params = new URLSearchParams(window.location.search)
  const out: Record<string, string> = {}
  for (const key of ['utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content', 'gclid', 'fbclid']) {
    const value = params.get(key)
    if (value) out[key] = value.slice(0, 120)
  }
  return out
}

function pageContext() {
  if (typeof window === 'undefined') {
    return { page: '/', city: null, referrer: '', source: 'server' }
  }
  const path = window.location.pathname.replace(/\/+$/, '') || '/'
  const cityMatch = path.match(/^\/career-guidance-([a-z-]+)$/)
  return {
    page: path,
    city: cityMatch ? cityMatch[1] : null,
    referrer: document.referrer ? document.referrer.slice(0, 300) : '',
    source: cityMatch ? `city:${cityMatch[1]}` : path === '/' ? 'home' : path.slice(1),
  }
}

export type ValidationResult =
  | { ok: true; lead: Lead }
  | { ok: false; errors: FieldErrors }

export function validateLead(draft: LeadDraft): ValidationResult {
  const errors: FieldErrors = {}
  const name = draft.name.trim().replace(/\s+/g, ' ')
  const phone = normalisePhone(draft.phone)
  const email = normaliseEmail(draft.email)

  if (name.length < 2) errors.name = 'Please enter the name we should call you by.'
  else if (name.length > 80) errors.name = 'That name is too long.'

  if (!draft.phone.trim()) errors.phone = 'We confirm slots on WhatsApp, so we need a number.'
  else if (!phone) errors.phone = 'Enter a 10-digit Indian mobile number, or the full number with country code.'

  if (!draft.email.trim()) errors.email = 'We send the roadmap and reminders by email.'
  else if (!email) errors.email = 'That email address does not look complete.'

  if (!draft.status.trim()) errors.status = 'Tell us which of these fits you.'

  if (draft.message.length > 1200) errors.message = 'Please keep this under 1,200 characters.'

  if (Object.keys(errors).length > 0) return { ok: false, errors }

  const context = pageContext()
  return {
    ok: true,
    lead: {
      ...draft,
      name,
      phone: phone as string,
      email: email as string,
      message: draft.message.trim(),
      id: uid(),
      submittedAt: new Date().toISOString(),
      utm: utmParams(),
      transport: leadEndpoint() ? 'endpoint' : 'whatsapp',
      ...context,
    },
  }
}

type SentRecord = { phone: string; at: number }

export function recentlySubmitted(phone: string): boolean {
  const digits = phone.replace(/\D/g, '').slice(-10)
  const records = readJson<SentRecord[]>(SENT_KEY, [])
  const now = Date.now()
  return records.some((record) => record.phone === digits && now - record.at < DEDUPE_WINDOW_MS)
}

function rememberSubmission(lead: Lead) {
  const digits = lead.phone.replace(/\D/g, '').slice(-10)
  const records = readJson<SentRecord[]>(SENT_KEY, []).filter((record) => Date.now() - record.at < DEDUPE_WINDOW_MS)
  writeJson(SENT_KEY, [...records, { phone: digits, at: Date.now() }])
}

export function queueLead(lead: Lead) {
  const pending = readJson<Lead[]>(PENDING_KEY, [])
  if (pending.some((item) => item.id === lead.id)) return
  writeJson(PENDING_KEY, [...pending.slice(-19), lead])
}

export function pendingLeads(): Lead[] {
  return readJson<Lead[]>(PENDING_KEY, [])
}

function removeFromQueue(id: string) {
  writeJson(
    PENDING_KEY,
    readJson<Lead[]>(PENDING_KEY, []).filter((item) => item.id !== id),
  )
}

async function postLead(endpoint: string, lead: Lead): Promise<boolean> {
  const controller = new AbortController()
  const timer = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS)
  try {
    const response = await fetch(endpoint, {
      method: 'POST',
      headers: { 'content-type': 'application/json', accept: 'application/json' },
      body: JSON.stringify({ type: 'lead', ...lead }),
      signal: controller.signal,
      // The endpoint may live on another origin; no credentials are sent.
      credentials: 'omit',
      keepalive: true,
    })
    return response.ok
  } catch {
    return false
  } finally {
    clearTimeout(timer)
  }
}

export type SubmitOutcome = { status: 'sent' | 'queued' | 'duplicate'; lead: Lead }

export async function submitLead(lead: Lead): Promise<SubmitOutcome> {
  if (recentlySubmitted(lead.phone)) {
    rememberSubmission(lead)
    return { status: 'duplicate', lead }
  }

  const endpoint = leadEndpoint()
  if (endpoint) {
    const ok = await postLead(endpoint, lead)
    if (ok) {
      rememberSubmission(lead)
      removeFromQueue(lead.id)
      return { status: 'sent', lead }
    }
  }

  queueLead(lead)
  rememberSubmission(lead)
  return { status: 'queued', lead }
}

export async function flushPendingLeads(): Promise<number> {
  const endpoint = leadEndpoint()
  if (!endpoint) return 0
  const pending = pendingLeads()
  let sent = 0
  for (const lead of pending) {
    if (await postLead(endpoint, lead)) {
      removeFromQueue(lead.id)
      sent += 1
    }
  }
  return sent
}

export function whatsappLeadUrl(lead: Lead): string {
  const base = leadFallbackWhatsApp()
  const lines = [
    `Hi ClaryFi, I'd like to book a session.`,
    ``,
    `Name: ${lead.name}`,
    `Plan: ${lead.plan}`,
    `You are: ${lead.status}`,
    lead.message ? `Deciding: ${lead.message}` : '',
    `Phone: ${lead.phone}`,
    `Email: ${lead.email}`,
    `Page: ${lead.page}`,
    lead.city ? `District: ${lead.city}` : '',
    Object.keys(lead.utm).length > 0
      ? `Source: ${Object.entries(lead.utm)
          .map(([key, value]) => `${key}=${value}`)
          .join('&')}`
      : '',
    `Ref: ${lead.id.slice(0, 8)}`,
  ].filter(Boolean)
  return `${base}?text=${encodeURIComponent(lines.join('\n'))}`
}

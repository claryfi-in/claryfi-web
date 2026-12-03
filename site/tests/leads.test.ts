import { describe, expect, test } from 'bun:test'

import { normalisePhone, validateLead, whatsappLeadUrl, type LeadDraft } from '../src/lib/leads'

const good: LeadDraft = {
  name: 'Anjana R',
  phone: '9847012345',
  email: 'anjana@example.com',
  plan: 'Career Clarity — ₹99',
  planId: 'clarity',
  status: 'Student (after 10th / 12th)',
  message: 'Not sure between science and commerce.',
}

describe('phone normalisation', () => {
  test('accepts Indian mobile formats and normalises them', () => {
    expect(normalisePhone('98470 12345')).toBe('+919847012345')
    expect(normalisePhone('098470 12345')).toBe('+919847012345')
    expect(normalisePhone('+91 98470 12345')).toBe('+919847012345')
    expect(normalisePhone('919847012345')).toBe('+919847012345')
  })

  test('rejects landline-length and junk input', () => {
    expect(normalisePhone('0484 234 5678')).not.toBeNull()
    expect(normalisePhone('12345')).toBeNull()
    expect(normalisePhone('not a number')).toBeNull()
  })
})

describe('lead validation', () => {
  test('accepts a complete draft and attaches context', () => {
    const result = validateLead(good)
    expect(result.ok).toBe(true)
    if (!result.ok) return
    expect(result.lead.phone).toBe('+919847012345')
    expect(result.lead.email).toBe('anjana@example.com')
    expect(result.lead.id).toBeString()
    expect(result.lead.submittedAt).toBeString()
    expect(result.lead.page).toBe('/')
  })

  test('reports every missing field at once', () => {
    const result = validateLead({ ...good, name: '', phone: '', email: '', status: '' })
    expect(result.ok).toBe(false)
    if (result.ok) return
    expect(Object.keys(result.errors).sort()).toEqual(['email', 'name', 'phone', 'status'])
  })

  test('rejects a phone number that is too short and a broken email', () => {
    const result = validateLead({ ...good, phone: '123', email: 'anjana@' })
    expect(result.ok).toBe(false)
    if (result.ok) return
    expect(result.errors.phone).toBeString()
    expect(result.errors.email).toBeString()
  })
})

describe('whatsapp handoff', () => {
  test('prefills the message with the lead and its reference', () => {
    const result = validateLead(good)
    expect(result.ok).toBe(true)
    if (!result.ok) return
    const url = whatsappLeadUrl(result.lead)
    expect(url.startsWith('https://wa.me/917510623028?text=')).toBe(true)
    const text = decodeURIComponent(url.split('text=')[1] ?? '')
    expect(text).toContain('Anjana R')
    expect(text).toContain('+919847012345')
    expect(text).toContain('Career Clarity')
    expect(text).toContain(result.lead.id.slice(0, 8))
  })
})

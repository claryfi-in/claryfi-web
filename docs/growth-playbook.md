# ClaryFi growth operations

Everything in this file needs access to an account, a browser session or a
physical asset — the parts of the plan that cannot be done from the repository.
Each section says what it unblocks, the exact steps, and how to check it worked.

---

## 1. Lead capture: connect the new system

The new form (see `site/src/lib/leads.ts`) validates, de-duplicates and queues
every lead, then either POSTs it to an endpoint or hands it to WhatsApp with the
details prefilled. **Until an endpoint is set, leads arrive through WhatsApp
only** — nothing is lost, but nothing lands in a sheet automatically either.

### What the endpoint has to accept

A single JSON `POST`, no authentication headers required:

```json
{
  "type": "lead",
  "id": "c2f1…",
  "name": "Anjana R",
  "phone": "+919847012345",
  "email": "anjana@example.com",
  "plan": "Career Blueprint — ₹599",
  "planId": "blueprint",
  "status": "Student (after 10th / 12th)",
  "message": "…",
  "page": "/career-guidance-thrissur",
  "city": "thrissur",
  "referrer": "https://www.google.com/",
  "utm": { "utm_source": "google" },
  "source": "city:thrissur",
  "submittedAt": "2026-12-03T09:12:44.201Z"
}
```

Returning any `2xx` marks it delivered. A non-2xx or a timeout (12 s) queues the
lead in the browser and shows the WhatsApp handoff instead.

### Option A — keep the Google Sheet, replace the fragile call

1. Open the existing lead spreadsheet → **Extensions → Apps Script**.
2. Replace the script with:

   ```js
   function doPost(e) {
     const body = JSON.parse(e.postData.contents)
     if (body.type !== 'lead') return json({ ok: false }, 400)

     const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName('Leads')
     sheet.appendRow([
       new Date(),
       body.id,
       body.name,
       body.phone,
       body.email,
       body.plan,
       body.status,
       body.message,
       body.page,
       body.city || '',
       JSON.stringify(body.utm || {}),
       body.referrer || '',
     ])

     MailApp.sendEmail({
       to: 'claryfi.in@gmail.com',
       subject: `New lead: ${body.name} — ${body.plan}`,
       body: `${body.name}\n${body.phone}\n${body.email}\n${body.plan}\n${body.status}\n\n${body.message}\n\nPage: ${body.page}\nRef: ${body.id}`,
     })

     return json({ ok: true, id: body.id })
   }

   function doGet() {
     return json({ ok: true })
   }

   function json(payload, status) {
     return ContentService.createTextOutput(JSON.stringify(payload))
       .setMimeType(ContentService.MimeType.JSON)
   }
   ```

3. **Deploy → New deployment → Web app**, execute as *me*, access *anyone*.
4. Copy the `/exec` URL.
5. Add it as the build variable and rebuild:

   ```
   VITE_LEAD_ENDPOINT=https://script.google.com/macros/s/…/exec
   ```

   GitHub Pages builds nothing, so set it in `site/.env` before
   `bun run build`, or set it in the Action if one is added later.
6. **Check it:** submit the form on the live site from a phone, confirm the row
   appears in the sheet and the email arrives. Then check the GTM preview shows
   `lead_submit` with `transport: endpoint`.

> Apps Script web apps do allow cross-origin `POST` with a JSON body, but they
> answer with a CORS-less redirect. If the browser blocks the response, swap the
> endpoint for a Cloudflare Worker (`fetch` handler + D1) — the client code does
> not change.

### The fallback is not a failure state

If the endpoint is unset or down, the visitor sees their details and one
WhatsApp button. That is deliberate: a ₹99 lead is worth more as a WhatsApp
message than as a lost error toast. It fires `lead_handoff` in GTM so you can
measure how often it happens.

---

## 2. Analytics: turn the events into conversions

Events the site now pushes to `dataLayer`:

| Event | When | Useful parameters |
| --- | --- | --- |
| `page_view` | every load | `page_path` |
| `cta_click` | any CTA, WhatsApp, tel:, mailto: | `cta`, `cta_section` |
| `form_start` | first keystroke in the form | `form` |
| `lead_submit` | lead delivered to the endpoint | `plan`, `district`, `transport` |
| `lead_handoff` | lead sent to WhatsApp instead | `plan`, `district`, `reason` |
| `lead_invalid` | validation blocked submit | `reason` (field name) |
| `lead_blocked` | honeypot tripped | `reason` |
| `plan_select` | plan changed in the form | `plan`, `where` |
| `quiz_answer`, `quiz_complete` | plan finder | `step`, `result` |

In GTM (container `GTM-WFFFWSNL`):

1. Create a **GA4 Event** tag per event you care about, or one tag with
   `Event Name = {{Event}}`.
2. Mark `lead_submit`, `lead_handoff` and `quiz_complete` as **key events** in
   GA4 (Admin → Events) so they appear as conversions.
3. Publish the container, then use Preview to confirm a real submission fires.

Without this, every judgement about which page or district produces bookings is
a guess.

---

## 3. Reviews and Google Business Profile

The testimonials on the site are still placeholder copy. Replace them as real
reviews arrive, and use this loop:

1. **Claim the profile.** Google Business Profile → add ClaryFi, category
   *Career counselor*, service area = Kerala (or the districts you actually
   serve), hours Mon–Sat 9:00–20:00, phone `+91 75106 23028`, website
   `https://claryfi.in`. Verify by postcard, phone or video — video is fastest.
2. **Ask after every session**, on WhatsApp, same day:

   > നിങ്ങളുടെ സെഷൻ എങ്ങനെയായിരുന്നു? നിങ്ങൾക്ക് സഹായകരമായിരുന്നെങ്കിൽ, ഈ ലിങ്കിൽ
   > ഒരു റിവ്യൂ എഴുതാൻ കഴിയുമോ? (2 മിനിറ്റ് മതി) — [Google review link]
   >
   > If the session helped, a two-line review here genuinely helps other
   > students find us: [Google review link]

3. **Paste the review link** into `reviews.googleUrl` in `site/src/content.ts`.
   That turns on the review CTA under the testimonials.
4. **Then** add `Review`/`AggregateRating` structured data — never before you
   have real reviews, because fabricated ratings are a policy violation.

---

## 4. Search Console and indexing

1. Add `https://claryfi.in` as a **Domain** property, verify by DNS TXT at
   GoDaddy (the nameservers are `ns67/ns68.domaincontrol.com`).
2. Submit `https://claryfi.in/sitemap.xml` (26 URLs, generated at build time).
3. Request indexing for `/`, `/career-clarity`, `/plan-finder` and the three
   guides. The 14 district pages will follow.
4. Watch **Pages → Not indexed** for "Crawled – currently not indexed" on the new
   district and guide pages. Those need internal links or more unique copy, not
   more submission.
5. Optional: IndexNow for Bing/Yandex needs a key file at the site root — tell
   me and I will add it.

---

## 5. Performance check (do this before optimising anything)

1. Chrome DevTools → Lighthouse → **Mobile**, throttling *Simulated Slow 4G*.
2. Record three numbers: LCP, INP, CLS, plus total transferred.
3. Only then decide. The current build ships ~164 kB gzipped JS on top of the
   prerendered HTML; the first thing worth trying is splitting the plan-finder
   and guide bundles, not rewriting the pages.

Also run one pass with `prefers-reduced-motion` and one keyboard-only pass
through the booking form — the new form focuses the first invalid field and
announces errors with `role="alert"`, but it has not been tested with a screen
reader.

---

## 6. Permanent redirects for the old `.html` URLs

The site currently serves lightweight client-side stubs at `/career-clarity.html`
and the seven old `career-guidance-*.html` URLs. They work for people, but Google
treats a meta refresh as temporary.

Real 301s need a host that can answer with a status code. GitHub Pages cannot.
Two options:

**A. Cloudflare in front of the domain (recommended if you ever move DNS).**
Move the nameservers to Cloudflare, keep the GitHub Pages records, then
**Rules → Redirect Rules → Bulk Redirects** and import
`redirects/bulk-redirects.csv` from this repo. Every old URL then answers 301.

**B. Leave it.** The stubs already pass users through and carry
`rel=canonical`, so the cost is a small amount of link equity, not a broken
site.

---

## 7. Schools and colleges (the highest-ticket work)

The `/schools` page sells batch programmes. Nothing else in this repo will move
revenue as much per hour spent.

- Start with the districts that already have pages and a dense school network:
  Thrissur, Ernakulam, Malappuram, Kottayam, Kozhikode.
- Target the **placement cell or the PTA**, not the principal's office. The
  person who owns the problem answers faster.
- One-line opener: *"We run a 60-minute stream-guidance session for Plus Two
  batches, in Malayalam, and leave the school with a written summary of what
  students asked. Can I send the format and the fee for your batch size?"*
- Track it in the same sheet as leads, with `source: school-outreach`.

---

## 8. Two content slots only you can fill

In `site/src/content.ts`:

- `founder` — `name`, `role`, `photo`, `bio`, `credentials`. Fill these and the
  Person schema plus the author block go live automatically (nothing is invented
  in the repo, deliberately).
- `testimonials` — replace the six placeholder quotes with real ones as they
  arrive, with the student's own words and city.

A full Malayalam translation would also need `hreflang` pairs; the current
`/malayalam` page is a parents' explainer, not a translated mirror, so it is
deliberately not marked as an alternate.

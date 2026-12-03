# claryfi-web
## What is in this release

**Routes** (all prerendered to static HTML with their own head tags, JSON-LD and social image):

| Path | Page |
| --- | --- |
| `/` | Home |
| `/career-clarity` | The ₹99 session, with the booking form |
| `/plan-finder` | Five-question quiz that recommends a plan |
| `/career-guidance-kerala` | All 14 districts |
| `/career-guidance-<district>` | 14 district pages |
| `/guides` + 3 guides | Plus Two streams, entrance exams, salaries in Kerala |
| `/malayalam` | Parents' explainer in Malayalam |
| `/schools` | Batch programmes for schools and colleges |
| `/privacy`, `/terms`, `/404.html` | Legal and error pages |

**Lead capture** lives in `site/src/lib/leads.ts`: validation, phone
normalisation, de-duplication, a retry queue and a WhatsApp handoff. It POSTs to
`VITE_LEAD_ENDPOINT` when that is set and hands the lead to WhatsApp (prefilled)
when it is not. See `site/.env.example` and `docs/growth-playbook.md`.

**Analytics** is `site/src/lib/analytics.ts` plus a delegated click listener, so
`lead_submit`, `lead_handoff`, `cta_click`, `quiz_complete` and friends reach the
existing GTM container instead of nothing.

**Operations that need an account** — Google Business Profile, review requests,
Search Console, bulk redirects, performance measurement — are written up in
`docs/growth-playbook.md`. `redirects/bulk-redirects.csv` holds the 301 list for
a host that can serve status codes (GitHub Pages cannot; the `.html` stubs at the
root handle it in the meantime).

Build: `cd site && bun install && bun run build`, then copy `site/dist/client/.`
over the repository root.

# Mikael Dental — Production Launch Runbook

This runbook covers the production controls added to the Vite site: permanent legacy-path redirects, local-search metadata, anonymous conversion-event hooks, and a consented appointment lead relay.

## 1. Before deploying

1. Confirm clinic facts: legal business name, address, phone numbers, consultation hours, emergency coverage, treatment copy, and all testimonial/case-study permissions.
2. Deploy a preview from the target Vercel project and complete mobile acceptance testing for calling, WhatsApp, booking, directions, privacy links, and the appointment fallback path.
3. Add the server-side environment variables in Vercel Project Settings. Never expose `LEAD_WEBHOOK_URL` or `LEAD_WEBHOOK_SECRET` as a `VITE_*` variable.

| Variable | Required | Purpose |
| --- | --- | --- |
| `VITE_LEAD_CAPTURE_ENDPOINT` | No | Browser endpoint; default is `/api/leads`. |
| `LEAD_WEBHOOK_URL` | Yes, to capture callback/booking leads | HTTPS endpoint owned by the approved CRM or automation workflow. |
| `LEAD_WEBHOOK_SECRET` | Recommended | HMAC key sent as `X-Mikael-Signature`. |
| `LEAD_ALLOWED_ORIGINS` | No | Comma-separated additional frontend origins. Same-origin production and preview requests are allowed automatically. |

The endpoint is intentionally fail-safe: if the relay is not configured or unreachable, the patient can still send the prefilled WhatsApp request. The callback option clearly asks the patient to call if secure delivery fails.

## 2. Lead receiver contract

`POST /api/leads` sends only consented scheduling fields to `LEAD_WEBHOOK_URL`:

```json
{
  "event": "mikael_dental.booking_requested",
  "leadId": "uuid",
  "receivedAt": "2026-11-29T00:00:00.000Z",
  "source": "whatsapp_booking",
  "consent": { "contact": true, "capturedAt": "2026-11-29T00:00:00.000Z" },
  "lead": {
    "name": "Example Patient",
    "phone": "+919876543210",
    "treatment": "Permanent Dental Implants",
    "preferredDate": "2026-12-01",
    "preferredTimeWindow": "Morning (10 AM - 1 PM)"
  }
}
```

The free-text symptom note is **not** forwarded by the relay. It remains solely in the WhatsApp message the patient chooses to send. The receiver should:

1. Verify `X-Mikael-Signature` against the exact raw request body when `LEAD_WEBHOOK_SECRET` is configured.
2. Deduplicate on `leadId`.
3. Create a lead with owner and workflow status (recommended: `New → Contacted → Appointment proposed → Confirmed → Visited → Won/Lost`).
4. Return a 2xx response only after the workflow accepts the lead.
5. Restrict staff access and set an approved retention process before storing patient details.

Do not point this webhook at the existing accounting Supabase project. Use a clinic-owned CRM or dedicated, access-controlled clinic data store.

## 3. Configure analytics safely

The frontend emits no patient fields to analytics. It exposes anonymous `mikael_dental_*` conversion events through `window.dataLayer`, `window.gtag` (if the clinic has configured it), and `mikael:conversion` browser events.

Key events are:

- `mikael_dental_booking_opened`
- `mikael_dental_whatsapp_clicked`
- `mikael_dental_phone_clicked`
- `mikael_dental_directions_clicked`
- `mikael_dental_smile_quiz_started`
- `mikael_dental_whatsapp_booking_opened`
- `mikael_dental_callback_requested`

Configure the selected analytics/tag service and any consent mechanism separately; do not add names, phone numbers, notes, or clinical concerns as event properties.

## 4. DNS and search cutover

1. Keep the WordPress site recoverable and lower DNS TTL to 300 seconds before the planned cutover window.
2. Attach `mikaeldental.in` and `www.mikaeldental.in` to the deployed Vercel project. Complete domain verification and wait for TLS to be active.
3. Confirm `https://mikaeldental.in/robots.txt`, `/sitemap.xml`, `/privacy.html`, and `/patient-terms.html` load successfully.
4. Confirm permanent redirects from the previous Patel Nagar, services, and contact paths. Vercel's `permanent: true` redirects normally return HTTP 308, which preserves the SEO intent of a permanent redirect.
5. Verify canonical, OpenGraph, and `Dentist` structured data in the live page. Submit the sitemap in Google Search Console only after the canonical production domain is live.
6. Confirm Google Business Profile ownership, business name, address, phone, hours, map pin, and categories separately from the site deployment.

## 5. Verification commands

Run these from the repository before each production promotion:

```powershell
npm run typecheck
npm run build
node scratch/test_e2e_dental.mjs
node --check api/leads.js
```

After deploying, make a real test appointment with a clinic-controlled test number. Verify that the webhook receiver obtains only the contract fields above, checks its signature, creates exactly one lead, and that the patient can complete the same request via WhatsApp if the relay is intentionally disabled.

# Security plan

Status: **planned**. Only the foundation exists today, so nothing here has been tested yet.

## What must be true before launch

| Area | Requirement |
|---|---|
| Logins | Supabase Auth. No public signup. Owner invites users. Strong passwords; two-step login for the owner account if the plan allows it. |
| Roles | Owner, Administrator, Sales Representative. Checked on the server for every admin action, not just hidden in the menu. |
| Database | Row Level Security on every table. Public can read only published projects, authorised developers and allowed settings. Public can only insert enquiries, never read them. |
| Secrets | Service-role key and other secrets only in server environment variables. Never in browser code, never in GitHub. |
| Forms | Validate on the browser and again on the server. Spam protection (Cloudflare Turnstile, free). Rate limiting per IP. |
| Uploads | Allowed types and size limits checked on the server. Private files (agreements, commission documents) in a private bucket with short-lived links. |
| Audit | Log changes to developers, projects, bookings, commissions and user roles. |
| Public APIs | No endpoint returns lead, note, booking or commission data. |
| Headers | Content Security Policy, no clickjacking, strict transport. |

## Privacy and legal (needs a professional)

These need review by a lawyer before launch. This is a list of topics, not legal advice.

- India's Digital Personal Data Protection law: consent wording on every enquiry form, a privacy notice, how long leads are kept, how a person asks for deletion.
- RERA: how RERA numbers and advertising must be displayed, and the rules for channel partners and agents in the relevant state.
- Authorisation from each developer before using their name, logo, images or brochures.
- Terms of use and a disclaimer that prices and availability are indicative.

## Free-plan security caveats

- Supabase free plan has **no automatic backups**.
- Free projects are **paused after a week of inactivity**, which could take the CRM offline.
These are operational risks as well as security risks. See `docs/COST_ESTIMATE.md`.

## Hygiene

- `.env.local` is git-ignored. `.env.example` has placeholders only.
- Keep dependencies updated; run `npm audit` at each milestone.

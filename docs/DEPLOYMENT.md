# Deployment plan (Milestone 6)

Status: **not deployed.** No hosting account has been created and nothing has been purchased. This document is the plan and the checklist. Facts below were read from the providers' official pages on 12 Dec 2026 and can change; check again before paying.

## Principles

- No paid account or subscription is created without the owner's written approval.
- Every change goes through a branch and review before it reaches `main`.
- Secrets are entered in the hosting dashboard, never committed. The service-role key is not used by this app at all.

## Hosting options (verified)

| Option | Cost | Can a business site use it? | Fit for this app |
|---|---|---|---|
| **Vercel Hobby** (free) | ₹0 | **No.** Vercel's Terms (section 4) say Hobby is only "for your personal or non-commercial use." | Not allowed for a company website. |
| **Vercel Pro** | $20 per user per month (about ₹1,800 each; two people about ₹3,600) | Yes | Easiest, but over the ₹10,000 budget once Supabase Pro is added. |
| **Cloudflare Workers** (free) | ₹0. 100,000 requests per day, 10 ms CPU per request | Cloudflare's pricing page does not restrict commercial use (not stated either way; confirm in their terms). | **Tested: works** (see below). Paid plan is $5 per month (about ₹450) if limits are hit. |
| **Netlify Free** | ₹0, 300 credits per month, hard cap, site pauses when credits run out | Commercial use not stated on its pricing page. Confirm first. | Not tested here. |

### What I tested for Cloudflare (12 Dec 2026, on a scratch copy)
- The site builds for Cloudflare Workers with the OpenNext adapter (Next.js 16.5.1, adapter 1.21.0).
- Bundle size: 1.5 MB compressed, under the free plan's 3 MB limit.
- Run locally in Cloudflare's Workers runtime: home, about, projects and sitemap return 200; `/admin` redirects to the login page; `/admin/login` loads.
- **Not tested:** a real deployment (no Cloudflare account), real traffic, real-world speed, and the 10 ms CPU limit under load.
- **Known risk:** the adapter marks Node.js middleware (Next.js 16's `proxy.ts`, which we use for admin login refresh) as "experimental". It worked in the local test. The admin pages and the database check permissions independently, so a failure there would block access, not expose data.
- **Known note:** Cloudflare's docs say they now recommend "vinext" for new Next.js apps and OpenNext for existing ones. Revisit if OpenNext gives trouble.
- A moderate-severity advisory exists in a build-time tool of the adapter (terser source-map leak). It does not ship to visitors; production dependencies show 0 vulnerabilities.

### Recommendation (owner decides)
Start on **Cloudflare Workers Free** with Supabase Free for the pre-launch period, and move to the **$5 Cloudflare plan** if traffic grows. Before real customer enquiries are stored, add Supabase backups (Pro, about ₹2,250 per month) or the weekly export routine in `COST_ESTIMATE.md`.

## Steps once the owner approves a host (Cloudflare example)

1. Owner creates a free Cloudflare account (owner's email; no card needed for the free plan).
2. In Cloudflare: Workers & Pages, create from the GitHub repository `Vipul007-Sep/holistic-realestate`, branch `main`.
3. Build command `npx opennextjs-cloudflare build`, deploy command `npx opennextjs-cloudflare deploy`.
4. In the project settings add **build variables and runtime variables** (public values must exist at build time):
   | Name | Value |
   |---|---|
   | `NEXT_PUBLIC_SITE_URL` | the final website address, e.g. `https://yourdomain.in` |
   | `NEXT_PUBLIC_SUPABASE_URL` | `https://dsbievmkujlugvfboagv.supabase.co` |
   | `NEXT_PUBLIC_SUPABASE_ANON_KEY` | the publishable key |
   | `NEXT_PUBLIC_CONTACT_PHONE`, `NEXT_PUBLIC_CONTACT_EMAIL`, `NEXT_PUBLIC_WHATSAPP_NUMBER`, `NEXT_PUBLIC_BASE_CITY` | the real business details |
   | `DEMO_DATA` | **leave empty** |
5. Check the preview address first. Then add the owner's domain (bought by the owner) and turn HTTPS on.
6. In Supabase, Authentication, URL Configuration: set the Site URL to the final address.
7. Submit `/sitemap.xml` in Google Search Console.

Local rehearsal of the Cloudflare build: `npm run preview:cf`.

## Go-live checklist

- [ ] Owner approves host, plan and monthly cost in writing.
- [ ] Domain bought by the owner; HTTPS on.
- [ ] `DEMO_DATA` is empty on the live site (no "SAMPLE DATA" banner, no fictional projects).
- [ ] Supabase: sign-ups disabled; owner login created; 0001 to 0004 migrations applied; advisor shows no errors.
- [ ] Test data (test developer, project, lead) archived or deleted.
- [ ] Every developer shown is confirmed as authorised; their logos and images are authorised.
- [ ] Real contact details set; every number and RERA entry copied from a source document.
- [ ] Privacy notice, terms and consent text reviewed by a professional (current pages are placeholders).
- [ ] Content-Security-Policy added and tested.
- [ ] Spam protection beyond the hidden trap (Cloudflare Turnstile, free) added.
- [ ] Real-world speed and mobile check on the live address recorded in `docs/QA_REPORT.md`.
- [ ] Backup routine in place and a restore tested once.
- [ ] A free uptime check that opens `/projects` daily so the free Supabase project does not pause (owner approves the service).
- [ ] Owner signs off.

## Recovering from problems

- Bad release: in the host dashboard, roll back to the previous deployment, or revert the commit on GitHub.
- Wrong data change: restore from backup (needs a backup plan).
- Lost admin access: in Supabase, Authentication, Users, reset the owner's password.

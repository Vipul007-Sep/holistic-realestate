# Deployment plan

Status: **not deployed.** No hosting account has been created and nothing has been purchased.

## Principles

- No paid account or subscription is created without the owner's written approval.
- Every change goes through a branch and review before it reaches `main`.
- Secrets are entered in the hosting dashboard, never committed.

## Options to decide at Milestone 6

| Option | Free tier | Watch out for |
|---|---|---|
| Vercel (Hobby) | Free, generous limits, best Next.js support | Vercel can pause a Hobby account that exceeds limits. Check Vercel's Terms of Service on commercial use of Hobby before launching a business site on it. Pro costs about $20 per user per month. |
| Cloudflare Workers | Free: 100,000 requests/day, 10 ms CPU per request | Running Next.js there needs an adapter and more setup. Paid plan from $5 a month. |
| Another host | To be researched | Verify pricing and terms from official pages first. |

Recommendation for now: use the free preview deployment of whichever host we choose **for design review only**, and decide on the production host and plan with the owner before real customer data is collected.

## Go-live checklist (to be completed in Milestone 6)

1. Owner approves host, plan and monthly cost.
2. Domain bought by the owner; DNS set; HTTPS on.
3. Production Supabase project with backups (see COST_ESTIMATE).
4. Environment variables set in the host dashboard.
5. Row Level Security tests pass; no secrets in the repository.
6. Privacy notice, consent text and RERA display reviewed by a professional.
7. Performance and mobile checks recorded in `docs/PERFORMANCE.md`.
8. Sitemap submitted to Google Search Console.
9. Backup and restore tested once.
10. Owner signs off.

## Recovering from problems

- Bad release: redeploy the previous deployment from the host dashboard.
- Wrong data change: restore from backup (needs a backup plan; see COST_ESTIMATE).

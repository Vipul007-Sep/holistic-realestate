# Cost estimate

Prices were read from the providers' official pages on 9-10 December 2026 and can change. Rupee amounts are rough, using about ₹90 per US dollar. **Check the live exchange rate and the provider pages before paying anything.**

## Building and previewing (prototype)

| Item | Cost |
|---|---|
| Next.js, React, Tailwind, Lucide, fonts | ₹0 (open source) |
| GitHub (this repository) | ₹0 |
| Supabase free plan for development | ₹0 |
| Free preview hosting | ₹0 |
| **Total to build** | **₹0 apart from a domain** |
| Domain name (owner buys, about ₹800-1,200 per year) | Optional until launch |

## Free-plan limits that matter for a real business

| Service | Free plan | Consequence |
|---|---|---|
| Supabase | 500 MB database, 1 GB file storage (50 MB per upload), 5 GB traffic, 2 active projects, **no automatic backups**, **paused after 1 week of inactivity** | Large videos do not fit. A paused project takes the site's data offline. Lost data cannot be restored from a provider backup. |
| Vercel Hobby | 100 GB data transfer, 1 million requests, 5,000 image transformations per month | **Not allowed for business use** (Vercel Terms: personal or non-commercial only). |
| Cloudflare Workers Free | 100,000 requests per day, 10 ms CPU per request | Tight for a server-rendered site. |

## Production operating budget (estimate, per month)

| Item | Free-only setup | Recommended setup |
|---|---|---|
| Supabase | ₹0 (no backups, may pause) | Pro from $25 (about ₹2,250). Daily backups kept 7 days, no pausing, 8 GB database, 100 GB files |
| Hosting | ₹0 if terms allow | ₹0 to about ₹450 (Cloudflare paid) or about ₹1,800 per user (Vercel Pro) |
| Domain | about ₹70-100 | about ₹70-100 |
| Video hosting | Link to existing platform, ₹0 | To be decided; needs approval |
| **Rough total** | **about ₹100** | **about ₹2,400 to ₹4,200** |

## If staying on free plans for now (owner decision, 10 Dec 2026)

Acceptable for development and design review. Before real customer enquiries are stored, do at least these:

1. Export the database to a file every week (a small saved script; we will build it) and keep copies in two places.
2. Open the admin at least once a week, or set a free uptime ping, so Supabase does not pause the project.
3. Keep videos on a video platform and link to them. Store only photos in Supabase.
4. Accept that if the free service fails there is no provider backup to restore from.

## Not included

Legal review, professional photography, developer content licences, paid WhatsApp automation and any paid maps. None is planned without approval.

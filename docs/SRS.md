# Software Requirements (summary)

Source of truth: the owner's master brief. This file is the working summary and will be refined at each milestone.

## Business rules that shape the software

1. Holistic Realestate is a **channel partner**, never the developer. Every project page names the developer and shows Holistic's role separately.
2. **Nothing is invented.** No made-up developers, RERA numbers, prices, testimonials, client counts or achievements. Missing data shows as "On request" or is hidden.
3. A developer or project is **public only after authorisation is confirmed** (a flag set in the admin).
4. Customer leads, notes, bookings and commissions are **private**.

## Users

| Role | Can do |
|---|---|
| Owner / Super Admin | Everything, including inviting users and viewing commissions |
| Administrator | Manage developers, projects, leads, visits, bookings |
| Sales Representative | Work only on assigned leads, follow-ups and visits |
| Visitor (public) | Browse published projects, send enquiries. No account. |

No public signup.

## Functional requirements by milestone

| Milestone | Scope |
|---|---|
| 1 Foundation (done) | Project setup, design system, logos, nav, footer, docs |
| 2 Public website | Home, project discovery, project details, developers, locations, about, contact, partner with us. Built with sample content marked as such. |
| 3 Backend | Database, login, developer and project management, media upload |
| 4 CRM | Lead capture, lead pipeline, follow-ups, site visits, bookings and commission |
| 5 Quality | Functional, security, responsive and performance testing, SEO |
| 6 Deployment | Hosting, domain, backups, go-live |

## Lead pipeline

New Enquiry, Contacted, Qualified, Site Visit Scheduled, Site Visit Completed, Booking Discussion, Converted, Lost.

Bookings distinguish three stages: booking enquiry, confirmed booking, completed commercial transaction.

## Non-functional requirements

- Mobile-first, readable on slow networks.
- Targets (to be tested, not assumed): LCP 2.5 s or less, INP 200 ms or less, CLS 0.1 or less.
- Accessible: keyboard navigation, visible focus, text contrast, image alt text.
- Operable by two non-technical owners.
- Total build budget below ₹10,000; free tiers only until the owner approves otherwise.

## Out of scope for now

Paid WhatsApp automation, paid map APIs, AI features, online payments.

## Milestone 2 status (public website)

Built: home, /projects (filters, sort, pagination), /projects/[slug], /developers(+detail), /locations(+city, only for cities with projects), /about, /partner-with-us, /contact, /privacy and /terms (lawyer-review placeholders), sitemap.xml, robots.txt, 404.
Not yet: database, admin, CRM, saving enquiries, Turnstile spam protection, real photography, privacy/terms text.

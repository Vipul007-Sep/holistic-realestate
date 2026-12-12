# QA report (Milestone 5)

Date: 12 Dec 2026. Everything below was run on the code in this branch. "Not done" items are listed honestly at the end.

## Accessibility (automated, axe-core, WCAG 2.0/2.1 A and AA plus best practice)
- 14 pages (all public pages, a project, a developer, a city, and the admin login) at 1440px and 390px: **0 findings after fixes** (28 page views).
- Fixed: WhatsApp green text too light (now a darker green), image placeholder text too faint, a gallery button whose spoken name did not contain its visible text, skipped heading level on project lists, demo banner outside a landmark, admin pages without a main landmark.
- Manual checks done: mobile menu opens, empty form shows errors, a valid form gives the demo message, gallery opens and closes with Escape, keyboard focus shows a visible outline.

## Mobile
- No horizontal scrolling on any of the 14 pages at 390px or 1440px.

## Speed (Lighthouse, mobile preset, run on a local production build)
| Page | Performance | Accessibility | Best practices | SEO | LCP | CLS | TBT |
|---|---|---|---|---|---|---|---|
| Home | 98 | 100 | 100 | 100 | 2.3 s | 0.005 | 60 ms |
| Projects | 98 | 100 | 100 | 100 | 2.3 s | 0.003 | 60 ms |
| Project detail | 98 | 100 | 100 | 100 | 2.1 s | 0.002 | 70 ms |
| Contact | 95 | 100 | 100 | 100 | 2.8 s | 0.001 | 70 ms |

**These are local numbers with tiny sample images. They are not real-world Core Web Vitals.** Re-test on the live site with real photographs.

## Security review
- Dependencies: `npm audit` found a high-severity issue in zod; upgraded to zod 4. Now 0 known vulnerabilities.
- Secrets: none committed. `.env.local` is ignored. Only the public (publishable) Supabase key is used. The service-role key is not used anywhere.
- Database (tested on the live Supabase project): visitors can read only published data and add an enquiry; they cannot read leads, staff or audit data, or change anything. Found and fixed: missing table permissions (migration 0004) and API-callable helper functions (0003).
- Admin: three checks (proxy, every page/action, database). Hardened this milestone: archive actions fixed to one table each, upload project id checked, web links only accept http(s), JSON-LD escaped.
- Headers: nosniff, frame denial, referrer policy, permissions policy.
- Validation: server-side on every form (tested: missing consent, spam trap, bad phone, bad URL such as `javascript:`, publishing an empty project).

## Not done / still open
- **No Content-Security-Policy yet.** It needs careful setup with Next.js and should be added and tested before launch.
- **No Cloudflare Turnstile.** Spam protection is the hidden trap field plus a 3-per-hour limit per phone number.
- **Real sign-in, image upload and a real form submission were not tested end to end** (this environment cannot reach Supabase). Owner to test; see README.
- **No screen-reader or real-phone testing.** Automated checks catch only part of accessibility problems.
- **Real-world speed** untested until the site is deployed.
- Supabase dashboard: leaked-password protection is off (may need a paid plan). Free plan has no automatic backups.
- Legal pages (privacy, terms) are placeholders and need review by a lawyer before launch.

## Live site test (12 Dec 2026, PageSpeed Insights, https://holistic-realestate.vipuldixit0007.workers.dev/, home page only)

| Device | Performance | Accessibility | Best practices | SEO | FCP | LCP | TBT | CLS |
|---|---|---|---|---|---|---|---|---|
| Mobile (Moto G Power, slow 4G) | 100 | 100 | 96 | 100 | 0.9 s | 0.9 s | 0 ms | 0.01 |
| Desktop | 100 | 100 | 96 | 100 | 0.2 s | 0.2 s | 0 ms | 0.004 |

- These are lab results for one page with no project photos yet. "No Data" for real-user figures (the site is new).
- Best practices 96: a failed image request (400), no CSP, and HSTS missing at test time. Logo loading and a one-day HSTS header were fixed afterwards (not yet re-tested on the live site).
- Still to test: project pages with real photos, and the Cloudflare image optimiser for photos stored in Supabase.

### Re-test after fixes (12 Dec 2026, 10:50 pm IST, mobile, with one project photo)
Performance 100, Accessibility 100, Best practices 100, SEO 100. FCP 0.9 s, LCP 0.9 s, TBT 0 ms, CLS 0.01, Speed Index 1.5 s. The project photo (shrunk WebP) transfers about 510 KB; the logo about 158 KB.
Optional improvements noted by the test: longer cache lifetime for photos (currently 1 hour), and a smaller logo file for its displayed size (the official logo is left untouched on purpose).

# Holistic Realestate

A website and private business system for **Holistic Realestate**, a real estate channel partner. It has two parts:

1. **Public website.** Visitors find projects, read details and send enquiries.
2. **Private admin and CRM** (built in later milestones). The two owners add projects, manage leads, follow-ups, site visits and commissions.

> **Status: Milestone 2 (public website) is built and awaiting your review.** Home, project search, project details, developers, locations, about, partner-with-us and contact pages exist. The database, admin and CRM are NOT built yet (Milestones 3 and 4), so no projects are stored and enquiry forms cannot save leads yet. See `docs/`.

## In plain words: what is this made of?

| Part | What it is | Why |
|---|---|---|
| Next.js | The framework that builds the website pages | Fast, good for Google search |
| TypeScript | JavaScript with safety checks | Catches mistakes before visitors see them |
| Tailwind CSS | Styling | Keeps the design consistent |
| Supabase (from Milestone 3) | Database, logins and file storage | One service instead of three |
| Lucide | Icons | Small and clean |

## How to preview the website (needs Node.js 22 or newer)

```bash
npm install        # downloads the pieces the site needs (first time only)
npm run dev        # starts a preview at http://localhost:3000
```

Open <http://localhost:3000> for the home page and <http://localhost:3000/design-system> for the colours, fonts and components.

Do not know how to run these? Tell Claude; the preview can also be deployed to a free web address from the browser (see `docs/DEPLOYMENT.md`).

## Previewing with sample projects

With no database yet, the live site correctly shows "projects are being added". To review the design with fictional sample projects, run:

```bash
DEMO_DATA=true npm run dev      # Mac/Linux
$env:DEMO_DATA="true"; npm run dev   # Windows PowerShell
```

A gold banner then says SAMPLE DATA. Never turn this on for the real website.

## Checks before sharing work

```bash
npm run lint        # style and mistake checker
npm run typecheck   # type safety
npm run build       # builds the real production site
```

## Configuring business details

Copy `.env.example` to `.env.local` and fill in your phone, email and WhatsApp number. Nothing is invented: if a value is empty, the site shows a neutral fallback. From Milestone 3 these move to the admin Settings page.

**Never put passwords or secret keys in a file that is committed to GitHub.** `.env.local` is already ignored by git.

## Adding projects, developers and leads

Not available yet. These arrive in Milestones 3 and 4, with step-by-step instructions added here.

## Common problems

- **"command not found: npm"** Install Node.js from nodejs.org (LTS version) and reopen the terminal.
- **Page looks unstyled or old** Stop the preview (Ctrl+C), run `npm run dev` again and refresh with Ctrl+Shift+R.
- **Port 3000 is busy** Run `npm run dev -- -p 3001`.
- **Links to Projects, Developers, About show "not found"** Expected for now. Those pages are built in Milestone 2.

## Project map

```
src/app/              pages (home, design-system)
src/components/       reusable parts (buttons, nav, footer, brand shapes)
src/config/site.ts    business details and menu
public/brand/         official logos (never edit these files)
docs/                 plans and decisions
```

## Documents

`docs/SRS.md` · `docs/ARCHITECTURE.md` · `docs/DATABASE.md` · `docs/DESIGN_SYSTEM.md` · `docs/SECURITY.md` · `docs/PERFORMANCE.md` · `docs/DEPLOYMENT.md` · `docs/COST_ESTIMATE.md`


## Milestone 3: backend and admin

- Follow `supabase/README.md` once to create the free database and your owner login.
- Then open `/admin` to sign in, add developers and projects, and upload images. Nothing appears on the public site until a developer is marked *Authorised* and a project is *Published*.
- Enquiry forms still do not save anything (Milestone 4).
- Free Supabase has no automatic backups and pauses after a week of inactivity. Export your data regularly until you move to a paid plan.

## Milestone 4: CRM

- Run `supabase/migrations/0002_crm.sql` in the Supabase SQL Editor (after 0001).
- Website enquiries now save as leads. Open `/admin/leads` to see them, call or WhatsApp the person, add notes, set follow-ups, schedule site visits and track bookings.
- Owner only: commission tracking and **Download backup (CSV)** on the Leads page. Free Supabase has no automatic backups, so download this regularly.
- Customer phone numbers and messages are personal data. Keep the admin password strong and never share it.

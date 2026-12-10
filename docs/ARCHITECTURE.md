# Architecture

## One application, two doors

```
Visitor  ->  Public website  \
                               >  Next.js server  ->  Supabase (Postgres, Auth, Storage)
Owners   ->  /admin (login)  /
```

Both use the same code base and the same database. The public site can only read rows marked published. The admin needs a login and a role.

## Technology choices

| Need | Choice | Notes |
|---|---|---|
| Pages and server logic | Next.js (App Router), React, TypeScript | Installed: Next.js 16.5 |
| Styling | Tailwind CSS 4 | Design tokens in `src/app/globals.css` |
| Fonts | Self-hosted via npm (`@fontsource-variable`) | No request to Google; faster and more private |
| Database, login, files | Supabase (from Milestone 3) | Row Level Security on every table |
| Icons | `lucide-react` | Import single icons only |
| Forms | Server-side validation (Zod, added in Milestone 2) | Never trust the browser |
| Spam protection | Cloudflare Turnstile (free) | Added with the first public form |
| WhatsApp | Click-to-chat links (`wa.me`) | No paid API |
| Maps | Link out to Google Maps | No paid map API |

## Folder plan

```
src/app/(public)/...        public pages
src/app/admin/...           private area (Milestone 3+)
src/app/api/...             server endpoints (enquiry submit only is public)
src/components/             shared components
src/lib/supabase/           browser, server and admin clients
src/lib/validation/         Zod schemas shared by client and server
supabase/migrations/        database changes as numbered SQL files
docs/                       these documents
```

## Key decisions and reasons

1. **Server rendering for public pages.** Fast first view and good for Google.
2. **Row Level Security first.** The database itself refuses to show private rows, even if code has a bug.
3. **The service-role key stays on the server.** It is never in browser code.
4. **Media in object storage, not the database.** The database stores only file paths.
5. **Minimal JavaScript.** The mobile menu is a plain `<details>` element.
6. **Cache setting.** Next.js 16 `cacheComponents` was switched off at scaffold time because it forces every date or random value to be handled explicitly. We can turn it on later when the pages are stable.

## Risks being watched

See `docs/SECURITY.md`, `docs/PERFORMANCE.md` and `docs/COST_ESTIMATE.md`.

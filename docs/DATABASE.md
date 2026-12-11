# Database

**Milestone 3 built:** profiles, developers, projects, project_media, audit_logs, the private-by-default rules (Row Level Security) and the `project-media` storage bucket. See `supabase/migrations/0001_core_schema.sql` and `supabase/README.md`.

Simplifications for now: a project stores its city and locality as plain text (no separate locations table), and its configurations and amenities as simple lists. Leads, follow-ups, site visits, bookings, commissions and notifications arrive in Milestone 4.

The full planned shape is below, in plain language.

## Main tables and how they connect

```
developers 1---* projects 1---* project_configurations
                    |  \--* project_media
                    |   \--1 rera_records
locations 1---* projects

leads *---1 projects
leads 1---* lead_activities       (calls, notes, status changes)
leads 1---* follow_ups
leads 1---* site_visits
leads 1---* bookings 1---* commission_records

users (profiles) assigned to leads, follow_ups, site_visits
```

## Table notes

| Table | Holds | Public? |
|---|---|---|
| profiles | Owner/admin/sales rep, linked to Supabase login | No |
| developers | Name, logo path, description, website, cities, partnership status, authorised flag | Only if authorised and active |
| channel_partnerships | Agreement status and documents per developer | No |
| projects | Name, developer, location, category, status, description, possession, last_verified_at, publish status (draft, review, published) | Only when published |
| project_configurations | BHK/size, area, indicative price, availability | With its published project |
| project_media | Storage path, type (photo, video, brochure, floor plan), sort order, alt text | With its published project |
| rera_records | Registration number, authority, validity | With its published project |
| locations | City and locality | Only where projects exist |
| leads | Contact, interest, budget, source, status, assignee, consent record | Never |
| lead_activities | Timeline of notes and changes | Never |
| follow_ups | Due date, outcome, next step | Never |
| site_visits | Date, time, status, feedback | Never |
| bookings | Stage (enquiry, confirmed, completed), date | Never |
| commission_records | Agreement, expected, claimed, received, outstanding | Owner only |
| notifications | In-app reminders | Never |
| audit_logs | Who changed what and when | Owner only |
| business_settings | Phone, email, WhatsApp, address, social links | Selected fields |

## Rules

- Every table has `id`, `created_at`, `updated_at`. Money is stored as whole rupees (integer), never floating point.
- Foreign keys on every relationship. Indexes on status, city, developer, follow-up date and lead assignee.
- Deleting is **archiving** (an `archived_at` field), so history is never lost.
- Row Level Security is on for every table. Policies are tested before launch.
- Files live in Supabase Storage buckets; public bucket only for published media.

## Backups (important)

The free Supabase plan has no automatic backups. See `docs/COST_ESTIMATE.md`.


## How the rules were tested (Milestone 3)

The migration was run on a local PostgreSQL 16 with stand-ins for Supabase's login and storage. Checked: a visitor sees only published projects of authorised developers; a visitor cannot read staff or audit data or write anything; a sales user can read but not change projects and cannot promote themselves; the owner can write and the audit log fills automatically. **Not yet tested on a real Supabase project, and storage rules are not tested.**

## Milestone 4: CRM tables (built)

`supabase/migrations/0002_crm.sql` adds leads, lead_activities, follow_ups, site_visits, bookings and commission_records.

- The public website can only **add** a new lead (status "new", unassigned, consent recorded). It cannot read, change or assign anything.
- A phone number can submit at most 3 enquiries per hour (database-level spam brake).
- Sales staff see and update only leads assigned to them and cannot reassign or edit identity fields. Admins and the owner see all leads and create bookings. **Commission is owner-only.**
- Lead, booking and commission changes are written to the audit log.
- Tested on local PostgreSQL 16 (visitor, sales, admin and owner cases). Not yet tested on real Supabase.

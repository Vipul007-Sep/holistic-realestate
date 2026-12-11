# Database plan (draft for Milestone 3)

Nothing is created yet. This is the planned shape, written in plain language.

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

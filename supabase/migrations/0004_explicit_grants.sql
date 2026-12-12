-- New Supabase projects no longer hand out table permissions automatically, so grant exactly what is needed.
-- Row Level Security (the policies) still decides WHICH rows each person can touch.
-- (already applied to the live project)

-- Remove powers nobody needs (TRUNCATE ignores row rules).
revoke truncate, references, trigger on all tables in schema public from anon, authenticated;

-- Visitors: read published public data only (policies filter rows). Leads: insert-only, set in 0002.
grant select on public.developers, public.projects, public.project_media to anon;

-- Signed-in staff: policies decide who may read or change what.
grant select, insert, update, delete on
  public.profiles, public.developers, public.projects, public.project_media,
  public.leads, public.lead_activities, public.follow_ups, public.site_visits,
  public.bookings, public.commission_records
  to authenticated;
grant select on public.audit_logs to authenticated;

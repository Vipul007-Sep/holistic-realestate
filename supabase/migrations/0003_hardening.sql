-- Hardening after the Supabase security advisor ran (already applied to the live project).
alter function public.set_updated_at() set search_path = public;

-- Trigger functions never need to be callable from the API.
revoke execute on function public.audit_row() from public, anon, authenticated;
revoke execute on function public.leads_guard() from public, anon, authenticated;
revoke execute on function public.leads_rate_limit() from public, anon, authenticated;

-- Visitors (anon) never need the staff-check helpers; signed-in staff still do.
revoke execute on function public.current_role_name() from anon;
revoke execute on function public.is_staff() from anon;
revoke execute on function public.is_admin() from anon;
revoke execute on function public.is_owner() from anon;
revoke execute on function public.can_access_lead(uuid) from anon;

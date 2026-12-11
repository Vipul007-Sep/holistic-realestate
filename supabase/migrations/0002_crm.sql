-- Holistic Realestate: Milestone 4 CRM (leads, notes, follow-ups, site visits, bookings, commissions).
-- Run AFTER 0001_core_schema.sql. Customer data lives here, so every table is private.

create type public.lead_kind as enum ('customer', 'partner');
create type public.lead_status as enum
  ('new','contacted','qualified','site_visit_scheduled','site_visit_done','negotiation','booked','lost');

create table public.leads (
  id uuid primary key default gen_random_uuid(),
  kind public.lead_kind not null default 'customer',
  name text not null check (char_length(name) between 2 and 150),
  phone text not null check (char_length(phone) between 8 and 20),
  email text check (email is null or char_length(email) <= 200),
  message text check (message is null or char_length(message) <= 1500),
  source text not null default 'website' check (char_length(source) <= 60),
  project_slug text check (project_slug is null or char_length(project_slug) <= 120),
  preferred_date text check (preferred_date is null or char_length(preferred_date) <= 40),
  company text check (company is null or char_length(company) <= 150),   -- developer enquiries
  location text check (location is null or char_length(location) <= 150),
  requirements text check (requirements is null or char_length(requirements) <= 1000),
  status public.lead_status not null default 'new',
  lost_reason text,
  assigned_to uuid references public.profiles(id) on delete set null,
  consent_at timestamptz not null,           -- when the person ticked the consent box
  archived_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create trigger leads_updated before update on public.leads for each row execute function public.set_updated_at();
create index leads_status_idx on public.leads (status) where archived_at is null;
create index leads_assignee_idx on public.leads (assigned_to);
create index leads_phone_idx on public.leads (phone, created_at);

create type public.activity_kind as enum ('note', 'call', 'whatsapp', 'status_change');
create table public.lead_activities (
  id uuid primary key default gen_random_uuid(),
  lead_id uuid not null references public.leads(id) on delete cascade,
  author uuid references public.profiles(id) on delete set null,
  kind public.activity_kind not null default 'note',
  body text not null check (char_length(body) between 1 and 2000),
  created_at timestamptz not null default now()
);
create index lead_activities_lead_idx on public.lead_activities (lead_id, created_at desc);

create table public.follow_ups (
  id uuid primary key default gen_random_uuid(),
  lead_id uuid not null references public.leads(id) on delete cascade,
  assigned_to uuid references public.profiles(id) on delete set null,
  due_at timestamptz not null,
  note text check (note is null or char_length(note) <= 500),
  done_at timestamptz,
  outcome text check (outcome is null or char_length(outcome) <= 500),
  created_at timestamptz not null default now()
);
create index follow_ups_due_idx on public.follow_ups (due_at) where done_at is null;

create type public.visit_status as enum ('scheduled', 'done', 'cancelled', 'no_show');
create table public.site_visits (
  id uuid primary key default gen_random_uuid(),
  lead_id uuid not null references public.leads(id) on delete cascade,
  project_name text not null check (char_length(project_name) between 2 and 160),
  scheduled_at timestamptz not null,
  status public.visit_status not null default 'scheduled',
  feedback text check (feedback is null or char_length(feedback) <= 1500),
  created_at timestamptz not null default now()
);

create type public.booking_stage as enum ('enquiry', 'confirmed', 'completed', 'cancelled');
create table public.bookings (
  id uuid primary key default gen_random_uuid(),
  lead_id uuid not null references public.leads(id) on delete restrict,
  project_name text not null check (char_length(project_name) between 2 and 160),
  stage public.booking_stage not null default 'enquiry',
  booked_on date,
  unit_info text check (unit_info is null or char_length(unit_info) <= 300),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create trigger bookings_updated before update on public.bookings for each row execute function public.set_updated_at();

-- Commission: money in whole rupees. OWNER ONLY.
create table public.commission_records (
  id uuid primary key default gen_random_uuid(),
  booking_id uuid not null unique references public.bookings(id) on delete restrict,
  agreement_note text check (agreement_note is null or char_length(agreement_note) <= 500),
  expected bigint not null default 0 check (expected >= 0),
  claimed bigint not null default 0 check (claimed >= 0),
  received bigint not null default 0 check (received >= 0),
  updated_at timestamptz not null default now()
);
create trigger commission_updated before update on public.commission_records for each row execute function public.set_updated_at();

-- ---------- spam brake: same phone cannot submit more than 3 times an hour ----------
create or replace function public.leads_rate_limit() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  if (select count(*) from public.leads where phone = new.phone and created_at > now() - interval '1 hour') >= 3 then
    raise exception 'too_many_enquiries' using errcode = 'P0001';
  end if;
  return new;
end $$;
create trigger leads_rate before insert on public.leads for each row execute function public.leads_rate_limit();

-- Sales staff may not reassign a lead or tamper with identity fields.
create or replace function public.leads_guard() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  if not public.is_admin() and (
       new.assigned_to is distinct from old.assigned_to or new.name <> old.name or new.phone <> old.phone
       or new.consent_at <> old.consent_at or new.kind <> old.kind or new.archived_at is distinct from old.archived_at) then
    raise exception 'not_allowed' using errcode = '42501';
  end if;
  return new;
end $$;
create trigger leads_guard_t before update on public.leads for each row execute function public.leads_guard();

-- Who may open a lead: admins/owner always; a sales rep only when it is assigned to them.
create or replace function public.can_access_lead(l uuid) returns boolean
language sql stable security definer set search_path = public as $$
  select public.is_admin() or exists (select 1 from public.leads where id = l and assigned_to = auth.uid() and public.is_staff())
$$;
revoke all on function public.can_access_lead(uuid) from public;
grant execute on function public.can_access_lead(uuid) to authenticated;

create trigger leads_audit after insert or update or delete on public.leads for each row execute function public.audit_row();
create trigger bookings_audit after insert or update or delete on public.bookings for each row execute function public.audit_row();
create trigger commission_audit after insert or update or delete on public.commission_records for each row execute function public.audit_row();

-- ---------- Row Level Security ----------
alter table public.leads enable row level security;
alter table public.lead_activities enable row level security;
alter table public.follow_ups enable row level security;
alter table public.site_visits enable row level security;
alter table public.bookings enable row level security;
alter table public.commission_records enable row level security;

-- The public website may ADD a brand-new enquiry and nothing else. It can never read leads back.
revoke all on public.leads from anon;
grant insert (kind, name, phone, email, message, source, project_slug, preferred_date, company, location, requirements, consent_at)
  on public.leads to anon;
create policy leads_public_insert on public.leads for insert to anon
  with check (status = 'new' and assigned_to is null and archived_at is null and consent_at is not null);

create policy leads_staff_read on public.leads for select to authenticated using (public.can_access_lead(id));
create policy leads_staff_update on public.leads for update to authenticated
  using (public.can_access_lead(id)) with check (public.can_access_lead(id));
create policy leads_admin_insert on public.leads for insert to authenticated with check (public.is_admin());

create policy activities_rw on public.lead_activities for all to authenticated
  using (public.can_access_lead(lead_id)) with check (public.can_access_lead(lead_id));
create policy followups_rw on public.follow_ups for all to authenticated
  using (public.can_access_lead(lead_id)) with check (public.can_access_lead(lead_id));
create policy visits_rw on public.site_visits for all to authenticated
  using (public.can_access_lead(lead_id)) with check (public.can_access_lead(lead_id));

create policy bookings_read on public.bookings for select to authenticated using (public.can_access_lead(lead_id));
create policy bookings_admin_write on public.bookings for all to authenticated
  using (public.is_admin()) with check (public.is_admin());

create policy commission_owner_only on public.commission_records for all to authenticated
  using (public.is_owner()) with check (public.is_owner());

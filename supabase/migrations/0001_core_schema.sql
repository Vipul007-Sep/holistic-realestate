-- Holistic Realestate: Milestone 3 core schema (developers, projects, media, staff).
-- Run once in Supabase > SQL Editor. Safe to read first: it only creates things.
-- Leads, follow-ups, bookings and commissions arrive in Milestone 4.

create extension if not exists pgcrypto;

-- ---------- helpers ----------
create or replace function public.set_updated_at() returns trigger
language plpgsql as $$ begin new.updated_at = now(); return new; end $$;

-- ---------- staff profiles (linked to Supabase login) ----------
create type public.staff_role as enum ('owner', 'admin', 'sales');

create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text not null default '',
  role public.staff_role not null default 'sales',
  active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create trigger profiles_updated before update on public.profiles
  for each row execute function public.set_updated_at();

-- Security-definer helpers so policies can ask "who is this?" without recursion.
create or replace function public.current_role_name() returns public.staff_role
language sql stable security definer set search_path = public as $$
  select role from public.profiles where id = auth.uid() and active
$$;
create or replace function public.is_staff() returns boolean
language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.profiles where id = auth.uid() and active)
$$;
create or replace function public.is_admin() returns boolean
language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.profiles where id = auth.uid() and active and role in ('owner','admin'))
$$;
create or replace function public.is_owner() returns boolean
language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.profiles where id = auth.uid() and active and role = 'owner')
$$;
revoke all on function public.current_role_name(), public.is_staff(), public.is_admin(), public.is_owner() from public;
grant execute on function public.current_role_name(), public.is_staff(), public.is_admin(), public.is_owner() to anon, authenticated;

-- ---------- developers ----------
create table public.developers (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
  name text not null check (char_length(name) between 2 and 120),
  description text not null default '',
  website text,
  cities text[] not null default '{}',
  logo_path text,
  -- PUBLIC ONLY AFTER THE OWNERS CONFIRM AUTHORISATION. Defaults to false on purpose.
  partnership_confirmed boolean not null default false,
  archived_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create trigger developers_updated before update on public.developers
  for each row execute function public.set_updated_at();

-- ---------- projects ----------
create type public.project_category as enum ('residential', 'commercial', 'plots', 'villas');
create type public.project_status as enum ('upcoming', 'under-construction', 'ready-to-move');
create type public.publish_status as enum ('draft', 'review', 'published');

create table public.projects (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
  name text not null check (char_length(name) between 2 and 160),
  developer_id uuid not null references public.developers(id) on delete restrict,
  city text not null,
  locality text not null default '',
  category public.project_category not null,
  status public.project_status not null,
  configurations text[] not null default '{}',
  price_min bigint check (price_min is null or price_min > 0),   -- whole rupees
  price_max bigint check (price_max is null or price_max > 0),
  possession text,
  rera_number text,
  description text not null default '',
  amenities text[] not null default '{}',
  map_url text,
  video_url text,
  brochure_path text,
  advisory_note text,
  featured boolean not null default false,
  last_verified date,
  publish_status public.publish_status not null default 'draft',
  archived_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  check (price_min is null or price_max is null or price_min <= price_max)
);
create trigger projects_updated before update on public.projects
  for each row execute function public.set_updated_at();
create index projects_publish_idx on public.projects (publish_status) where archived_at is null;
create index projects_city_idx on public.projects (city);
create index projects_developer_idx on public.projects (developer_id);

create type public.media_kind as enum ('photo', 'artist-impression', 'floor-plan');
create table public.project_media (
  id uuid primary key default gen_random_uuid(),
  project_id uuid not null references public.projects(id) on delete cascade,
  storage_path text not null,
  kind public.media_kind not null default 'photo',
  alt text not null default '',
  label text,
  sort_order int not null default 0,
  created_at timestamptz not null default now()
);
create index project_media_project_idx on public.project_media (project_id, sort_order);

-- ---------- audit log (owner can read; filled automatically) ----------
create table public.audit_logs (
  id bigint generated always as identity primary key,
  actor uuid,
  table_name text not null,
  row_id uuid,
  action text not null,
  changed_at timestamptz not null default now()
);
create or replace function public.audit_row() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  insert into public.audit_logs (actor, table_name, row_id, action)
  values (auth.uid(), tg_table_name, coalesce(new.id, old.id), tg_op);
  return coalesce(new, old);
end $$;
create trigger developers_audit after insert or update or delete on public.developers
  for each row execute function public.audit_row();
create trigger projects_audit after insert or update or delete on public.projects
  for each row execute function public.audit_row();
create trigger profiles_audit after insert or update or delete on public.profiles
  for each row execute function public.audit_row();

-- ---------- Row Level Security: ON for every table ----------
alter table public.profiles enable row level security;
alter table public.developers enable row level security;
alter table public.projects enable row level security;
alter table public.project_media enable row level security;
alter table public.audit_logs enable row level security;

-- profiles: you see yourself; admins see everyone; only the owner changes roles/status.
create policy profiles_read on public.profiles for select to authenticated
  using (id = auth.uid() or public.is_admin());
create policy profiles_owner_write on public.profiles for all to authenticated
  using (public.is_owner()) with check (public.is_owner());

-- developers
create policy developers_public_read on public.developers for select to anon, authenticated
  using (partnership_confirmed and archived_at is null);
create policy developers_staff_read on public.developers for select to authenticated
  using (public.is_staff());
create policy developers_admin_write on public.developers for all to authenticated
  using (public.is_admin()) with check (public.is_admin());

-- projects: public sees only published, not archived, of a confirmed developer
create policy projects_public_read on public.projects for select to anon, authenticated
  using (
    publish_status = 'published' and archived_at is null
    and exists (select 1 from public.developers d
                where d.id = developer_id and d.partnership_confirmed and d.archived_at is null)
  );
create policy projects_staff_read on public.projects for select to authenticated
  using (public.is_staff());
create policy projects_admin_write on public.projects for all to authenticated
  using (public.is_admin()) with check (public.is_admin());

-- media: visible with its public project
create policy media_public_read on public.project_media for select to anon, authenticated
  using (exists (select 1 from public.projects p where p.id = project_id));
create policy media_staff_read on public.project_media for select to authenticated
  using (public.is_staff());
create policy media_admin_write on public.project_media for all to authenticated
  using (public.is_admin()) with check (public.is_admin());

-- audit logs: owner reads; nobody writes directly (the trigger does)
create policy audit_owner_read on public.audit_logs for select to authenticated
  using (public.is_owner());

-- ---------- Storage bucket for project files ----------
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('project-media', 'project-media', true, 5242880,
        array['image/jpeg','image/png','image/webp','application/pdf'])
on conflict (id) do nothing;

create policy storage_media_admin_insert on storage.objects for insert to authenticated
  with check (bucket_id = 'project-media' and public.is_admin());
create policy storage_media_admin_update on storage.objects for update to authenticated
  using (bucket_id = 'project-media' and public.is_admin());
create policy storage_media_admin_delete on storage.objects for delete to authenticated
  using (bucket_id = 'project-media' and public.is_admin());
-- Reading is allowed because the bucket is public. File names are random, so
-- unpublished files cannot be guessed, but do not upload anything confidential here.

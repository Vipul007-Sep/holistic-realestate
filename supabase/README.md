# Supabase setup (one time, about 15 minutes)

1. Create a free project at supabase.com. Choose the region closest to India (Mumbai if offered).
2. Authentication > Sign In / Providers > **turn OFF "Allow new users to sign up"**. This keeps the admin private.
3. SQL Editor > run, in order: `migrations/0001_core_schema.sql`, `0002_crm.sql`, `0003_hardening.sql`, `0004_explicit_grants.sql`.
4. Authentication > Users > **Add user** (your email + a strong password). Copy its User UID.
5. In SQL Editor run (replace the id and name):
   `insert into public.profiles (id, full_name, role) values ('PASTE-USER-UID', 'Your Name', 'owner');`
6. Project Settings > API: copy the Project URL and the `anon` key into `.env.local`
   (NEXT_PUBLIC_SUPABASE_URL, NEXT_PUBLIC_SUPABASE_ANON_KEY). Do NOT put the service_role key anywhere yet; this milestone does not need it.
7. Run `npm run dev` and open http://localhost:3000/admin

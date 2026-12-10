-- Paul World Travel Goethe: separate candidate accounts in the shared Supabase project.
-- Run once in Supabase: SQL Editor > New query > paste this file > Run.
-- Safe to re-run.
--
-- The login (email + password) lives in auth.users and is shared by both sites.
-- Everything else is separate: a Goethe sign-up creates a row in goethe_profiles
-- only, never a TCF profile or a TCF enrollment.

create table if not exists public.goethe_profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  email text not null,
  first_name text,
  last_name text,
  phone text,
  city text,
  target_level text check (target_level in ('A1', 'A2', 'B1', 'B2')),
  legal_version text,
  created_at timestamptz not null default now()
);

alter table public.goethe_profiles enable row level security;

-- Read your own profile; TCF staff (trainers, admins) read all.
drop policy if exists "goethe_profiles_select" on public.goethe_profiles;
create policy "goethe_profiles_select" on public.goethe_profiles
  for select to authenticated using (id = (select auth.uid()) or (select public.is_staff()));

-- Someone who already has a TCF account creates their Goethe profile at first sign-in.
drop policy if exists "goethe_profiles_insert_own" on public.goethe_profiles;
create policy "goethe_profiles_insert_own" on public.goethe_profiles
  for insert to authenticated with check (id = (select auth.uid()));

drop policy if exists "goethe_profiles_update_own" on public.goethe_profiles;
create policy "goethe_profiles_update_own" on public.goethe_profiles
  for update to authenticated using (id = (select auth.uid())) with check (id = (select auth.uid()));

revoke insert, update on public.goethe_profiles from authenticated, anon;
grant select on public.goethe_profiles to authenticated;
grant insert (id, email, first_name, last_name, phone, city, target_level, legal_version) on public.goethe_profiles to authenticated;
grant update (first_name, last_name, phone, city, target_level) on public.goethe_profiles to authenticated;

-- The TCF branch below accepts the Express pack (as in express-pack.sql); make sure the
-- enrollments check allows it, otherwise an Express sign-up would fail. Additive.
alter table public.enrollments drop constraint if exists enrollments_formule_check;
alter table public.enrollments add constraint enrollments_formule_check
  check (formule in ('en-ligne', 'presentiel', 'hybride', 'express', 'essentiel', 'silver', 'gold', 'platinum'));

-- Sign-up trigger: Goethe sign-ups (metadata site = 'goethe') get a Goethe profile only.
-- The TCF branch below is unchanged from formation/supabase/express-pack.sql.
create or replace function public.handle_new_user()
returns trigger language plpgsql security definer set search_path = '' as $$
declare
  meta jsonb := coalesce(new.raw_user_meta_data, '{}'::jsonb);
begin
  if meta->>'site' = 'goethe' then
    insert into public.goethe_profiles (id, email, first_name, last_name, phone, city, target_level, legal_version)
    values (
      new.id,
      new.email,
      left(meta->>'first_name', 100),
      left(meta->>'last_name', 100),
      left(meta->>'phone', 40),
      left(meta->>'city', 120),
      case when meta->>'target_level' in ('A1', 'A2', 'B1', 'B2') then meta->>'target_level' end,
      left(meta->'legal_acceptance'->>'version', 40)
    )
    on conflict (id) do nothing;
    return new;
  end if;

  insert into public.profiles (id, email, first_name, last_name, phone, city)
  values (
    new.id,
    new.email,
    left(meta->>'first_name', 100),
    left(meta->>'last_name', 100),
    left(meta->>'phone', 40),
    left(meta->>'city', 120)
  )
  on conflict (id) do nothing;

  if meta->>'formule' in ('en-ligne', 'presentiel', 'hybride', 'express', 'essentiel', 'silver', 'gold', 'platinum') then
    insert into public.enrollments (user_id, formule, level, goal, exam_date, message)
    values (
      new.id,
      meta->>'formule',
      left(meta->>'level', 20),
      left(meta->>'goal', 40),
      left(meta->>'exam_date', 100),
      left(meta->>'message', 3000)
    );
  end if;
  return new;
end;
$$;
revoke execute on function public.handle_new_user() from public, anon, authenticated;

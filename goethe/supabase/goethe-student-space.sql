-- Paul World Travel Goethe: student space (dashboard, progress, favourites, results).
-- To apply: Supabase SQL Editor > paste > Run. Safe to re-run.
-- Requires goethe-accounts.sql (goethe_profiles) and public.is_staff() from the TCF schema.

-- Levels C1 and C2 at sign-up.
alter table public.goethe_profiles drop constraint if exists goethe_profiles_target_level_check;
alter table public.goethe_profiles add constraint goethe_profiles_target_level_check
  check (target_level in ('A1', 'A2', 'B1', 'B2', 'C1', 'C2'));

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
      case when meta->>'target_level' in ('A1', 'A2', 'B1', 'B2', 'C1', 'C2') then meta->>'target_level' end,
      left(meta->'legal_acceptance'->>'version', 40)
    )
    on conflict (id) do nothing;
    return new;
  end if;

  insert into public.profiles (id, email, first_name, last_name, phone, city)
  values (new.id, new.email, left(meta->>'first_name', 100), left(meta->>'last_name', 100), left(meta->>'phone', 40), left(meta->>'city', 120))
  on conflict (id) do nothing;

  if meta->>'formule' in ('en-ligne', 'presentiel', 'hybride', 'express', 'essentiel', 'silver', 'gold', 'platinum') then
    insert into public.enrollments (user_id, formule, level, goal, exam_date, message)
    values (new.id, meta->>'formule', left(meta->>'level', 20), left(meta->>'goal', 40), left(meta->>'exam_date', 100), left(meta->>'message', 3000));
  end if;
  return new;
end;
$$;
revoke execute on function public.handle_new_user() from public, anon, authenticated;

-- Lesson progress: one row per student and lesson.
create table if not exists public.goethe_progress (
  user_id uuid not null references auth.users (id) on delete cascade,
  level text not null check (level in ('a1', 'a2', 'b1', 'b2', 'c1', 'c2')),
  lesson text not null check (char_length(lesson) <= 80),
  last_seen timestamptz not null default now(),
  score int check (score between 0 and 100),
  completed_at timestamptz,
  primary key (user_id, level, lesson)
);

-- One row per day of study, for the activity streak.
create table if not exists public.goethe_activity (
  user_id uuid not null references auth.users (id) on delete cascade,
  day date not null default current_date,
  primary key (user_id, day)
);

-- Mock-exam results, one row per attempt and module.
create table if not exists public.goethe_exam_results (
  id bigint generated always as identity primary key,
  user_id uuid not null references auth.users (id) on delete cascade,
  level text not null check (level in ('a1', 'a2', 'b1', 'b2', 'c1', 'c2')),
  module text not null check (module in ('lesen', 'horen', 'schreiben', 'sprechen')),
  points numeric not null check (points >= 0),
  max numeric not null check (max > 0),
  created_at timestamptz not null default now()
);
create index if not exists goethe_exam_results_user on public.goethe_exam_results (user_id, created_at desc);

-- Favourite lessons and saved vocabulary.
create table if not exists public.goethe_favorites (
  id bigint generated always as identity primary key,
  user_id uuid not null references auth.users (id) on delete cascade,
  kind text not null check (kind in ('lesson', 'word')),
  level text not null check (level in ('a1', 'a2', 'b1', 'b2', 'c1', 'c2')),
  ref text not null check (char_length(ref) <= 200),
  label text check (char_length(label) <= 300),
  created_at timestamptz not null default now(),
  unique (user_id, kind, level, ref)
);

-- Written by staff: notifications, purchased courses, payments, teacher sessions.
create table if not exists public.goethe_notifications (
  id bigint generated always as identity primary key,
  user_id uuid references auth.users (id) on delete cascade, -- null: every student
  title text not null,
  body text,
  link text,
  created_at timestamptz not null default now()
);

create table if not exists public.goethe_notification_reads (
  user_id uuid not null references auth.users (id) on delete cascade,
  notification_id bigint not null references public.goethe_notifications (id) on delete cascade,
  primary key (user_id, notification_id)
);

create table if not exists public.goethe_purchases (
  id bigint generated always as identity primary key,
  user_id uuid not null references auth.users (id) on delete cascade,
  title text not null,
  level text,
  starts_on date,
  ends_on date,
  created_at timestamptz not null default now()
);

create table if not exists public.goethe_payments (
  id bigint generated always as identity primary key,
  user_id uuid not null references auth.users (id) on delete cascade,
  label text not null,
  amount int not null,
  currency text not null default 'XAF',
  method text,
  status text not null default 'payé' check (status in ('payé', 'en attente', 'remboursé')),
  paid_at timestamptz not null default now()
);

create table if not exists public.goethe_sessions (
  id bigint generated always as identity primary key,
  user_id uuid not null references auth.users (id) on delete cascade,
  teacher text not null,
  title text not null,
  starts_at timestamptz not null,
  minutes int not null default 60,
  link text
);
create index if not exists goethe_sessions_user on public.goethe_sessions (user_id, starts_at);

-- Row level security: students read and write their own rows; staff read everything
-- and manage the staff-written tables.
do $$
declare t text;
begin
  foreach t in array array['goethe_progress', 'goethe_activity', 'goethe_exam_results', 'goethe_favorites', 'goethe_notification_reads'] loop
    execute format('alter table public.%I enable row level security', t);
    execute format('drop policy if exists "%s_own" on public.%I', t, t);
    execute format('create policy "%s_own" on public.%I for all to authenticated using (user_id = (select auth.uid()) or (select public.is_staff())) with check (user_id = (select auth.uid()))', t, t);
    execute format('grant select, insert, update, delete on public.%I to authenticated', t);
  end loop;
  foreach t in array array['goethe_purchases', 'goethe_payments', 'goethe_sessions'] loop
    execute format('alter table public.%I enable row level security', t);
    execute format('drop policy if exists "%s_read" on public.%I', t, t);
    execute format('create policy "%s_read" on public.%I for select to authenticated using (user_id = (select auth.uid()) or (select public.is_staff()))', t, t);
    execute format('drop policy if exists "%s_staff" on public.%I', t, t);
    execute format('create policy "%s_staff" on public.%I for all to authenticated using ((select public.is_staff())) with check ((select public.is_staff()))', t, t);
    execute format('grant select, insert, update, delete on public.%I to authenticated', t);
  end loop;
end $$;

alter table public.goethe_notifications enable row level security;
drop policy if exists "goethe_notifications_read" on public.goethe_notifications;
create policy "goethe_notifications_read" on public.goethe_notifications
  for select to authenticated using (user_id is null or user_id = (select auth.uid()) or (select public.is_staff()));
drop policy if exists "goethe_notifications_staff" on public.goethe_notifications;
create policy "goethe_notifications_staff" on public.goethe_notifications
  for all to authenticated using ((select public.is_staff())) with check ((select public.is_staff()));
grant select, insert, update, delete on public.goethe_notifications to authenticated;

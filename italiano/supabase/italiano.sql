-- Paul World Travel Italiano (italiano.paulworldtravel.com): accounts, student space and
-- teacher space in the shared Supabase project. Safe to re-run.
-- Requires public.is_staff() from the TCF schema. The login (auth.users) is shared by the
-- three sites; everything else is separate, in the italiano_* tables.
--
-- To make someone a teacher once they have an account on the Italian site:
--   insert into public.profiles (id, email, first_name, last_name, role)
--   select i.id, i.email, i.first_name, i.last_name, 'trainer' from public.italiano_profiles i where i.email = 'prof@example.com'
--   on conflict (id) do update set role = 'trainer';

create table if not exists public.italiano_profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  email text not null,
  first_name text,
  last_name text,
  phone text,
  city text,
  target_level text check (target_level in ('A1', 'A2', 'B1C', 'B1', 'B2', 'C1', 'C2')),
  legal_version text,
  created_at timestamptz not null default now()
);

alter table public.italiano_profiles enable row level security;

-- Read your own profile; TCF staff (trainers, admins) read all.
drop policy if exists "italiano_profiles_select" on public.italiano_profiles;
create policy "italiano_profiles_select" on public.italiano_profiles
  for select to authenticated using (id = (select auth.uid()) or (select public.is_staff()));

-- Someone who already has a TCF or German account creates their Italian profile at first sign-in.
drop policy if exists "italiano_profiles_insert_own" on public.italiano_profiles;
create policy "italiano_profiles_insert_own" on public.italiano_profiles
  for insert to authenticated with check (id = (select auth.uid()));

drop policy if exists "italiano_profiles_update_own" on public.italiano_profiles;
create policy "italiano_profiles_update_own" on public.italiano_profiles
  for update to authenticated using (id = (select auth.uid())) with check (id = (select auth.uid()));

revoke insert, update on public.italiano_profiles from authenticated, anon;
grant select on public.italiano_profiles to authenticated;
grant insert (id, email, first_name, last_name, phone, city, target_level, legal_version) on public.italiano_profiles to authenticated;
grant update (first_name, last_name, phone, city, target_level) on public.italiano_profiles to authenticated;

-- Lesson progress: one row per student and lesson.
create table if not exists public.italiano_progress (
  user_id uuid not null references auth.users (id) on delete cascade,
  level text not null check (level in ('a1', 'a2', 'cittadinanza', 'b1', 'b2', 'c1', 'c2')),
  lesson text not null check (char_length(lesson) <= 80),
  last_seen timestamptz not null default now(),
  score int check (score between 0 and 100),
  completed_at timestamptz,
  primary key (user_id, level, lesson)
);

-- One row per day of study, for the activity streak.
create table if not exists public.italiano_activity (
  user_id uuid not null references auth.users (id) on delete cascade,
  day date not null default current_date,
  primary key (user_id, day)
);

-- Mock-exam results, one row per attempt and module.
create table if not exists public.italiano_exam_results (
  id bigint generated always as identity primary key,
  user_id uuid not null references auth.users (id) on delete cascade,
  level text not null check (level in ('a1', 'a2', 'cittadinanza', 'b1', 'b2', 'c1', 'c2')),
  module text not null check (module in ('ascolto', 'lettura', 'strutture', 'scritta', 'orale')),
  points numeric not null check (points >= 0),
  max numeric not null check (max > 0),
  created_at timestamptz not null default now()
);
create index if not exists italiano_exam_results_user on public.italiano_exam_results (user_id, created_at desc);

-- Favourite lessons and saved vocabulary.
create table if not exists public.italiano_favorites (
  id bigint generated always as identity primary key,
  user_id uuid not null references auth.users (id) on delete cascade,
  kind text not null check (kind in ('lesson', 'word')),
  level text not null check (level in ('a1', 'a2', 'cittadinanza', 'b1', 'b2', 'c1', 'c2')),
  ref text not null check (char_length(ref) <= 200),
  label text check (char_length(label) <= 300),
  created_at timestamptz not null default now(),
  unique (user_id, kind, level, ref)
);

-- Written by staff: notifications, purchased courses, payments, teacher sessions.
create table if not exists public.italiano_notifications (
  id bigint generated always as identity primary key,
  user_id uuid references auth.users (id) on delete cascade, -- null: every student
  title text not null,
  body text,
  link text,
  created_at timestamptz not null default now()
);

create table if not exists public.italiano_notification_reads (
  user_id uuid not null references auth.users (id) on delete cascade,
  notification_id bigint not null references public.italiano_notifications (id) on delete cascade,
  primary key (user_id, notification_id)
);

create table if not exists public.italiano_purchases (
  id bigint generated always as identity primary key,
  user_id uuid not null references auth.users (id) on delete cascade,
  title text not null,
  level text,
  starts_on date,
  ends_on date,
  created_at timestamptz not null default now()
);

create table if not exists public.italiano_payments (
  id bigint generated always as identity primary key,
  user_id uuid not null references auth.users (id) on delete cascade,
  label text not null,
  amount int not null,
  currency text not null default 'XAF',
  method text,
  status text not null default 'payé' check (status in ('payé', 'en attente', 'remboursé')),
  paid_at timestamptz not null default now()
);

create table if not exists public.italiano_sessions (
  id bigint generated always as identity primary key,
  user_id uuid not null references auth.users (id) on delete cascade,
  teacher text not null,
  title text not null,
  starts_at timestamptz not null,
  minutes int not null default 60,
  link text
);
create index if not exists italiano_sessions_user on public.italiano_sessions (user_id, starts_at);

-- Row level security: students read and write their own rows; staff read everything
-- and manage the staff-written tables.
do $$
declare t text;
begin
  foreach t in array array['italiano_progress', 'italiano_activity', 'italiano_exam_results', 'italiano_favorites', 'italiano_notification_reads'] loop
    execute format('alter table public.%I enable row level security', t);
    execute format('drop policy if exists "%s_own" on public.%I', t, t);
    execute format('create policy "%s_own" on public.%I for all to authenticated using (user_id = (select auth.uid()) or (select public.is_staff())) with check (user_id = (select auth.uid()))', t, t);
    execute format('grant select, insert, update, delete on public.%I to authenticated', t);
  end loop;
  foreach t in array array['italiano_purchases', 'italiano_payments', 'italiano_sessions'] loop
    execute format('alter table public.%I enable row level security', t);
    execute format('drop policy if exists "%s_read" on public.%I', t, t);
    execute format('create policy "%s_read" on public.%I for select to authenticated using (user_id = (select auth.uid()) or (select public.is_staff()))', t, t);
    execute format('drop policy if exists "%s_staff" on public.%I', t, t);
    execute format('create policy "%s_staff" on public.%I for all to authenticated using ((select public.is_staff())) with check ((select public.is_staff()))', t, t);
    execute format('grant select, insert, update, delete on public.%I to authenticated', t);
  end loop;
end $$;

alter table public.italiano_notifications enable row level security;
drop policy if exists "italiano_notifications_read" on public.italiano_notifications;
create policy "italiano_notifications_read" on public.italiano_notifications
  for select to authenticated using (user_id is null or user_id = (select auth.uid()) or (select public.is_staff()));
drop policy if exists "italiano_notifications_staff" on public.italiano_notifications;
create policy "italiano_notifications_staff" on public.italiano_notifications
  for all to authenticated using ((select public.is_staff())) with check ((select public.is_staff()));
grant select, insert, update, delete on public.italiano_notifications to authenticated;
-- Six letters and digits, without the easily confused 0/O, 1/I/L.
create or replace function public.italiano_class_code()
returns text language sql volatile set search_path = '' as $$
  select string_agg(substr('ABCDEFGHJKMNPQRSTUVWXYZ23456789', 1 + floor(random() * 31)::int, 1), '')
  from generate_series(1, 6);
$$;

create table if not exists public.italiano_classes (
  id uuid primary key default gen_random_uuid(),
  teacher_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  teacher_name text not null default '' check (char_length(teacher_name) <= 80),
  name text not null check (char_length(name) between 1 and 80),
  level text not null check (level in ('a1', 'a2', 'cittadinanza', 'b1', 'b2', 'c1', 'c2')),
  code text not null unique default public.italiano_class_code(),
  archived boolean not null default false,
  created_at timestamptz not null default now()
);
create index if not exists italiano_classes_teacher on public.italiano_classes (teacher_id);

create table if not exists public.italiano_class_members (
  class_id uuid not null references public.italiano_classes (id) on delete cascade,
  user_id uuid not null references auth.users (id) on delete cascade,
  joined_at timestamptz not null default now(),
  primary key (class_id, user_id)
);
create index if not exists italiano_class_members_user on public.italiano_class_members (user_id);

create table if not exists public.italiano_assignments (
  id bigint generated always as identity primary key,
  class_id uuid not null references public.italiano_classes (id) on delete cascade,
  level text not null check (level in ('a1', 'a2', 'cittadinanza', 'b1', 'b2', 'c1', 'c2')),
  lesson text not null check (char_length(lesson) <= 80),
  due_on date,
  note text check (char_length(note) <= 300),
  created_at timestamptz not null default now(),
  unique (class_id, level, lesson)
);

create table if not exists public.italiano_writings (
  id bigint generated always as identity primary key,
  user_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  level text not null check (level in ('a1', 'a2', 'cittadinanza', 'b1', 'b2', 'c1', 'c2')),
  source text not null check (source in ('exercice', 'examen')),
  ref text not null check (char_length(ref) <= 120),
  title text not null check (char_length(title) <= 200),
  prompt text not null default '' check (char_length(prompt) <= 3000),
  content text not null check (char_length(content) between 1 and 8000),
  word_count int not null default 0,
  status text not null default 'submitted' check (status in ('submitted', 'reviewed')),
  teacher_score int check (teacher_score between 0 and 100),
  teacher_comment text check (char_length(teacher_comment) <= 4000),
  reviewed_by uuid references auth.users (id) on delete set null,
  reviewed_at timestamptz,
  created_at timestamptz not null default now()
);
create index if not exists italiano_writings_user on public.italiano_writings (user_id, created_at desc);
create index if not exists italiano_writings_status on public.italiano_writings (status, created_at);

-- Membership check outside row level security, so the class and member policies do not recurse.
create or replace function public.italiano_in_class(cid uuid)
returns boolean language sql stable security definer set search_path = '' as $$
  select exists (select 1 from public.italiano_class_members where class_id = cid and user_id = auth.uid());
$$;
revoke execute on function public.italiano_in_class(uuid) from public, anon;
grant execute on function public.italiano_in_class(uuid) to authenticated;

-- A student joins a class with its code. Returns the class, or nothing when the code is unknown.
create or replace function public.italiano_join_class(join_code text)
returns table (id uuid, name text, level text) language plpgsql volatile security definer set search_path = '' as $$
declare c public.italiano_classes;
begin
  if auth.uid() is null then return; end if;
  select * into c from public.italiano_classes g where g.code = upper(trim(join_code)) and not g.archived;
  if not found then return; end if;
  insert into public.italiano_class_members (class_id, user_id) values (c.id, auth.uid()) on conflict do nothing;
  return query select c.id, c.name, c.level;
end;
$$;
revoke execute on function public.italiano_join_class(text) from public, anon;
grant execute on function public.italiano_join_class(text) to authenticated;

alter table public.italiano_classes enable row level security;
alter table public.italiano_class_members enable row level security;
alter table public.italiano_assignments enable row level security;
alter table public.italiano_writings enable row level security;

-- Classes: teachers manage their own; students read the classes they joined.
drop policy if exists "italiano_classes_read" on public.italiano_classes;
create policy "italiano_classes_read" on public.italiano_classes
  for select to authenticated using ((select public.is_staff()) or public.italiano_in_class(id));
drop policy if exists "italiano_classes_teacher" on public.italiano_classes;
create policy "italiano_classes_teacher" on public.italiano_classes
  for all to authenticated
  using ((select public.is_staff()) and teacher_id = (select auth.uid()))
  with check ((select public.is_staff()) and teacher_id = (select auth.uid()));

-- Members: a student sees and leaves their own rows; teachers see all and remove students.
-- Joining goes through italiano_join_class().
drop policy if exists "italiano_class_members_read" on public.italiano_class_members;
create policy "italiano_class_members_read" on public.italiano_class_members
  for select to authenticated using (user_id = (select auth.uid()) or (select public.is_staff()));
drop policy if exists "italiano_class_members_delete" on public.italiano_class_members;
create policy "italiano_class_members_delete" on public.italiano_class_members
  for delete to authenticated using (user_id = (select auth.uid()) or (select public.is_staff()));

-- Assignments: class members read; the class's teacher writes.
drop policy if exists "italiano_assignments_read" on public.italiano_assignments;
create policy "italiano_assignments_read" on public.italiano_assignments
  for select to authenticated using ((select public.is_staff()) or public.italiano_in_class(class_id));
drop policy if exists "italiano_assignments_teacher" on public.italiano_assignments;
create policy "italiano_assignments_teacher" on public.italiano_assignments
  for all to authenticated
  using (exists (select 1 from public.italiano_classes c where c.id = class_id and c.teacher_id = (select auth.uid())) and (select public.is_staff()))
  with check (exists (select 1 from public.italiano_classes c where c.id = class_id and c.teacher_id = (select auth.uid())) and (select public.is_staff()));

-- Writings: a student sends and reads their own, and cannot grade them; teachers read and grade all.
drop policy if exists "italiano_writings_read" on public.italiano_writings;
create policy "italiano_writings_read" on public.italiano_writings
  for select to authenticated using (user_id = (select auth.uid()) or (select public.is_staff()));
drop policy if exists "italiano_writings_insert" on public.italiano_writings;
create policy "italiano_writings_insert" on public.italiano_writings
  for insert to authenticated with check (
    user_id = (select auth.uid()) and status = 'submitted'
    and teacher_score is null and teacher_comment is null and reviewed_by is null and reviewed_at is null
  );
drop policy if exists "italiano_writings_grade" on public.italiano_writings;
create policy "italiano_writings_grade" on public.italiano_writings
  for update to authenticated using ((select public.is_staff())) with check ((select public.is_staff()));

grant select, insert, update, delete on public.italiano_classes to authenticated;
grant select, delete on public.italiano_class_members to authenticated;
grant select, insert, update, delete on public.italiano_assignments to authenticated;
grant select, insert, update on public.italiano_writings to authenticated;

-- Sign-up trigger, shared by the three sites: Italian sign-ups (site = 'italiano') get an
-- Italian profile only. The German and TCF branches are unchanged from the live function.
create or replace function public.handle_new_user()
returns trigger language plpgsql security definer set search_path = '' as $$
declare
  meta jsonb := coalesce(new.raw_user_meta_data, '{}'::jsonb);
begin
  if meta->>'site' = 'italiano' then
    insert into public.italiano_profiles (id, email, first_name, last_name, phone, city, target_level, legal_version)
    values (
      new.id,
      new.email,
      left(meta->>'first_name', 100),
      left(meta->>'last_name', 100),
      left(meta->>'phone', 40),
      left(meta->>'city', 120),
      case when meta->>'target_level' in ('A1', 'A2', 'B1C', 'B1', 'B2', 'C1', 'C2') then meta->>'target_level' end,
      left(meta->'legal_acceptance'->>'version', 40)
    )
    on conflict (id) do nothing;
    return new;
  end if;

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

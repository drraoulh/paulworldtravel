-- Goethe teacher space: classes joined with a code, lessons assigned to a class,
-- and written productions sent by students for correction.
-- Requires goethe-student-space.sql and public.is_staff() from the TCF schema:
-- a teacher is an account whose public.profiles.role is 'trainer' or 'admin'.
--
-- To make someone a teacher once they have an account on the German site:
--   insert into public.profiles (id, email, first_name, last_name, role)
--   select g.id, g.email, g.first_name, g.last_name, 'trainer' from public.goethe_profiles g where g.email = 'prof@example.com'
--   on conflict (id) do update set role = 'trainer';
-- They then see an "Espace enseignant" button in their space (/enseignant/).

-- Six letters and digits, without the easily confused 0/O, 1/I/L.
create or replace function public.goethe_class_code()
returns text language sql volatile set search_path = '' as $$
  select string_agg(substr('ABCDEFGHJKMNPQRSTUVWXYZ23456789', 1 + floor(random() * 31)::int, 1), '')
  from generate_series(1, 6);
$$;

create table if not exists public.goethe_classes (
  id uuid primary key default gen_random_uuid(),
  teacher_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  teacher_name text not null default '' check (char_length(teacher_name) <= 80),
  name text not null check (char_length(name) between 1 and 80),
  level text not null check (level in ('a1', 'a2', 'b1', 'b2', 'c1', 'c2')),
  code text not null unique default public.goethe_class_code(),
  archived boolean not null default false,
  created_at timestamptz not null default now()
);
create index if not exists goethe_classes_teacher on public.goethe_classes (teacher_id);

create table if not exists public.goethe_class_members (
  class_id uuid not null references public.goethe_classes (id) on delete cascade,
  user_id uuid not null references auth.users (id) on delete cascade,
  joined_at timestamptz not null default now(),
  primary key (class_id, user_id)
);
create index if not exists goethe_class_members_user on public.goethe_class_members (user_id);

create table if not exists public.goethe_assignments (
  id bigint generated always as identity primary key,
  class_id uuid not null references public.goethe_classes (id) on delete cascade,
  level text not null check (level in ('a1', 'a2', 'b1', 'b2', 'c1', 'c2')),
  lesson text not null check (char_length(lesson) <= 80),
  due_on date,
  note text check (char_length(note) <= 300),
  created_at timestamptz not null default now(),
  unique (class_id, level, lesson)
);

create table if not exists public.goethe_writings (
  id bigint generated always as identity primary key,
  user_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  level text not null check (level in ('a1', 'a2', 'b1', 'b2', 'c1', 'c2')),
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
create index if not exists goethe_writings_user on public.goethe_writings (user_id, created_at desc);
create index if not exists goethe_writings_status on public.goethe_writings (status, created_at);

-- Membership check outside row level security, so the class and member policies do not recurse.
create or replace function public.goethe_in_class(cid uuid)
returns boolean language sql stable security definer set search_path = '' as $$
  select exists (select 1 from public.goethe_class_members where class_id = cid and user_id = auth.uid());
$$;
revoke execute on function public.goethe_in_class(uuid) from public, anon;
grant execute on function public.goethe_in_class(uuid) to authenticated;

-- A student joins a class with its code. Returns the class, or nothing when the code is unknown.
create or replace function public.goethe_join_class(join_code text)
returns table (id uuid, name text, level text) language plpgsql volatile security definer set search_path = '' as $$
declare c public.goethe_classes;
begin
  if auth.uid() is null then return; end if;
  select * into c from public.goethe_classes g where g.code = upper(trim(join_code)) and not g.archived;
  if not found then return; end if;
  insert into public.goethe_class_members (class_id, user_id) values (c.id, auth.uid()) on conflict do nothing;
  return query select c.id, c.name, c.level;
end;
$$;
revoke execute on function public.goethe_join_class(text) from public, anon;
grant execute on function public.goethe_join_class(text) to authenticated;

alter table public.goethe_classes enable row level security;
alter table public.goethe_class_members enable row level security;
alter table public.goethe_assignments enable row level security;
alter table public.goethe_writings enable row level security;

-- Classes: teachers manage their own; students read the classes they joined.
drop policy if exists "goethe_classes_read" on public.goethe_classes;
create policy "goethe_classes_read" on public.goethe_classes
  for select to authenticated using ((select public.is_staff()) or public.goethe_in_class(id));
drop policy if exists "goethe_classes_teacher" on public.goethe_classes;
create policy "goethe_classes_teacher" on public.goethe_classes
  for all to authenticated
  using ((select public.is_staff()) and teacher_id = (select auth.uid()))
  with check ((select public.is_staff()) and teacher_id = (select auth.uid()));

-- Members: a student sees and leaves their own rows; teachers see all and remove students.
-- Joining goes through goethe_join_class().
drop policy if exists "goethe_class_members_read" on public.goethe_class_members;
create policy "goethe_class_members_read" on public.goethe_class_members
  for select to authenticated using (user_id = (select auth.uid()) or (select public.is_staff()));
drop policy if exists "goethe_class_members_delete" on public.goethe_class_members;
create policy "goethe_class_members_delete" on public.goethe_class_members
  for delete to authenticated using (user_id = (select auth.uid()) or (select public.is_staff()));

-- Assignments: class members read; the class's teacher writes.
drop policy if exists "goethe_assignments_read" on public.goethe_assignments;
create policy "goethe_assignments_read" on public.goethe_assignments
  for select to authenticated using ((select public.is_staff()) or public.goethe_in_class(class_id));
drop policy if exists "goethe_assignments_teacher" on public.goethe_assignments;
create policy "goethe_assignments_teacher" on public.goethe_assignments
  for all to authenticated
  using (exists (select 1 from public.goethe_classes c where c.id = class_id and c.teacher_id = (select auth.uid())) and (select public.is_staff()))
  with check (exists (select 1 from public.goethe_classes c where c.id = class_id and c.teacher_id = (select auth.uid())) and (select public.is_staff()));

-- Writings: a student sends and reads their own, and cannot grade them; teachers read and grade all.
drop policy if exists "goethe_writings_read" on public.goethe_writings;
create policy "goethe_writings_read" on public.goethe_writings
  for select to authenticated using (user_id = (select auth.uid()) or (select public.is_staff()));
drop policy if exists "goethe_writings_insert" on public.goethe_writings;
create policy "goethe_writings_insert" on public.goethe_writings
  for insert to authenticated with check (
    user_id = (select auth.uid()) and status = 'submitted'
    and teacher_score is null and teacher_comment is null and reviewed_by is null and reviewed_at is null
  );
drop policy if exists "goethe_writings_grade" on public.goethe_writings;
create policy "goethe_writings_grade" on public.goethe_writings
  for update to authenticated using ((select public.is_staff())) with check ((select public.is_staff()));

grant select, insert, update, delete on public.goethe_classes to authenticated;
grant select, delete on public.goethe_class_members to authenticated;
grant select, insert, update, delete on public.goethe_assignments to authenticated;
grant select, insert, update on public.goethe_writings to authenticated;

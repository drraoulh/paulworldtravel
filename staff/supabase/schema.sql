-- Paul World Travel — Espace équipe (staff.paulworldtravel.com)
-- À exécuter UNE fois : Supabase > SQL Editor > New query > coller > Run.
-- Toutes les tables sont préfixées « staff_ » : le script peut partager le projet Supabase
-- de Formation sans toucher à ses tables. Un candidat de Formation n'a pas de ligne dans
-- staff_members : il ne voit donc rien ici, même avec un compte valide.

create table if not exists public.staff_members (
  user_id    uuid primary key references auth.users (id) on delete cascade,
  full_name  text not null check (char_length(full_name) between 2 and 120),
  email      text not null,
  role       text not null default 'employee' check (role in ('owner', 'employee')),
  active     boolean not null default true,
  created_at timestamptz not null default now(),
  login_name text check (login_name is null or char_length(login_name) between 2 and 30)
);
create unique index if not exists staff_members_login_name on public.staff_members (lower(login_name));

create table if not exists public.staff_entries (
  id          uuid primary key default gen_random_uuid(),
  employee_id uuid not null references public.staff_members (user_id) on delete restrict,
  entry_date  date not null,
  seq         integer,                       -- ordre dans le cahier d'origine (import)
  label       text not null check (char_length(label) between 2 and 200),
  category    text,                          -- null = déduite du libellé par l'application
  amount_in   numeric(14, 2) not null default 0 check (amount_in >= 0),
  amount_out  numeric(14, 2) not null default 0 check (amount_out >= 0),
  status      text not null default 'pending' check (status in ('pending', 'verified', 'flagged')),
  boss_note   text check (boss_note is null or char_length(boss_note) <= 500),
  source      text not null default 'app' check (source in ('app', 'import')),
  created_by  uuid references auth.users (id),
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now(),
  verified_by uuid references auth.users (id),
  verified_at timestamptz,
  -- une ligne est soit une entrée, soit une sortie, jamais les deux ni aucune
  constraint staff_entries_one_side check ((amount_in > 0) <> (amount_out > 0))
);

create index if not exists staff_entries_employee_date on public.staff_entries (employee_id, entry_date);
create index if not exists staff_entries_status on public.staff_entries (status) where status <> 'verified';

-- Journal : toute modification ou suppression est conservée (lecture réservée au patron).
create table if not exists public.staff_audit (
  id         bigint generated always as identity primary key,
  entry_id   uuid not null,
  employee_id uuid not null,
  action     text not null check (action in ('insert', 'update', 'delete')),
  old_row    jsonb,
  new_row    jsonb,
  actor      uuid,
  at         timestamptz not null default now()
);
create index if not exists staff_audit_entry on public.staff_audit (entry_id, at);

-- ---------------------------------------------------------------------------------------
-- Fonctions d'aide (security definer : elles lisent staff_members sans passer par la RLS)
-- ---------------------------------------------------------------------------------------
create or replace function public.staff_is_owner() returns boolean
language sql stable security definer set search_path = public as $$
  select exists (select 1 from staff_members where user_id = auth.uid() and role = 'owner' and active)
$$;

create or replace function public.staff_is_active() returns boolean
language sql stable security definer set search_path = public as $$
  select exists (select 1 from staff_members where user_id = auth.uid() and active)
$$;

revoke all on function public.staff_is_owner() from public;
revoke all on function public.staff_is_active() from public;
revoke all on function public.staff_is_owner() from anon;
revoke all on function public.staff_is_active() from anon;
grant execute on function public.staff_is_owner() to authenticated;
grant execute on function public.staff_is_active() to authenticated;

-- ---------------------------------------------------------------------------------------
-- Garde-fous sur les lignes
-- ---------------------------------------------------------------------------------------
create or replace function public.staff_entries_guard() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  if tg_op = 'UPDATE' then
    new.updated_at := now();
    new.employee_id := old.employee_id;
    new.created_by := old.created_by;
    new.created_at := old.created_at;
    new.source := old.source;
    if not staff_is_owner() then
      -- un employé ne peut ni valider, ni commenter ; la date reste dans la période autorisée
      if new.entry_date is distinct from old.entry_date
         and (new.entry_date > current_date + 1 or new.entry_date < current_date - 45) then
        raise exception 'Date hors de la période autorisée';
      end if;
      -- corriger une ligne signalée la remet « à vérifier » (la question est conservée dans le journal)
      if old.status = 'flagged' then
        new.status := 'pending';
        new.boss_note := null;
      else
        new.status := old.status;
        new.boss_note := old.boss_note;
      end if;
      new.verified_by := old.verified_by;
      new.verified_at := old.verified_at;
    else
      if new.status = 'verified' and old.status <> 'verified' then
        new.verified_by := auth.uid();
        new.verified_at := now();
      elsif new.status <> 'verified' then
        new.verified_by := null;
        new.verified_at := null;
      end if;
    end if;
    -- une ligne déjà vérifiée qui change de contenu redevient « à vérifier »
    if old.status = 'verified' and new.status = 'verified'
       and (new.entry_date, new.label, new.amount_in, new.amount_out)
           is distinct from (old.entry_date, old.label, old.amount_in, old.amount_out) then
      new.status := 'pending';
      new.verified_by := null;
      new.verified_at := null;
    end if;
  end if;
  return new;
end $$;

drop trigger if exists staff_entries_guard on public.staff_entries;
create trigger staff_entries_guard before update on public.staff_entries
  for each row execute function public.staff_entries_guard();

create or replace function public.staff_entries_audit() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  if tg_op = 'INSERT' then
    insert into staff_audit (entry_id, employee_id, action, new_row, actor) values (new.id, new.employee_id, 'insert', to_jsonb(new), auth.uid());
    return new;
  elsif tg_op = 'UPDATE' then
    if to_jsonb(new) - 'updated_at' is distinct from to_jsonb(old) - 'updated_at' then
      insert into staff_audit (entry_id, employee_id, action, old_row, new_row, actor) values (new.id, new.employee_id, 'update', to_jsonb(old), to_jsonb(new), auth.uid());
    end if;
    return new;
  else
    insert into staff_audit (entry_id, employee_id, action, old_row, actor) values (old.id, old.employee_id, 'delete', to_jsonb(old), auth.uid());
    return old;
  end if;
end $$;

drop trigger if exists staff_entries_audit on public.staff_entries;
create trigger staff_entries_audit after insert or update or delete on public.staff_entries
  for each row execute function public.staff_entries_audit();

-- Les fonctions de déclencheur ne doivent pas être appelables depuis l'API.
revoke all on function public.staff_entries_guard() from public, anon, authenticated;
revoke all on function public.staff_entries_audit() from public, anon, authenticated;

-- ---------------------------------------------------------------------------------------
-- Droits (RLS)
-- ---------------------------------------------------------------------------------------
alter table public.staff_members enable row level security;
alter table public.staff_entries enable row level security;
alter table public.staff_audit   enable row level security;

revoke all on public.staff_members, public.staff_entries, public.staff_audit from anon, authenticated;
grant select, update on public.staff_members to authenticated;
grant select, insert, update, delete on public.staff_entries to authenticated;
grant select on public.staff_audit to authenticated;

drop policy if exists staff_members_read on public.staff_members;
create policy staff_members_read on public.staff_members for select to authenticated
  using (user_id = auth.uid() or staff_is_owner());

-- Le patron peut activer / désactiver un compte et renommer ; la création passe par le serveur.
drop policy if exists staff_members_owner_update on public.staff_members;
create policy staff_members_owner_update on public.staff_members for update to authenticated
  using (staff_is_owner()) with check (staff_is_owner());

-- Un employé actif voit sa caisse ; le patron voit tout.
drop policy if exists staff_entries_read on public.staff_entries;
create policy staff_entries_read on public.staff_entries for select to authenticated
  using (staff_is_owner() or (employee_id = auth.uid() and staff_is_active()));

-- Un employé saisit sur sa caisse, date du jour ou jusqu'à 45 jours en arrière, jamais dans le futur.
drop policy if exists staff_entries_insert on public.staff_entries;
create policy staff_entries_insert on public.staff_entries for insert to authenticated
  with check (
    staff_is_owner()
    or (employee_id = auth.uid() and staff_is_active() and created_by = auth.uid()
        and status = 'pending' and source = 'app'
        and entry_date <= current_date + 1 and entry_date >= current_date - 45)
  );

-- Un employé corrige ou supprime ses lignes tant que la direction ne les a pas vérifiées.
-- Tout reste tracé dans staff_audit.
drop policy if exists staff_entries_update on public.staff_entries;
create policy staff_entries_update on public.staff_entries for update to authenticated
  using (staff_is_owner() or (employee_id = auth.uid() and staff_is_active() and status in ('pending', 'flagged')))
  with check (staff_is_owner() or (employee_id = auth.uid() and status = 'pending'));

drop policy if exists staff_entries_delete on public.staff_entries;
create policy staff_entries_delete on public.staff_entries for delete to authenticated
  using (staff_is_owner() or (employee_id = auth.uid() and staff_is_active() and status in ('pending', 'flagged')));

drop policy if exists staff_audit_read on public.staff_audit;
create policy staff_audit_read on public.staff_audit for select to authenticated
  using (staff_is_owner());

-- ---------------------------------------------------------------------------------------
-- Totaux (security invoker : la RLS s'applique, un employé ne calcule que sa propre caisse)
-- ---------------------------------------------------------------------------------------
create or replace function public.staff_month_summary(p_month date)
returns table (employee_id uuid, opening numeric, total_in numeric, total_out numeric,
               entries integer, pending integer, flagged integer)
language sql stable security invoker set search_path = public as $$
  select e.employee_id,
    coalesce(sum(e.amount_in - e.amount_out) filter (where e.entry_date < date_trunc('month', p_month)::date), 0),
    coalesce(sum(e.amount_in)  filter (where e.entry_date >= date_trunc('month', p_month)::date), 0),
    coalesce(sum(e.amount_out) filter (where e.entry_date >= date_trunc('month', p_month)::date), 0),
    (count(*) filter (where e.entry_date >= date_trunc('month', p_month)::date))::integer,
    (count(*) filter (where e.entry_date >= date_trunc('month', p_month)::date and e.status = 'pending'))::integer,
    (count(*) filter (where e.entry_date >= date_trunc('month', p_month)::date and e.status = 'flagged'))::integer
  from staff_entries e
  where e.entry_date < (date_trunc('month', p_month) + interval '1 month')::date
  group by e.employee_id
$$;

create or replace function public.staff_monthly_series(p_from date)
returns table (month date, total_in numeric, total_out numeric)
language sql stable security invoker set search_path = public as $$
  select date_trunc('month', e.entry_date)::date, sum(e.amount_in), sum(e.amount_out)
  from staff_entries e where e.entry_date >= date_trunc('month', p_from)::date
  group by 1 order by 1
$$;

revoke all on function public.staff_month_summary(date), public.staff_monthly_series(date) from public;
revoke all on function public.staff_month_summary(date), public.staff_monthly_series(date) from anon;
grant execute on function public.staff_month_summary(date), public.staff_monthly_series(date) to authenticated;

-- Liste publique (avant connexion) des seuls noms de connexion des employés actifs.
create or replace function public.staff_login_names() returns table (login_name text)
language sql stable security definer set search_path = public as $$
  select m.login_name from staff_members m
  where m.active and m.role = 'employee' and m.login_name is not null
  order by m.login_name
$$;
revoke all on function public.staff_login_names() from public;
grant execute on function public.staff_login_names() to anon, authenticated;

-- ---------------------------------------------------------------------------------------
-- Premier compte patron : après avoir créé votre utilisateur (Authentication > Users > Add user),
-- remplacez l'email puis exécutez :
--   insert into public.staff_members (user_id, full_name, email, role, login_name)
--   select id, 'Direction', email, 'owner', 'ADMIN' from auth.users where email = 'admin@staff.paulworldtravel.com';
-- (la connexion « Nom » = ADMIN correspond à l'email admin@staff.paulworldtravel.com)
-- ---------------------------------------------------------------------------------------

-- Student OS schema
-- Run this in the Supabase SQL editor.

create extension if not exists "pgcrypto";

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text not null default '',
  email text not null default '',
  created_at timestamptz not null default now()
);

create table if not exists public.tasks (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  title text not null,
  course text not null,
  deadline date not null,
  status text not null default 'Planned' check (status in ('Planned', 'In Progress', 'Done')),
  priority text not null default 'Medium' check (priority in ('Low', 'Medium', 'High')),
  notes text not null default '',
  created_at timestamptz not null default now()
);

create table if not exists public.study_sessions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  topic text not null,
  duration integer not null check (duration > 0),
  energy text not null default 'Focused' check (energy in ('Focused', 'Steady', 'Tired')),
  date date not null,
  created_at timestamptz not null default now()
);

create table if not exists public.resources (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  title text not null,
  type text not null default 'Reference' check (type in ('Reference', 'Notes', 'Video', 'Tool')),
  link text not null default '',
  summary text not null,
  created_at timestamptz not null default now()
);

create index if not exists tasks_user_id_idx on public.tasks(user_id);
create index if not exists study_sessions_user_id_idx on public.study_sessions(user_id);
create index if not exists resources_user_id_idx on public.resources(user_id);

alter table public.profiles enable row level security;
alter table public.tasks enable row level security;
alter table public.study_sessions enable row level security;
alter table public.resources enable row level security;

drop policy if exists "Profiles are readable by owner" on public.profiles;
create policy "Profiles are readable by owner"
on public.profiles
for select
to authenticated
using (auth.uid() = id);

drop policy if exists "Profiles are insertable by owner" on public.profiles;
create policy "Profiles are insertable by owner"
on public.profiles
for insert
to authenticated
with check (auth.uid() = id);

drop policy if exists "Profiles are updatable by owner" on public.profiles;
create policy "Profiles are updatable by owner"
on public.profiles
for update
to authenticated
using (auth.uid() = id)
with check (auth.uid() = id);

drop policy if exists "Tasks are readable by owner" on public.tasks;
create policy "Tasks are readable by owner"
on public.tasks
for select
to authenticated
using (auth.uid() = user_id);

drop policy if exists "Tasks are insertable by owner" on public.tasks;
create policy "Tasks are insertable by owner"
on public.tasks
for insert
to authenticated
with check (auth.uid() = user_id);

drop policy if exists "Tasks are updatable by owner" on public.tasks;
create policy "Tasks are updatable by owner"
on public.tasks
for update
to authenticated
using (auth.uid() = user_id)
with check (auth.uid() = user_id);

drop policy if exists "Tasks are deletable by owner" on public.tasks;
create policy "Tasks are deletable by owner"
on public.tasks
for delete
to authenticated
using (auth.uid() = user_id);

drop policy if exists "Study sessions are readable by owner" on public.study_sessions;
create policy "Study sessions are readable by owner"
on public.study_sessions
for select
to authenticated
using (auth.uid() = user_id);

drop policy if exists "Study sessions are insertable by owner" on public.study_sessions;
create policy "Study sessions are insertable by owner"
on public.study_sessions
for insert
to authenticated
with check (auth.uid() = user_id);

drop policy if exists "Study sessions are updatable by owner" on public.study_sessions;
create policy "Study sessions are updatable by owner"
on public.study_sessions
for update
to authenticated
using (auth.uid() = user_id)
with check (auth.uid() = user_id);

drop policy if exists "Study sessions are deletable by owner" on public.study_sessions;
create policy "Study sessions are deletable by owner"
on public.study_sessions
for delete
to authenticated
using (auth.uid() = user_id);

drop policy if exists "Resources are readable by owner" on public.resources;
create policy "Resources are readable by owner"
on public.resources
for select
to authenticated
using (auth.uid() = user_id);

drop policy if exists "Resources are insertable by owner" on public.resources;
create policy "Resources are insertable by owner"
on public.resources
for insert
to authenticated
with check (auth.uid() = user_id);

drop policy if exists "Resources are updatable by owner" on public.resources;
create policy "Resources are updatable by owner"
on public.resources
for update
to authenticated
using (auth.uid() = user_id)
with check (auth.uid() = user_id);

drop policy if exists "Resources are deletable by owner" on public.resources;
create policy "Resources are deletable by owner"
on public.resources
for delete
to authenticated
using (auth.uid() = user_id);

create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.profiles (id, full_name, email)
  values (
    new.id,
    coalesce(new.raw_user_meta_data ->> 'full_name', ''),
    coalesce(new.email, '')
  )
  on conflict (id) do update
  set
    full_name = excluded.full_name,
    email = excluded.email;

  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
after insert on auth.users
for each row execute procedure public.handle_new_user();

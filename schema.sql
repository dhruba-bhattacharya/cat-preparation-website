-- CAT Prep: run once in Supabase > SQL Editor. Safe to run again.

create table if not exists public.progress (
  user_id    uuid primary key references auth.users (id) on delete cascade,
  data       jsonb not null check (octet_length(data::text) <= 1000000),
  updated_at timestamptz not null default now()
);
-- Older copies of this table had a smaller limit
alter table public.progress drop constraint if exists progress_data_check;
alter table public.progress add constraint progress_data_check check (octet_length(data::text) <= 1000000);
create table if not exists public.reports (
  id          bigint generated always as identity primary key,
  user_id     uuid not null default auth.uid() references auth.users (id) on delete cascade,
  question_id text not null check (char_length(question_id) between 1 and 20),
  message     text not null check (char_length(message) between 1 and 1000),
  created_at  timestamptz not null default now()
);
create index if not exists reports_user_idx on public.reports (user_id, created_at);

-- Row level security: each person can reach only their own row
alter table public.progress enable row level security;
alter table public.reports  enable row level security;

drop policy if exists "read own progress"   on public.progress;
drop policy if exists "insert own progress" on public.progress;
drop policy if exists "update own progress" on public.progress;
drop policy if exists "send own report"     on public.reports;
create policy "read own progress"   on public.progress for select to authenticated using ((select auth.uid()) = user_id);
create policy "insert own progress" on public.progress for insert to authenticated with check ((select auth.uid()) = user_id);
create policy "update own progress" on public.progress for update to authenticated using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
create policy "send own report"     on public.reports  for insert to authenticated with check ((select auth.uid()) = user_id);

revoke all on public.progress, public.reports from anon, authenticated;
grant select, insert, update on public.progress to authenticated;
grant insert (question_id, message) on public.reports to authenticated;

create or replace function public.touch_progress() returns trigger language plpgsql set search_path = '' as $$
begin new.updated_at := now(); return new; end $$;
drop trigger if exists touch_progress on public.progress;
create trigger touch_progress before insert or update on public.progress for each row execute function public.touch_progress();

-- At most 20 reports per person per day
create or replace function public.limit_reports() returns trigger language plpgsql security definer set search_path = '' as $$
begin
  if (select count(*) from public.reports where user_id = new.user_id and created_at > now() - interval '1 day') >= 20 then
    raise exception 'Too many reports today';
  end if;
  return new;
end $$;
drop trigger if exists limit_reports on public.reports;
create trigger limit_reports before insert on public.reports for each row execute function public.limit_reports();

-- Lets a signed-in person delete their own account, and nobody else's
create or replace function public.delete_account() returns void language plpgsql security definer set search_path = '' as $$
begin
  if auth.uid() is null then raise exception 'Not signed in'; end if;
  delete from auth.users where id = auth.uid();
end $$;
revoke all on function public.delete_account(), public.limit_reports(), public.touch_progress() from public, anon, authenticated;
grant execute on function public.delete_account() to authenticated;

-- Private material for the owner: only accounts listed in "admins" can read it.
-- Nobody can add themselves: both tables can be changed only from this SQL editor.
create table if not exists public.admins (
  user_id uuid primary key references auth.users (id) on delete cascade
);
create table if not exists public.private_content (
  id   text primary key,
  body jsonb not null
);
alter table public.admins          enable row level security;
alter table public.private_content enable row level security;
drop policy if exists "see own admin row"  on public.admins;
drop policy if exists "admins read private" on public.private_content;
create policy "see own admin row"  on public.admins for select to authenticated using ((select auth.uid()) = user_id);
create policy "admins read private" on public.private_content for select to authenticated
  using (exists (select 1 from public.admins a where a.user_id = (select auth.uid())));
revoke all on public.admins, public.private_content from anon, authenticated;
grant select on public.admins, public.private_content to authenticated;

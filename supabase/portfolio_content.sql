-- Portfolio content store for remoon.is-a.dev (dashboard v1)
-- One row per content key; the value is JSON. Every write is logged.

create table if not exists public.portfolio_content (
  key         text primary key,
  value       jsonb not null,
  updated_at  timestamptz not null default now(),
  updated_by  text
);

create table if not exists public.portfolio_content_log (
  id          bigint generated always as identity primary key,
  key         text not null,
  value       jsonb,
  action      text not null check (action in ('insert','update','delete')),
  actor       text,
  at          timestamptz not null default now()
);

-- who/when on every write
create or replace function public.portfolio_content_touch()
returns trigger language plpgsql security definer as $$
begin
  if tg_op = 'DELETE' then
    insert into public.portfolio_content_log(key, value, action, actor)
    values (old.key, old.value, 'delete', coalesce(auth.jwt() ->> 'email', 'unknown'));
    return old;
  end if;

  new.updated_at := now();
  new.updated_by := coalesce(auth.jwt() ->> 'email', 'unknown');
  insert into public.portfolio_content_log(key, value, action, actor)
  values (new.key, new.value, case when tg_op = 'INSERT' then 'insert' else 'update' end, new.updated_by);
  return new;
end $$;

drop trigger if exists portfolio_content_touch on public.portfolio_content;
create trigger portfolio_content_touch
before insert or update or delete on public.portfolio_content
for each row execute function public.portfolio_content_touch();

-- RLS: the public site reads; only the owner account writes
alter table public.portfolio_content enable row level security;
alter table public.portfolio_content_log enable row level security;

drop policy if exists "public read" on public.portfolio_content;
create policy "public read" on public.portfolio_content for select using (true);

drop policy if exists "owner write" on public.portfolio_content;
create policy "owner write" on public.portfolio_content for all
  using ((auth.jwt() ->> 'email') = 'remooesam8@gmail.com')
  with check ((auth.jwt() ->> 'email') = 'remooesam8@gmail.com');

drop policy if exists "owner read log" on public.portfolio_content_log;
create policy "owner read log" on public.portfolio_content_log for select
  using ((auth.jwt() ->> 'email') = 'remooesam8@gmail.com');

-- seed: the three keys the dashboard edits in v1
insert into public.portfolio_content(key, value) values
  ('projects', '{"items": []}'::jsonb),
  ('pricing',  '{"items": []}'::jsonb),
  ('home',     '{"title": "", "description": "", "what_i_do": ""}'::jsonb)
on conflict (key) do nothing;

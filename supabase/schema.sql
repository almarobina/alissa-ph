-- Alissa PH: database para sa leaderboard.
-- Patakbuhin ito nang isang beses sa Supabase: Dashboard → SQL Editor → New query → i-paste → Run.
-- Puwede itong patakbuhin ulit nang walang masisira.

-- ───────────── Profiles: ang palayaw na makikita sa leaderboard ─────────────
create table if not exists public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  palayaw text not null check (char_length(palayaw) between 3 and 20),
  created_at timestamptz not null default now()
);

-- Bawal ang magkaparehong palayaw (hindi pinapansin ang malaki o maliit na letra).
create unique index if not exists profiles_palayaw_unique on public.profiles (lower(palayaw));

alter table public.profiles enable row level security;

drop policy if exists "profile: basahin ang sarili" on public.profiles;
create policy "profile: basahin ang sarili" on public.profiles
  for select using (auth.uid() = id);

drop policy if exists "profile: gumawa ng sarili" on public.profiles;
create policy "profile: gumawa ng sarili" on public.profiles
  for insert with check (auth.uid() = id);

drop policy if exists "profile: baguhin ang sarili" on public.profiles;
create policy "profile: baguhin ang sarili" on public.profiles
  for update using (auth.uid() = id) with check (auth.uid() = id);

-- ───────────── XP events: bawat puntos na nakuha ─────────────
create table if not exists public.xp_events (
  id bigint generated always as identity primary key,
  user_id uuid not null references auth.users (id) on delete cascade,
  source text not null,
  ref text not null check (char_length(ref) <= 40),
  points int not null check (points between 0 and 100),
  created_at timestamptz not null default now()
);

-- Mga uri ng XP. Nasa hiwalay na constraint para madaling dagdagan (ligtas patakbuhin ulit).
alter table public.xp_events drop constraint if exists xp_events_source_check;
alter table public.xp_events add constraint xp_events_source_check
  check (source in ('usapan', 'quiz', 'salita', 'grammar', 'test'));

create index if not exists xp_events_user_time on public.xp_events (user_id, created_at);
create index if not exists xp_events_time on public.xp_events (created_at);

alter table public.xp_events enable row level security;

drop policy if exists "xp: basahin ang sarili" on public.xp_events;
create policy "xp: basahin ang sarili" on public.xp_events
  for select using (auth.uid() = user_id);
-- Walang insert policy: sa add_xp() lang puwedeng magdagdag ng XP, para may limitasyon.

-- ───────────── Permiso ng mga naka-login na user ─────────────
-- Sa mga bagong Supabase project, wala nang awtomatikong permiso ang mga bagong table.
-- Ang RLS policies sa itaas pa rin ang nagbabantay kung aling row ang puwede.
-- Walang permiso ang anon (hindi naka-login): sa leaderboard() lang sila nakakabasa.
grant select, insert, update on public.profiles to authenticated;
grant select on public.xp_events to authenticated;

-- ───────────── add_xp: nagdadagdag ng XP na may limitasyon ─────────────
-- Maximum bawat beses: usapan 100, quiz 10, salita 30, grammar 20, test 100.
-- Lahat: hanggang 500 bawat araw (oras sa Pilipinas).
create or replace function public.add_xp(p_source text, p_ref text, p_points int)
returns int
language plpgsql
security definer
set search_path = public
as $$
declare
  uid uuid := auth.uid();
  max_points int;
  today_total int;
  granted int;
begin
  if uid is null then
    raise exception 'Kailangang naka-login';
  end if;

  max_points := case p_source
    when 'usapan' then 100
    when 'quiz' then 10
    when 'salita' then 30
    when 'grammar' then 20
    when 'test' then 100
    else null
  end;
  if max_points is null then
    raise exception 'Maling source: %', p_source;
  end if;

  granted := least(greatest(coalesce(p_points, 0), 0), max_points);

  select coalesce(sum(points), 0) into today_total
  from xp_events
  where user_id = uid
    and created_at >= date_trunc('day', now() at time zone 'Asia/Manila') at time zone 'Asia/Manila';

  granted := least(granted, greatest(500 - today_total, 0));

  if granted > 0 then
    insert into xp_events (user_id, source, ref, points)
    values (uid, p_source, left(coalesce(p_ref, ''), 40), granted);
  end if;

  return granted;
end;
$$;

revoke all on function public.add_xp(text, text, int) from public, anon;
grant execute on function public.add_xp(text, text, int) to authenticated;

-- ───────────── leaderboard: top players + ang sarili mong puwesto ─────────────
-- p_period: 'week' (nagre-reset tuwing Lunes, oras sa Pilipinas) o 'all'.
create or replace function public.leaderboard(p_period text default 'week', p_limit int default 50)
returns table (rank bigint, palayaw text, xp bigint, is_me boolean)
language sql
stable
security definer
set search_path = public
as $$
  with since as (
    select case
      when p_period = 'week'
        then date_trunc('week', now() at time zone 'Asia/Manila') at time zone 'Asia/Manila'
      else '-infinity'::timestamptz
    end as t
  ),
  totals as (
    select e.user_id, sum(e.points)::bigint as xp
    from xp_events e, since
    where e.created_at >= since.t
    group by e.user_id
    having sum(e.points) > 0
  ),
  ranked as (
    select rank() over (order by t.xp desc) as rank, p.palayaw, t.xp, t.user_id
    from totals t
    join profiles p on p.id = t.user_id
  )
  select r.rank, r.palayaw, r.xp, coalesce(r.user_id = auth.uid(), false) as is_me
  from ranked r
  where r.rank <= least(greatest(p_limit, 1), 100)
     or r.user_id = auth.uid()
  order by r.rank, r.palayaw;
$$;

grant execute on function public.leaderboard(text, int) to anon, authenticated;

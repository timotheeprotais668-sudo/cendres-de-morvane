-- Les Cendres de Morvane : sauvegarde en ligne, classement, arène contre de vrais joueurs
-- A coller tel quel dans Supabase > SQL Editor > New query, puis Run.
-- A lancer APRES schema.sql et grants.sql (les guildes).

-- ---------- sauvegardes ----------
create table if not exists public.saves (
  user_id uuid primary key default auth.uid() references auth.users on delete cascade,
  code text not null unique check (code ~ '^[A-Z0-9]{4}-[A-Z0-9]{4}-[A-Z0-9]{4}$'),
  data jsonb not null check (pg_column_size(data) < 2000000),
  updated_at timestamptz not null default now()
);
alter table public.saves enable row level security;
drop policy if exists saves_own on public.saves;
create policy saves_own on public.saves for all to authenticated
  using (user_id = auth.uid()) with check (user_id = auth.uid());

-- ---------- profils publics (classement + adversaires d'arene) ----------
create table if not exists public.players (
  user_id uuid primary key default auth.uid() references auth.users on delete cascade,
  nick text not null check (char_length(nick) between 1 and 18),
  title text not null default '' check (char_length(title) <= 40),
  av text check (char_length(av) <= 24),
  pow int not null default 0 check (pow between 0 and 50000000),
  glory int not null default 0 check (glory between 0 and 1000000),
  tower int not null default 0 check (tower between 0 and 1000),
  camp int not null default 0 check (camp between 0 and 1000),
  crypt int not null default 0 check (crypt between 0 and 1000),
  clan_dmg bigint not null default 0 check (clan_dmg between 0 and 1000000000000),
  clan_week text not null default '',
  heroes int not null default 0 check (heroes between 0 and 1000),
  leg int not null default 0 check (leg between 0 and 1000),
  team jsonb check (pg_column_size(team) < 60000),
  updated_at timestamptz not null default now()
);
create index if not exists players_pow   on public.players (pow desc);
create index if not exists players_glory on public.players (glory desc);
create index if not exists players_tower on public.players (tower desc);
create index if not exists players_camp  on public.players (camp desc);
create index if not exists players_crypt on public.players (crypt desc);
create index if not exists players_leg   on public.players (leg desc);
create index if not exists players_clan  on public.players (clan_week, clan_dmg desc);
alter table public.players enable row level security;
drop policy if exists players_read on public.players;
drop policy if exists players_ins  on public.players;
drop policy if exists players_upd  on public.players;
drop policy if exists players_del  on public.players;
create policy players_read on public.players for select to authenticated using (true);
create policy players_ins  on public.players for insert to authenticated with check (user_id = auth.uid());
create policy players_upd  on public.players for update to authenticated using (user_id = auth.uid()) with check (user_id = auth.uid());
create policy players_del  on public.players for delete to authenticated using (user_id = auth.uid());

grant select, insert, update, delete on public.saves   to authenticated;
grant select, insert, update, delete on public.players to authenticated;

-- ---------- recuperer une partie avec son code ----------
-- Le compte qui entre le code devient proprietaire de la sauvegarde,
-- du profil public et de la place en guilde de l'ancien compte.
create or replace function public.restore_save(p_code text) returns jsonb
language plpgsql security definer set search_path = public as $$
declare r public.saves; me uuid := auth.uid(); old uuid;
begin
  if me is null then raise exception 'not signed in'; end if;
  select * into r from public.saves where code = upper(trim(p_code));
  if not found then return null; end if;
  old := r.user_id;
  if old = me then return r.data; end if;
  delete from public.saves   where user_id = me;
  delete from public.players where user_id = me;
  update public.saves   set user_id = me where user_id = old;
  update public.players set user_id = me where user_id = old;
  if exists (select 1 from public.members where user_id = old) then
    delete from public.members where user_id = me;
    update public.members set user_id = me where user_id = old;
  end if;
  update public.guilds set owner = me where owner = old;
  update public.chat   set user_id = me where user_id = old;
  update public.gifts  set from_user = me where from_user = old;
  update public.gifts  set to_user = me where to_user = old;
  return r.data;
end $$;
revoke all on function public.restore_save(text) from public;
grant execute on function public.restore_save(text) to authenticated;

-- ---------- classement des guildes (points de la semaine) ----------
create or replace function public.guild_top(w text) returns table (id uuid, name text, pts bigint, n int)
language sql stable security definer set search_path = public as $$
  select g.id, g.name,
         coalesce(sum(m.pts) filter (where m.week = w), 0)::bigint as pts,
         count(m.user_id)::int as n
  from public.guilds g left join public.members m on m.guild_id = g.id
  group by g.id, g.name
  order by pts desc, n desc
  limit 50
$$;
grant execute on function public.guild_top(text) to authenticated;

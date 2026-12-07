-- Les Cendres de Morvane : guildes v2 (boss commun, niveau, tresor, rangs, recrutement, classement hebdo)
-- A coller tel quel dans Supabase > SQL Editor > New query, puis Run. Se lance APRES schema.sql et joueurs.sql.
-- Peut etre relance sans risque.

-- ---------- nouvelles colonnes ----------
alter table public.guilds  add column if not exists xp bigint not null default 0;
alter table public.guilds  add column if not exists open boolean not null default true;
alter table public.guilds  add column if not exists min_lvl int not null default 1;
alter table public.guilds  add column if not exists boss_lvl int not null default 1;
alter table public.guilds  add column if not exists banner int not null default 1;
do $$ begin alter table public.guilds add constraint guilds_banner_ck check (banner between 1 and 10); exception when duplicate_object then null; end $$;
alter table public.guilds  add column if not exists boss_dmg bigint not null default 0;
alter table public.members add column if not exists rank text not null default 'membre';
alter table public.members add column if not exists don bigint not null default 0;
alter table public.chat    add column if not exists kind text not null default '';
do $$ begin
  alter table public.members add constraint members_rank_ck check (rank in ('membre','officier'));
exception when duplicate_object then null; end $$;
do $$ begin
  alter table public.guilds add constraint guilds_min_ck check (min_lvl between 1 and 100);
exception when duplicate_object then null; end $$;

-- ---------- regles du niveau de guilde (memes valeurs que js/guildes.js : GLX) ----------
create or replace function public.guild_lvl(x bigint) returns int
language sql immutable as $$
  select count(*)::int from unnest(array[0,1000,2500,5000,9000,15000,24000,36000,52000,75000]) t where t <= x
$$;
create or replace function public.guild_cap(g uuid) returns int
language sql stable security definer set search_path = public as $$
  select 20 + case when public.guild_lvl(xp) >= 3 then 5 else 0 end + case when public.guild_lvl(xp) >= 7 then 5 else 0 end
  from public.guilds where id = g
$$;
create or replace function public.guild_gifts(g uuid) returns int
language sql stable security definer set search_path = public as $$
  select 3 + case when public.guild_lvl(xp) >= 5 then 1 else 0 end + case when public.guild_lvl(xp) >= 9 then 1 else 0 end
  from public.guilds where id = g
$$;
create or replace function public.guild_tries(g uuid) returns int
language sql stable security definer set search_path = public as $$
  select 2 + case when public.guild_lvl(xp) >= 4 then 1 else 0 end from public.guilds where id = g
$$;
create or replace function public.boss_hp(l int) returns bigint
language sql immutable as $$ select round(1500000 * power(1.45, l - 1))::bigint $$;
create or replace function public.my_rank() returns text
language sql stable security definer set search_path = public as $$
  select case when exists (select 1 from public.guilds g join public.members m on m.guild_id = g.id where m.user_id = auth.uid() and g.owner = auth.uid()) then 'chef'
              else (select rank from public.members where user_id = auth.uid()) end
$$;
create or replace function public.guild_open(g uuid) returns boolean
language sql stable security definer set search_path = public as $$ select open from public.guilds where id = g $$;

-- ---------- protection : xp, boss et rangs ne changent que par les fonctions ci-dessous ----------
create or replace function public.guilds_protect() returns trigger
language plpgsql as $$
begin
  if coalesce(current_setting('morvane.priv', true), '') <> '1' then
    if tg_op = 'INSERT' then new.xp := 0; new.boss_lvl := 1; new.boss_dmg := 0;
    else new.xp := old.xp; new.boss_lvl := old.boss_lvl; new.boss_dmg := old.boss_dmg; end if;
  end if;
  return new;
end $$;
drop trigger if exists guilds_protect on public.guilds;
create trigger guilds_protect before insert or update on public.guilds for each row execute function public.guilds_protect();

create or replace function public.members_protect() returns trigger
language plpgsql as $$
begin
  if coalesce(current_setting('morvane.priv', true), '') <> '1' then
    if tg_op = 'INSERT' then new.rank := 'membre'; new.don := 0;
    else new.rank := old.rank; new.don := old.don; end if;
  end if;
  return new;
end $$;
drop trigger if exists members_protect on public.members;
create trigger members_protect before insert or update on public.members for each row execute function public.members_protect();

-- ---------- politiques mises a jour ----------
drop policy if exists members_join  on public.members;
create policy members_join on public.members for insert to authenticated with check (
  user_id = auth.uid() and public.guild_size(guild_id) < public.guild_cap(guild_id)
  and (public.guild_open(guild_id) or exists (select 1 from public.guilds g where g.id = guild_id and g.owner = auth.uid())));
drop policy if exists members_leave on public.members;
create policy members_leave on public.members for delete to authenticated using (
  user_id = auth.uid()
  or exists (select 1 from public.guilds g where g.id = guild_id and g.owner = auth.uid())
  or (guild_id = public.my_guild() and rank = 'membre' and public.my_rank() = 'officier'
      and user_id <> (select owner from public.guilds where id = guild_id)));
drop policy if exists gifts_send on public.gifts;
create policy gifts_send on public.gifts for insert to authenticated with check (
  from_user = auth.uid() and guild_id = public.my_guild() and to_user <> auth.uid()
  and to_user in (select m.user_id from public.members m where m.guild_id = public.my_guild())
  and public.gifts_today() < public.guild_gifts(guild_id));
drop policy if exists chat_delete on public.chat;
create policy chat_delete on public.chat for delete to authenticated using (
  user_id = auth.uid() or (guild_id = public.my_guild() and public.my_rank() in ('chef','officier')));
-- un joueur ne peut pas ecrire un message systeme a la main
drop policy if exists chat_write on public.chat;
create policy chat_write on public.chat for insert to authenticated with check (user_id = auth.uid() and guild_id = public.my_guild() and kind = '');

-- ---------- messages systeme dans le chat ----------
create or replace function public.guild_say(g uuid, body text) returns void
language sql security definer set search_path = public as $$
  insert into public.chat (guild_id, user_id, nick, body, kind)
  select g, coalesce(auth.uid(), (select owner from public.guilds where id = g)), 'Morvane', left(body, 300), 'sys'
$$;
revoke all on function public.guild_say(uuid, text) from public, anon, authenticated;

create or replace function public.members_news() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  if not exists (select 1 from public.guilds where id = coalesce(new.guild_id, old.guild_id)) then return null; end if;
  if tg_op = 'INSERT' then perform public.guild_say(new.guild_id, new.nick || ' rejoint la guilde.');
  elsif tg_op = 'DELETE' then perform public.guild_say(old.guild_id, old.nick || ' a quitté la guilde.'); end if;
  return null;
end $$;
drop trigger if exists members_news on public.members;
create trigger members_news after insert or delete on public.members for each row execute function public.members_news();

-- ---------- rangs et reglages ----------
create or replace function public.guild_set_rank(u uuid, r text) returns void
language plpgsql security definer set search_path = public as $$
declare g uuid := public.my_guild(); n text;
begin
  if public.my_rank() <> 'chef' then raise exception 'Seul le chef peut nommer des officiers.'; end if;
  if r not in ('membre','officier') then raise exception 'Rang inconnu.'; end if;
  perform set_config('morvane.priv', '1', true);
  update public.members set rank = r where user_id = u and guild_id = g returning nick into n;
  perform set_config('morvane.priv', '', true);
  if n is null then raise exception 'Membre introuvable.'; end if;
  perform public.guild_say(g, n || case when r = 'officier' then ' devient officier.' else ' redevient membre.' end);
end $$;

create or replace function public.guild_edit(p_motto text, p_open boolean, p_min int) returns void
language plpgsql security definer set search_path = public as $$
begin
  if public.my_rank() not in ('chef','officier') then raise exception 'Réservé au chef et aux officiers.'; end if;
  update public.guilds set motto = left(coalesce(p_motto, ''), 80), open = coalesce(p_open, true), min_lvl = greatest(1, least(100, coalesce(p_min, 1)))
  where id = public.my_guild();
end $$;

-- ---------- recrutement sur demande ----------
create table if not exists public.guild_reqs (
  user_id uuid primary key default auth.uid() references auth.users on delete cascade,
  guild_id uuid not null references public.guilds on delete cascade,
  nick text not null check (char_length(nick) between 2 and 18),
  title text not null default '' check (char_length(title) <= 40),
  lvl int not null default 1 check (lvl between 1 and 100),
  pow int not null default 0 check (pow between 0 and 10000000),
  created_at timestamptz not null default now()
);
alter table public.guild_reqs enable row level security;
drop policy if exists reqs_read on public.guild_reqs;
create policy reqs_read on public.guild_reqs for select to authenticated using (
  user_id = auth.uid() or (guild_id = public.my_guild() and public.my_rank() in ('chef','officier')));
drop policy if exists reqs_ask on public.guild_reqs;
create policy reqs_ask on public.guild_reqs for insert to authenticated with check (user_id = auth.uid() and public.my_guild() is null);
drop policy if exists reqs_del on public.guild_reqs;
create policy reqs_del on public.guild_reqs for delete to authenticated using (
  user_id = auth.uid() or (guild_id = public.my_guild() and public.my_rank() in ('chef','officier')));

create or replace function public.guild_accept(u uuid) returns void
language plpgsql security definer set search_path = public as $$
declare g uuid := public.my_guild(); q public.guild_reqs;
begin
  if public.my_rank() not in ('chef','officier') then raise exception 'Réservé au chef et aux officiers.'; end if;
  select * into q from public.guild_reqs where user_id = u and guild_id = g;
  if q.user_id is null then raise exception 'Demande introuvable.'; end if;
  if public.guild_size(g) >= public.guild_cap(g) then raise exception 'La guilde est pleine.'; end if;
  delete from public.guild_reqs where user_id = u;
  if exists (select 1 from public.members where user_id = u) then raise exception 'Ce joueur a déjà une guilde.'; end if;
  insert into public.members (user_id, guild_id, nick, title, lvl, pow, week, pts) values (u, g, q.nick, q.title, q.lvl, q.pow, '', 0);
end $$;

-- ---------- boss de guilde commun ----------
create table if not exists public.guild_hits (
  id bigint generated always as identity primary key,
  guild_id uuid not null references public.guilds on delete cascade,
  user_id uuid not null default auth.uid() references auth.users on delete cascade,
  nick text not null,
  boss_lvl int not null,
  dmg bigint not null check (dmg >= 0),
  day date not null default current_date,
  created_at timestamptz not null default now()
);
create index if not exists hits_guild on public.guild_hits (guild_id, boss_lvl);
create index if not exists hits_user on public.guild_hits (user_id, day);
alter table public.guild_hits enable row level security;
drop policy if exists hits_read on public.guild_hits;
create policy hits_read on public.guild_hits for select to authenticated using (guild_id = public.my_guild() or user_id = auth.uid());

create or replace function public.guild_boss_hit(p_dmg bigint) returns json
language plpgsql security definer set search_path = public as $$
declare g uuid := public.my_guild(); gl public.guilds; n text; d bigint; killed boolean := false; hp bigint;
begin
  if g is null then raise exception 'Tu n’as pas de guilde.'; end if;
  if (select count(*) from public.guild_hits where user_id = auth.uid() and day = current_date) >= public.guild_tries(g) then
    raise exception 'Plus d’essai aujourd’hui.'; end if;
  select * into gl from public.guilds where id = g for update;
  select nick into n from public.members where user_id = auth.uid();
  hp := public.boss_hp(gl.boss_lvl);
  d := greatest(0, least(coalesce(p_dmg, 0), hp, 60000000));
  insert into public.guild_hits (guild_id, nick, boss_lvl, dmg) values (g, n, gl.boss_lvl, d);
  perform set_config('morvane.priv', '1', true);
  update public.members set don = don + least(100, d / 20000) where user_id = auth.uid();
  if gl.boss_dmg + d >= hp then
    killed := true;
    update public.guilds set boss_lvl = boss_lvl + 1, boss_dmg = 0, xp = xp + 300 + least(100, d / 20000) where id = g;
  else
    update public.guilds set boss_dmg = boss_dmg + d, xp = xp + least(100, d / 20000) where id = g;
  end if;
  perform set_config('morvane.priv', '', true);
  if killed then perform public.guild_say(g, 'Le boss de niveau ' || gl.boss_lvl || ' est tombé ! Chaque participant peut récupérer son coffre au Gouffre.'); end if;
  select * into gl from public.guilds where id = g;
  return json_build_object('lvl', gl.boss_lvl, 'dmg', gl.boss_dmg, 'killed', killed, 'hit', d);
end $$;

-- ---------- tresor (dons) ----------
create table if not exists public.guild_dons (
  user_id uuid not null default auth.uid() references auth.users on delete cascade,
  day date not null default current_date,
  om int not null default 0,
  gem int not null default 0,
  primary key (user_id, day)
);
alter table public.guild_dons enable row level security;
drop policy if exists dons_read on public.guild_dons;
create policy dons_read on public.guild_dons for select to authenticated using (user_id = auth.uid());

create or replace function public.guild_donate(p_om int, p_gem int) returns json
language plpgsql security definer set search_path = public as $$
declare g uuid := public.my_guild(); r public.guild_dons; o int := greatest(0, coalesce(p_om, 0)); e int := greatest(0, coalesce(p_gem, 0)); x int; n text;
begin
  if g is null then raise exception 'Tu n’as pas de guilde.'; end if;
  insert into public.guild_dons (user_id, day) values (auth.uid(), current_date) on conflict do nothing;
  select * into r from public.guild_dons where user_id = auth.uid() and day = current_date for update;
  if r.om + o > 2000 or r.gem + e > 10 then raise exception 'Limite de dons du jour atteinte.'; end if;
  if o = 0 and e = 0 then raise exception 'Rien à donner.'; end if;
  update public.guild_dons set om = om + o, gem = gem + e where user_id = auth.uid() and day = current_date;
  x := o / 20 + e * 10;
  perform set_config('morvane.priv', '1', true);
  update public.guilds set xp = xp + x where id = g;
  update public.members set don = don + x where user_id = auth.uid() returning nick into n;
  perform set_config('morvane.priv', '', true);
  return json_build_object('xp', x, 'om', r.om + o, 'gem', r.gem + e);
end $$;

-- ---------- classement hebdo : on garde les points de chaque semaine ----------
create table if not exists public.guild_week (
  user_id uuid not null references auth.users on delete cascade,
  week text not null,
  guild_id uuid not null references public.guilds on delete cascade,
  pts int not null default 0,
  primary key (user_id, week)
);
create index if not exists gweek_w on public.guild_week (week, guild_id);
alter table public.guild_week enable row level security;
drop policy if exists gweek_read on public.guild_week;
create policy gweek_read on public.guild_week for select to authenticated using (user_id = auth.uid());

create or replace function public.members_week() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  if new.week <> '' then
    insert into public.guild_week (user_id, week, guild_id, pts) values (new.user_id, new.week, new.guild_id, new.pts)
    on conflict (user_id, week) do update set guild_id = excluded.guild_id, pts = excluded.pts;
  end if;
  return null;
end $$;
drop trigger if exists members_week on public.members;
create trigger members_week after insert or update on public.members for each row execute function public.members_week();
insert into public.guild_week (user_id, week, guild_id, pts)
  select user_id, week, guild_id, pts from public.members where week <> '' on conflict do nothing;

drop function if exists public.guild_top(text);
create or replace function public.guild_top(w text) returns table (id uuid, name text, pts bigint, n int, lvl int, banner int)
language sql stable security definer set search_path = public as $$
  select g.id, g.name, coalesce((select sum(k.pts) from public.guild_week k where k.guild_id = g.id and k.week = w), 0)::bigint as pts,
         public.guild_size(g.id) as n, public.guild_lvl(g.xp) as lvl, g.banner
  from public.guilds g
  order by pts desc, n desc
  limit 50
$$;

-- ---------- droits d'acces ----------
grant select, insert, update, delete on public.guild_reqs to authenticated;
grant select on public.guild_hits, public.guild_dons, public.guild_week to authenticated;
grant usage, select on all sequences in schema public to authenticated;
grant execute on function public.guild_lvl(bigint), public.guild_cap(uuid), public.guild_gifts(uuid), public.guild_tries(uuid), public.boss_hp(int),
  public.my_rank(), public.guild_open(uuid), public.guild_set_rank(uuid, text), public.guild_edit(text, boolean, int),
  public.guild_accept(uuid), public.guild_boss_hit(bigint), public.guild_donate(int, int), public.guild_top(text) to authenticated;

-- ---------- temps reel (le boss et les demandes se mettent a jour en direct) ----------
do $$ begin alter publication supabase_realtime add table public.guilds; exception when duplicate_object then null; end $$;
do $$ begin alter publication supabase_realtime add table public.guild_reqs; exception when duplicate_object then null; end $$;

-- ---------- menage : plus de messages automatiques pour les dons et les coups au boss ----------
delete from public.chat where kind = 'sys' and (body like '% verse %' or body like '% inflige %');

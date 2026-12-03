-- Les Cendres de Morvane : guildes multijoueur
-- A coller tel quel dans Supabase > SQL Editor > New query, puis Run.

-- ---------- tables ----------
create table if not exists public.guilds (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(name) between 3 and 24),
  motto text not null default '' check (char_length(motto) <= 80),
  owner uuid not null default auth.uid() references auth.users on delete cascade,
  created_at timestamptz not null default now()
);
create unique index if not exists guilds_name_uq on public.guilds (lower(name));

create table if not exists public.members (
  user_id uuid primary key default auth.uid() references auth.users on delete cascade,
  guild_id uuid not null references public.guilds on delete cascade,
  nick text not null check (char_length(nick) between 2 and 18),
  title text not null default '' check (char_length(title) <= 40),
  lvl int not null default 1 check (lvl between 1 and 100),
  pow int not null default 0 check (pow between 0 and 10000000),
  week text not null default '',
  pts int not null default 0 check (pts between 0 and 100000),
  joined_at timestamptz not null default now(),
  seen_at timestamptz not null default now()
);
create index if not exists members_guild on public.members (guild_id);

create table if not exists public.chat (
  id bigint generated always as identity primary key,
  guild_id uuid not null references public.guilds on delete cascade,
  user_id uuid not null default auth.uid() references auth.users on delete cascade,
  nick text not null check (char_length(nick) between 1 and 18),
  body text not null check (char_length(body) between 1 and 300),
  created_at timestamptz not null default now()
);
create index if not exists chat_guild on public.chat (guild_id, id desc);

create table if not exists public.gifts (
  id bigint generated always as identity primary key,
  guild_id uuid not null references public.guilds on delete cascade,
  from_user uuid not null default auth.uid() references auth.users on delete cascade,
  from_nick text not null check (char_length(from_nick) between 1 and 18),
  to_user uuid not null references auth.users on delete cascade,
  amount int not null default 150 check (amount = 150),
  day date not null default current_date,
  claimed boolean not null default false,
  created_at timestamptz not null default now()
);
create index if not exists gifts_to on public.gifts (to_user, claimed);

-- ---------- fonctions utilitaires (contournent la RLS de facon controlee) ----------
create or replace function public.my_guild() returns uuid
language sql stable security definer set search_path = public as
$$ select guild_id from public.members where user_id = auth.uid() $$;

create or replace function public.guild_size(g uuid) returns int
language sql stable security definer set search_path = public as
$$ select count(*)::int from public.members where guild_id = g $$;

create or replace function public.gifts_today() returns int
language sql stable security definer set search_path = public as
$$ select count(*)::int from public.gifts where from_user = auth.uid() and day = current_date $$;

-- ---------- securite (Row Level Security) ----------
alter table public.guilds  enable row level security;
alter table public.members enable row level security;
alter table public.chat    enable row level security;
alter table public.gifts   enable row level security;

-- guildes : tout le monde connecte les voit, seul le chef les modifie
create policy guilds_read   on public.guilds for select to authenticated using (true);
create policy guilds_create on public.guilds for insert to authenticated with check (owner = auth.uid() and public.my_guild() is null);
create policy guilds_edit   on public.guilds for update to authenticated using (owner = auth.uid())
  with check (owner in (select m.user_id from public.members m where m.guild_id = id));
create policy guilds_delete on public.guilds for delete to authenticated using (owner = auth.uid());

-- membres : visibles par tous, chacun ecrit sa propre ligne, 20 membres max, le chef peut exclure
create policy members_read  on public.members for select to authenticated using (true);
create policy members_join  on public.members for insert to authenticated
  with check (user_id = auth.uid() and public.guild_size(guild_id) < 20);
create policy members_self  on public.members for update to authenticated
  using (user_id = auth.uid()) with check (user_id = auth.uid() and guild_id = public.my_guild());
create policy members_leave on public.members for delete to authenticated
  using (user_id = auth.uid() or exists (select 1 from public.guilds g where g.id = guild_id and g.owner = auth.uid()));

-- chat : lisible et ecrit uniquement par les membres de la guilde
create policy chat_read   on public.chat for select to authenticated using (guild_id = public.my_guild());
create policy chat_write  on public.chat for insert to authenticated with check (user_id = auth.uid() and guild_id = public.my_guild());
create policy chat_delete on public.chat for delete to authenticated
  using (user_id = auth.uid() or exists (select 1 from public.guilds g where g.id = guild_id and g.owner = auth.uid()));

-- cadeaux : 3 par jour, seulement a un membre de sa guilde, le destinataire les recupere
create policy gifts_read  on public.gifts for select to authenticated using (to_user = auth.uid() or from_user = auth.uid());
create policy gifts_send  on public.gifts for insert to authenticated with check (
  from_user = auth.uid() and guild_id = public.my_guild() and to_user <> auth.uid()
  and to_user in (select m.user_id from public.members m where m.guild_id = public.my_guild())
  and public.gifts_today() < 3);
create policy gifts_claim on public.gifts for update to authenticated using (to_user = auth.uid()) with check (to_user = auth.uid());

-- ---------- anti-spam et menage du chat ----------
create or replace function public.chat_guard() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  if (select count(*) from public.chat where user_id = new.user_id and created_at > now() - interval '15 seconds') >= 5 then
    raise exception 'Trop de messages, patiente quelques secondes.';
  end if;
  delete from public.chat where guild_id = new.guild_id and created_at < now() - interval '14 days';
  return new;
end $$;
drop trigger if exists chat_guard on public.chat;
create trigger chat_guard before insert on public.chat for each row execute function public.chat_guard();

-- ---------- droits d'acces ----------
grant usage on schema public to authenticated;
grant select, insert, update, delete on public.guilds, public.members, public.chat, public.gifts to authenticated;
grant usage, select on all sequences in schema public to authenticated;
grant execute on function public.my_guild(), public.guild_size(uuid), public.gifts_today() to authenticated;

-- ---------- temps reel ----------
alter publication supabase_realtime add table public.chat, public.members, public.gifts;

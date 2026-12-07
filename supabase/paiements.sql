-- Les Cendres de Morvane : achats réels (Stripe)
-- A coller dans Supabase > SQL Editor > New query, puis Run (après joueurs.sql).
-- Les lignes sont écrites uniquement par la fonction stripe-webhook (clé service), jamais par le jeu.

create table if not exists public.purchases (
  id uuid primary key default gen_random_uuid(),
  session_id text not null unique,
  user_id uuid not null references auth.users on delete cascade,
  item text not null check (char_length(item) <= 40),
  amount int not null,
  currency text not null default 'chf',
  claimed boolean not null default false,
  created_at timestamptz not null default now(),
  claimed_at timestamptz
);
create index if not exists purchases_user on public.purchases (user_id, claimed);
alter table public.purchases enable row level security;
drop policy if exists purchases_read on public.purchases;
create policy purchases_read on public.purchases for select to authenticated using (user_id = auth.uid());
-- pas de policy insert/update : seul le service role (webhook) écrit, et le joueur passe par claim_purchase.

create or replace function public.claim_purchase(p_id uuid)
returns text language plpgsql security definer set search_path = public as $$
declare v_item text;
begin
  update public.purchases set claimed = true, claimed_at = now()
   where id = p_id and user_id = auth.uid() and not claimed
   returning item into v_item;
  return v_item; -- null si déjà récupéré ou pas à toi
end $$;
revoke all on function public.claim_purchase(uuid) from public, anon;
grant execute on function public.claim_purchase(uuid) to authenticated;

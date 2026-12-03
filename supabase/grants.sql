-- Droits d'acces pour les joueurs connectes (a lancer une fois dans SQL Editor)
grant usage on schema public to authenticated;
grant select, insert, update, delete on public.guilds, public.members, public.chat, public.gifts to authenticated;
grant usage, select on all sequences in schema public to authenticated;
grant execute on function public.my_guild(), public.guild_size(uuid), public.gifts_today() to authenticated;

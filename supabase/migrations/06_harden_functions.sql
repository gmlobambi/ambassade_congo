-- search_path pinned in 01; handle_new_user EXECUTE revoked in 01.
-- (kept for history) ensure trigger helper search_path and revoke RPC execute.
create or replace function public.set_updated_at()
returns trigger language plpgsql
set search_path = public as $$
begin new.updated_at = now(); return new; end;
$$;

revoke execute on function public.handle_new_user() from anon, authenticated, public;

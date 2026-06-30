-- Public dossier tracking by number: exposes only status + timeline, no PII.
create or replace function public.suivi_dossier(p_numero text)
returns json
language sql security definer stable
set search_path = public
as $$
  select json_build_object(
    'numero', d.numero,
    'type_service', d.type_service,
    'statut', d.statut,
    'created_at', d.created_at,
    'etapes', coalesce(
      (select json_agg(json_build_object('statut', e.statut, 'note', e.note, 'created_at', e.created_at) order by e.created_at)
       from public.dossier_etapes e where e.dossier_id = d.id), '[]'::json)
  )
  from public.dossiers d
  where d.numero = upper(trim(p_numero))
  limit 1;
$$;

grant execute on function public.suivi_dossier(text) to anon, authenticated;

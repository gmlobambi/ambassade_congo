-- Public form submissions via the publishable (anon) key, guarded so privileged
-- columns cannot be forged.

grant insert on public.enregistrements   to anon;
grant insert on public.dossiers          to anon;
grant insert on public.dossier_etapes    to anon;
grant insert on public.annuaire          to anon;
grant insert on public.messages_contact  to anon, authenticated;

create policy "enreg_public_insert" on public.enregistrements
  for insert to anon, authenticated
  with check (statut = 'en_attente_validation' and (user_id is null or user_id = auth.uid()));

create policy "dossiers_public_insert" on public.dossiers
  for insert to anon, authenticated
  with check (statut in ('recu','en_attente_verification_paiement')
              and (user_id is null or user_id = auth.uid()));

create policy "etapes_public_insert" on public.dossier_etapes
  for insert to anon, authenticated with check (true);

create policy "annuaire_public_insert" on public.annuaire
  for insert to anon, authenticated with check (valide = false);

create policy "messages_public_insert" on public.messages_contact
  for insert to anon, authenticated with check (true);

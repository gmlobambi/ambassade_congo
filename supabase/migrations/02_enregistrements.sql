create table public.enregistrements (
  id               uuid primary key default gen_random_uuid(),
  numero           text unique not null,
  nom              text not null,
  prenom           text not null,
  passeport        text not null,
  passeport_exp    date not null,
  ville_maroc      text not null,
  adresse_maroc    text not null,
  raison_sejour    text not null,
  date_arrivee     date not null,
  duree_sejour     text,
  telephone        text not null,
  email            text not null,
  situation_fam    text,
  nb_charges       integer not null default 0,
  urgence_contact  text,
  statut           text not null default 'en_attente_validation'
                   check (statut in ('en_attente_validation','valide','rejete','expire')),
  user_id          uuid references auth.users(id) on delete set null,
  created_at       timestamptz not null default now(),
  updated_at       timestamptz not null default now()
);

create index idx_enregistrements_statut on public.enregistrements(statut);
create index idx_enregistrements_user on public.enregistrements(user_id);

create trigger trg_enregistrements_updated
  before update on public.enregistrements
  for each row execute function public.set_updated_at();

grant select on public.enregistrements to authenticated;
grant all on public.enregistrements to service_role;

alter table public.enregistrements enable row level security;

create policy "enreg_staff_read" on public.enregistrements
  for select to authenticated
  using (public.is_staff(auth.uid()) or user_id = auth.uid());
create policy "enreg_staff_update" on public.enregistrements
  for update to authenticated
  using (public.is_staff(auth.uid())) with check (public.is_staff(auth.uid()));

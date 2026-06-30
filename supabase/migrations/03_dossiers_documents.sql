create table public.dossiers (
  id              uuid primary key default gen_random_uuid(),
  numero          text unique not null,
  type_service    text not null,
  nom             text not null,
  passeport       text not null,
  email           text not null,
  telephone       text,
  statut          text not null default 'recu'
                  check (statut in ('recu','en_cours','en_attente_piece',
                                    'en_attente_verification_paiement','pret','cloture','rejete')),
  mode_paiement   text not null default 'virement' check (mode_paiement in ('virement','especes')),
  ref_virement    text,
  montant_paye    numeric(10,2),
  user_id         uuid references auth.users(id) on delete set null,
  created_at      timestamptz not null default now(),
  updated_at      timestamptz not null default now()
);
create index idx_dossiers_statut on public.dossiers(statut);
create index idx_dossiers_user on public.dossiers(user_id);
create trigger trg_dossiers_updated before update on public.dossiers
  for each row execute function public.set_updated_at();

create table public.documents_dossier (
  id           uuid primary key default gen_random_uuid(),
  dossier_id   uuid not null references public.dossiers(id) on delete cascade,
  nom_fichier  text not null,
  type_doc     text not null,
  storage_path text not null,
  hash_sha256  text,
  taille_ko    integer,
  uploaded_at  timestamptz not null default now()
);
create index idx_docs_dossier on public.documents_dossier(dossier_id);

create table public.dossier_etapes (
  id          uuid primary key default gen_random_uuid(),
  dossier_id  uuid not null references public.dossiers(id) on delete cascade,
  statut      text not null,
  note        text,
  created_at  timestamptz not null default now()
);
create index idx_etapes_dossier on public.dossier_etapes(dossier_id);

grant select on public.dossiers to authenticated;
grant all on public.dossiers to service_role;
grant select on public.documents_dossier to authenticated;
grant all on public.documents_dossier to service_role;
grant select on public.dossier_etapes to anon, authenticated;
grant all on public.dossier_etapes to service_role;

alter table public.dossiers enable row level security;
alter table public.documents_dossier enable row level security;
alter table public.dossier_etapes enable row level security;

create policy "dossiers_staff_or_owner_read" on public.dossiers
  for select to authenticated using (public.is_staff(auth.uid()) or user_id = auth.uid());
create policy "dossiers_staff_update" on public.dossiers
  for update to authenticated using (public.is_staff(auth.uid())) with check (public.is_staff(auth.uid()));

create policy "docs_staff_or_owner_read" on public.documents_dossier
  for select to authenticated
  using (public.is_staff(auth.uid())
         or exists (select 1 from public.dossiers d where d.id = dossier_id and d.user_id = auth.uid()));

create policy "etapes_read_all" on public.dossier_etapes
  for select to anon, authenticated using (true);

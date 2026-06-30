create table public.actualites (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  titre text not null,
  categorie text not null default 'Communiqué officiel',
  extrait text,
  contenu text not null default '',
  image_url text,
  published boolean not null default false,
  published_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index idx_actualites_pub on public.actualites(published, published_at desc);
create trigger trg_actualites_updated before update on public.actualites
  for each row execute function public.set_updated_at();

create table public.evenements (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  titre text not null,
  description text,
  lieu text,
  date_debut timestamptz not null,
  date_fin timestamptz,
  image_url text,
  published boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index idx_evenements_date on public.evenements(date_debut);
create trigger trg_evenements_updated before update on public.evenements
  for each row execute function public.set_updated_at();

create table public.alertes (
  id uuid primary key default gen_random_uuid(),
  message text not null,
  niveau text not null default 'info' check (niveau in ('info','warning','urgent')),
  actif boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create trigger trg_alertes_updated before update on public.alertes
  for each row execute function public.set_updated_at();

create table public.parametres (
  key text primary key,
  value jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);
create trigger trg_parametres_updated before update on public.parametres
  for each row execute function public.set_updated_at();

create table public.annuaire (
  id uuid primary key default gen_random_uuid(),
  nom text not null,
  type text not null default 'personne' check (type in ('personne','entreprise','association')),
  activite text, ville text, contact text, description text,
  valide boolean not null default false,
  created_at timestamptz not null default now()
);
create index idx_annuaire_valide on public.annuaire(valide);

create table public.messages_contact (
  id uuid primary key default gen_random_uuid(),
  nom text not null, email text not null, objet text, message text not null,
  traite boolean not null default false,
  created_at timestamptz not null default now()
);

grant select on public.actualites to anon, authenticated;
grant all    on public.actualites to service_role;
grant select on public.evenements to anon, authenticated;
grant all    on public.evenements to service_role;
grant select on public.alertes to anon, authenticated;
grant all    on public.alertes to service_role;
grant select on public.parametres to anon, authenticated;
grant all    on public.parametres to service_role;
grant select on public.annuaire to anon, authenticated;
grant all    on public.annuaire to service_role;
grant all    on public.messages_contact to service_role;

alter table public.actualites enable row level security;
alter table public.evenements enable row level security;
alter table public.alertes enable row level security;
alter table public.parametres enable row level security;
alter table public.annuaire enable row level security;
alter table public.messages_contact enable row level security;

create policy "actualites_public_read" on public.actualites
  for select to anon, authenticated using (published = true or public.is_staff(auth.uid()));
create policy "actualites_staff_write" on public.actualites
  for all to authenticated using (public.is_staff(auth.uid())) with check (public.is_staff(auth.uid()));

create policy "evenements_public_read" on public.evenements
  for select to anon, authenticated using (published = true or public.is_staff(auth.uid()));
create policy "evenements_staff_write" on public.evenements
  for all to authenticated using (public.is_staff(auth.uid())) with check (public.is_staff(auth.uid()));

create policy "alertes_public_read" on public.alertes
  for select to anon, authenticated using (actif = true or public.is_staff(auth.uid()));
create policy "alertes_admin_write" on public.alertes
  for all to authenticated using (public.is_admin(auth.uid())) with check (public.is_admin(auth.uid()));

create policy "parametres_public_read" on public.parametres
  for select to anon, authenticated using (true);
create policy "parametres_admin_write" on public.parametres
  for all to authenticated using (public.is_admin(auth.uid())) with check (public.is_admin(auth.uid()));

create policy "annuaire_public_read" on public.annuaire
  for select to anon, authenticated using (valide = true or public.is_staff(auth.uid()));
create policy "annuaire_staff_write" on public.annuaire
  for all to authenticated using (public.is_staff(auth.uid())) with check (public.is_staff(auth.uid()));

create policy "messages_staff_read" on public.messages_contact
  for select to authenticated using (public.is_staff(auth.uid()));

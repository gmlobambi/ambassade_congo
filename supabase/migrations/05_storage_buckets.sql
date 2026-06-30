insert into storage.buckets (id, name, public) values
  ('formulaires-pdf','formulaires-pdf',true),
  ('actualites-media','actualites-media',true),
  ('ambassadeur-photo','ambassadeur-photo',true),
  ('galerie','galerie',true)
on conflict (id) do nothing;

insert into storage.buckets (id, name, public) values
  ('documents-dossiers','documents-dossiers',false),
  ('preuves-paiement','preuves-paiement',false),
  ('enregistrements-docs','enregistrements-docs',false)
on conflict (id) do nothing;

create policy "staff_read_private_buckets" on storage.objects
  for select to authenticated
  using (bucket_id in ('documents-dossiers','preuves-paiement','enregistrements-docs')
         and public.is_staff(auth.uid()));

create policy "staff_write_public_media" on storage.objects
  for all to authenticated
  using (bucket_id in ('formulaires-pdf','actualites-media','ambassadeur-photo','galerie')
         and public.is_staff(auth.uid()))
  with check (bucket_id in ('formulaires-pdf','actualites-media','ambassadeur-photo','galerie')
              and public.is_staff(auth.uid()));

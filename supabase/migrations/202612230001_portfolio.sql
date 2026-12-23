-- Use a dedicated project. A certificate and its file are public on upload.
begin;
create table public.certificates (
 id uuid primary key default gen_random_uuid(),
 title text not null check (length(trim(title)) between 1 and 180),
 issuer text not null check (length(trim(issuer)) between 1 and 180),
 issue_date date not null, category text not null,
 skills text[] not null default '{}', featured boolean not null default false,
 verification_url text check (verification_url ~ '^https://'),
 file_url text not null check (file_url ~ '^https://[a-z0-9-]+\.supabase\.co/storage/v1/object/public/certificate_files/certificates/[a-f0-9-]+\.(pdf|png|jpg|webp)$')
);
alter table public.certificates enable row level security;
revoke all on public.certificates from public, anon, authenticated;
grant select on public.certificates to anon, authenticated;
grant insert on public.certificates to authenticated;
create policy read_published on public.certificates for select to anon, authenticated using (true);
create policy publish_credentials on public.certificates for insert to authenticated
 with check ((select auth.jwt()) -> 'app_metadata' -> 'portfolio_admin' = 'true'::jsonb);
insert into storage.buckets(id,name,public,file_size_limit,allowed_mime_types)
 values ('certificate_files','certificate_files',true,5242880,array['image/jpeg','image/png','image/webp','application/pdf']);
create policy upload_portfolio on storage.objects for insert to authenticated with check (
 bucket_id = 'certificate_files' and name ~ '^certificates/[a-f0-9-]+\.(pdf|png|jpg|webp)$'
 and (select auth.jwt()) -> 'app_metadata' -> 'portfolio_admin' = 'true'::jsonb);
create policy inspect_portfolio on storage.objects for select to authenticated using (
 bucket_id = 'certificate_files' and (select auth.jwt()) -> 'app_metadata' -> 'portfolio_admin' = 'true'::jsonb);
create policy cleanup_portfolio on storage.objects for delete to authenticated using (
 bucket_id = 'certificate_files' and (select auth.jwt()) -> 'app_metadata' -> 'portfolio_admin' = 'true'::jsonb);
commit;

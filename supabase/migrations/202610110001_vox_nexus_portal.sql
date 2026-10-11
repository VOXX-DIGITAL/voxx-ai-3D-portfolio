-- VOX NEXUS client portal: profiles, project briefs, customer-visible updates and private file storage.
-- Apply in Supabase SQL Editor or with `supabase db push` after linking the project.
create extension if not exists pgcrypto;

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text not null default '',
  email text not null default '',
  role text not null default 'customer' check (role in ('customer','admin')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.projects (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  title text not null check (char_length(title) between 2 and 120),
  service_type text not null default 'other' check (service_type in ('website','ai_chatbot','ai_integration','automation','full_stack','other')),
  description text not null check (char_length(description) between 10 and 6000),
  status text not null default 'submitted' check (status in ('submitted','reviewing','needs_info','approved','in_progress','completed','cancelled')),
  budget_range text null check (budget_range is null or budget_range in ('under_5000_inr','5000_15000_inr','15000_40000_inr','40000_plus_inr','not_sure')),
  preferred_timeline text null check (preferred_timeline is null or char_length(preferred_timeline) <= 100),
  reference_url text null check (reference_url is null or (char_length(reference_url) <= 500 and reference_url ~* '^https?://')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.project_updates (
  id uuid primary key default gen_random_uuid(),
  project_id uuid not null references public.projects(id) on delete cascade,
  body text not null check (char_length(body) between 1 and 3000),
  visibility text not null default 'customer' check (visibility in ('customer','internal')),
  created_by uuid not null default auth.uid() references public.profiles(id) on delete restrict,
  created_at timestamptz not null default now()
);

create index if not exists projects_user_created_idx on public.projects(user_id, created_at desc);
create index if not exists projects_status_created_idx on public.projects(status, created_at desc);
create index if not exists project_updates_project_created_idx on public.project_updates(project_id, created_at desc);

create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  insert into public.profiles (id, full_name, email)
  values (
    new.id,
    coalesce(new.raw_user_meta_data ->> 'full_name', new.raw_user_meta_data ->> 'name', ''),
    coalesce(new.email, '')
  )
  on conflict (id) do update set
    email = excluded.email,
    full_name = case when public.profiles.full_name = '' then excluded.full_name else public.profiles.full_name end,
    updated_at = now();
  return new;
end;
$$;

drop trigger if exists on_auth_user_created_vox_profile on auth.users;
create trigger on_auth_user_created_vox_profile
after insert on auth.users
for each row execute procedure public.handle_new_user();

create or replace function public.is_vox_admin()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1 from public.profiles p
    where p.id = (select auth.uid()) and p.role = 'admin'
  );
$$;

alter table public.profiles enable row level security;
alter table public.projects enable row level security;
alter table public.project_updates enable row level security;

-- A user can read/update their own profile. Admins can read all profiles.
drop policy if exists "profile_select_self_or_admin" on public.profiles;
create policy "profile_select_self_or_admin" on public.profiles
for select to authenticated using (id = (select auth.uid()) or (select public.is_vox_admin()));
drop policy if exists "profile_update_self_name_only_admin_or_self" on public.profiles;
create policy "profile_update_self_name_only_admin_or_self" on public.profiles
for update to authenticated using (id = (select auth.uid()) or (select public.is_vox_admin()))
with check (id = (select auth.uid()) or (select public.is_vox_admin()));
-- Role changes are not exposed through the client UI. Grant admin by SQL only.

-- Customers see and create only their own briefs; only admins may change status/other fields.
drop policy if exists "projects_select_owner_or_admin" on public.projects;
create policy "projects_select_owner_or_admin" on public.projects
for select to authenticated using (user_id = (select auth.uid()) or (select public.is_vox_admin()));
drop policy if exists "projects_insert_own" on public.projects;
create policy "projects_insert_own" on public.projects
for insert to authenticated with check (user_id = (select auth.uid()));
drop policy if exists "projects_update_admin_only" on public.projects;
create policy "projects_update_admin_only" on public.projects
for update to authenticated using ((select public.is_vox_admin())) with check ((select public.is_vox_admin()));

-- Project updates are visible to the owning customer only when marked customer-facing.
drop policy if exists "updates_select_owner_customer_or_admin" on public.project_updates;
create policy "updates_select_owner_customer_or_admin" on public.project_updates
for select to authenticated using (
  (select public.is_vox_admin()) or (
    visibility = 'customer' and exists (
      select 1 from public.projects p where p.id = project_id and p.user_id = (select auth.uid())
    )
  )
);
drop policy if exists "updates_insert_admin_only" on public.project_updates;
create policy "updates_insert_admin_or_project_owner" on public.project_updates
for insert to authenticated with check (
  ((select public.is_vox_admin()) and created_by = (select auth.uid()))
  or (visibility = 'customer' and created_by = (select auth.uid()) and exists (
    select 1 from public.projects p where p.id = project_id and p.user_id = (select auth.uid())
  ))
);
drop policy if exists "updates_update_admin_only" on public.project_updates;
create policy "updates_update_admin_only" on public.project_updates
for update to authenticated using ((select public.is_vox_admin())) with check ((select public.is_vox_admin()));
drop policy if exists "updates_delete_admin_only" on public.project_updates;
create policy "updates_delete_admin_only" on public.project_updates
for delete to authenticated using ((select public.is_vox_admin()));

-- Private bucket. Use object path: <project-uuid>/<user-uuid>/<filename>.
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('vox-project-files', 'vox-project-files', false, 15728640,
  array['image/jpeg','image/png','image/webp','application/pdf','text/plain','application/zip','application/x-zip-compressed'])
on conflict (id) do update set public = false, file_size_limit = 15728640,
  allowed_mime_types = excluded.allowed_mime_types;

drop policy if exists "vox_files_read_owner_or_admin" on storage.objects;
create policy "vox_files_read_owner_or_admin" on storage.objects for select to authenticated using (
  bucket_id = 'vox-project-files' and (
    (select public.is_vox_admin()) or (
      (storage.foldername(name))[2] = (select auth.uid())::text and exists (
        select 1 from public.projects p where p.id::text = (storage.foldername(name))[1] and p.user_id = (select auth.uid())
      )
    )
  )
);
drop policy if exists "vox_files_upload_owner" on storage.objects;
create policy "vox_files_upload_owner" on storage.objects for insert to authenticated with check (
  bucket_id = 'vox-project-files' and (storage.foldername(name))[2] = (select auth.uid())::text and exists (
    select 1 from public.projects p where p.id::text = (storage.foldername(name))[1] and p.user_id = (select auth.uid())
  )
);
drop policy if exists "vox_files_update_admin" on storage.objects;
create policy "vox_files_update_admin" on storage.objects for update to authenticated using (bucket_id = 'vox-project-files' and (select public.is_vox_admin())) with check (bucket_id = 'vox-project-files' and (select public.is_vox_admin()));
drop policy if exists "vox_files_delete_admin" on storage.objects;
create policy "vox_files_delete_admin" on storage.objects for delete to authenticated using (bucket_id = 'vox-project-files' and (select public.is_vox_admin()));

-- Keep public schema out of anonymous access; authenticated policies above control all rows.
revoke all on public.profiles, public.projects, public.project_updates from anon;
grant select on public.profiles to authenticated;
grant update (full_name) on public.profiles to authenticated;
grant select, insert, update on public.projects to authenticated;
grant select, insert, update, delete on public.project_updates to authenticated;
revoke all on function public.is_vox_admin() from public, anon;
grant execute on function public.is_vox_admin() to authenticated;

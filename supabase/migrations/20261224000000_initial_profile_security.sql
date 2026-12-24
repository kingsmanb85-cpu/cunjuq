create table public.profiles_private (
  user_id uuid primary key references auth.users (id) on delete cascade,
  preferred_language text not null default 'en'
    check (preferred_language in ('en', 'so')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.username_reservations (
  username text primary key
    check (username ~ '^[a-z0-9][a-z0-9._-]{1,28}[a-z0-9]$'),
  user_id uuid not null unique references auth.users (id) on delete cascade,
  created_at timestamptz not null default now()
);

create table public.public_profiles (
  user_id uuid primary key references auth.users (id) on delete cascade,
  username text not null unique references public.username_reservations (username),
  full_name text not null check (char_length(trim(full_name)) between 2 and 100),
  professional_title text check (professional_title is null or char_length(professional_title) <= 120),
  profession text check (profession is null or char_length(profession) <= 120),
  location text,
  bio jsonb not null default '{}'::jsonb
    check (
      jsonb_typeof(bio) = 'object'
      and char_length(coalesce(bio ->> 'description', '')) <= 5000
    ),
  skill_categories text[] not null default '{}',
  skills text[] not null default '{}',
  experience_summary text,
  work_experience text[] not null default '{}',
  education text[] not null default '{}',
  certificates text[] not null default '{}',
  achievements text[] not null default '{}',
  portfolio jsonb not null default '[]'::jsonb
    check (jsonb_typeof(portfolio) = 'array'),
  services text[] not null default '{}',
  avatar_path text,
  cover_path text,
  contact_email text
    check (contact_email is null or contact_email ~* '^[^[:space:]@]+@[^[:space:]@]+\.[^[:space:]@]+$'),
  contact_phone text
    check (contact_phone is null or contact_phone ~ '^\+?[0-9 ()-]{6,20}$'),
  website_url text
    check (website_url is null or (website_url ~ '^https://' and website_url !~ '^https://[^/]*@')),
  is_public boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create or replace function public.set_updated_at()
returns trigger
language plpgsql
set search_path = pg_catalog, public
as $$
begin
  new.updated_at := now();
  return new;
end;
$$;

create trigger profiles_private_set_updated_at
  before update on public.profiles_private
  for each row execute function public.set_updated_at();

create trigger public_profiles_set_updated_at
  before update on public.public_profiles
  for each row execute function public.set_updated_at();

create index public_profiles_public_username_idx
  on public.public_profiles (username)
  where is_public;

alter table public.profiles_private enable row level security;
alter table public.username_reservations enable row level security;
alter table public.public_profiles enable row level security;

create policy "Owners read private account settings"
  on public.profiles_private for select
  to authenticated
  using (user_id = (select auth.uid()));

create policy "Owners create private account settings"
  on public.profiles_private for insert
  to authenticated
  with check (user_id = (select auth.uid()));

create policy "Owners update private account settings"
  on public.profiles_private for update
  to authenticated
  using (user_id = (select auth.uid()))
  with check (user_id = (select auth.uid()));

create policy "Public can read public profiles"
  on public.public_profiles for select
  to anon, authenticated
  using (is_public or user_id = (select auth.uid()));

create policy "Owners update public profile content"
  on public.public_profiles for update
  to authenticated
  using (user_id = (select auth.uid()))
  with check (user_id = (select auth.uid()));

revoke all on public.profiles_private, public.username_reservations,
  public.public_profiles from anon, authenticated;
grant select (
  username,
  full_name,
  professional_title,
  profession,
  location,
  bio,
  skill_categories,
  skills,
  experience_summary,
  work_experience,
  education,
  certificates,
  achievements,
  portfolio,
  services,
  avatar_path,
  cover_path,
  contact_email,
  contact_phone,
  website_url,
  is_public,
  created_at,
  updated_at
) on public.public_profiles to anon, authenticated;
grant select (user_id) on public.public_profiles to authenticated;
grant update (
  full_name,
  professional_title,
  profession,
  location,
  bio,
  skill_categories,
  skills,
  experience_summary,
  work_experience,
  education,
  certificates,
  achievements,
  portfolio,
  services,
  avatar_path,
  cover_path,
  contact_email,
  contact_phone,
  website_url,
  is_public,
  updated_at
) on public.public_profiles to authenticated;
grant select, insert, update on public.profiles_private to authenticated;

create or replace function public.reserve_username(p_username text)
returns text
language plpgsql
security definer
set search_path = pg_catalog, public
as $$
declare
  caller_id uuid := auth.uid();
  normalized_username text := lower(trim(p_username));
  requested_name text;
  existing_username text;
begin
  if caller_id is null then
    raise exception 'authentication_required' using errcode = '28000';
  end if;

  if normalized_username !~ '^[a-z0-9][a-z0-9._-]{1,28}[a-z0-9]$'
    or normalized_username in ('admin', 'api', 'about', 'auth', 'settings', 'support')
  then
    raise exception 'invalid_username' using errcode = '22023';
  end if;

  select username into existing_username
    from public.username_reservations
    where user_id = caller_id;

  requested_name := nullif(trim(
    (select raw_user_meta_data ->> 'full_name'
      from auth.users where id = caller_id)
  ), '');
  if requested_name is null
    or char_length(requested_name) not between 2 and 100
  then
    requested_name := normalized_username;
  end if;

  if existing_username is not null then
    if existing_username = normalized_username then
      insert into public.profiles_private (user_id)
        values (caller_id)
        on conflict (user_id) do nothing;

      insert into public.public_profiles (user_id, username, full_name)
        values (caller_id, normalized_username, requested_name)
        on conflict (user_id) do nothing;

      if not exists (
        select 1 from public.public_profiles
        where user_id = caller_id and username = normalized_username
      ) then
        raise exception 'username_profile_inconsistent' using errcode = '23514';
      end if;
      return normalized_username;
    end if;
    raise exception 'username_change_requires_review' using errcode = '22023';
  end if;

  begin
    insert into public.username_reservations (username, user_id)
      values (normalized_username, caller_id);
  exception when unique_violation then
    raise exception 'username_unavailable' using errcode = '23505';
  end;

  insert into public.profiles_private (user_id)
    values (caller_id)
    on conflict (user_id) do nothing;

  insert into public.public_profiles (user_id, username, full_name)
    values (caller_id, normalized_username, requested_name);

  return normalized_username;
end;
$$;

revoke all on function public.reserve_username(text) from public, anon;
grant execute on function public.reserve_username(text) to authenticated;

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'profile-images',
  'profile-images',
  false,
  10485760,
  array['image/jpeg', 'image/png', 'image/webp']
);

create policy "Owners read their profile images"
  on storage.objects for select
  to authenticated
  using (
    bucket_id = 'profile-images'
    and (storage.foldername(name))[1] = (select auth.uid())::text
  );

create policy "Owners upload their profile images"
  on storage.objects for insert
  to authenticated
  with check (
    bucket_id = 'profile-images'
    and (storage.foldername(name))[1] = (select auth.uid())::text
    and lower(storage.extension(name)) in ('jpg', 'jpeg', 'png', 'webp')
  );

create policy "Owners update their profile images"
  on storage.objects for update
  to authenticated
  using (
    bucket_id = 'profile-images'
    and (storage.foldername(name))[1] = (select auth.uid())::text
  )
  with check (
    bucket_id = 'profile-images'
    and (storage.foldername(name))[1] = (select auth.uid())::text
    and lower(storage.extension(name)) in ('jpg', 'jpeg', 'png', 'webp')
  );

create policy "Owners delete their profile images"
  on storage.objects for delete
  to authenticated
  using (
    bucket_id = 'profile-images'
    and (storage.foldername(name))[1] = (select auth.uid())::text
  );

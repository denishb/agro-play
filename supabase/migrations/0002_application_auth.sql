-- Move application sign-in credentials into profiles while preserving existing account IDs.
alter table public.profiles drop constraint if exists profiles_id_fkey;
alter table public.profiles alter column id set default gen_random_uuid();
alter table public.profiles add column if not exists email text;
alter table public.profiles add column if not exists password_hash text;
alter table public.profiles add column if not exists email_verified_at timestamptz;

update public.profiles p
set email = coalesce(p.email, u.email),
    password_hash = coalesce(p.password_hash, nullif(u.encrypted_password, '')),
    email_verified_at = coalesce(p.email_verified_at, u.email_confirmed_at)
from auth.users u
where u.id = p.id;

create unique index if not exists profiles_email_lower_uidx
  on public.profiles (lower(email))
  where email is not null;

drop trigger if exists on_auth_user_created on auth.users;
drop function if exists public.handle_new_user();

create table if not exists public.app_sessions (
  id uuid primary key default gen_random_uuid(),
  profile_id uuid not null references public.profiles(id) on delete cascade,
  token_hash text not null unique,
  expires_at timestamptz not null,
  created_at timestamptz not null default now()
);

create index if not exists app_sessions_profile_id_idx on public.app_sessions(profile_id);
create index if not exists app_sessions_expires_at_idx on public.app_sessions(expires_at);

create table if not exists public.password_reset_tokens (
  id uuid primary key default gen_random_uuid(),
  profile_id uuid not null references public.profiles(id) on delete cascade,
  token_hash text not null unique,
  expires_at timestamptz not null,
  used_at timestamptz,
  created_at timestamptz not null default now()
);

create index if not exists password_reset_tokens_profile_created_idx
  on public.password_reset_tokens(profile_id, created_at desc);

alter table public.app_sessions enable row level security;
alter table public.password_reset_tokens enable row level security;

revoke all on public.profiles, public.courses, public.lessons, public.enrollments, public.lesson_progress
  from anon, authenticated;
revoke all on public.app_sessions, public.password_reset_tokens from anon, authenticated;

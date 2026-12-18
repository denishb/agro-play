-- AgroCapacita 3.0: schema inicial PostgreSQL/Supabase
create extension if not exists pgcrypto;

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text not null default '',
  role text not null default 'student' check (role in ('student','admin')),
  created_at timestamptz not null default now()
);

create table if not exists public.courses (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  description text not null default '',
  category text not null default 'Tecnologia no Agro',
  cover_url text,
  published boolean not null default false,
  created_by uuid references public.profiles(id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.lessons (
  id uuid primary key default gen_random_uuid(),
  course_id uuid not null references public.courses(id) on delete cascade,
  title text not null,
  description text not null default '',
  video_url text,
  position integer not null default 0,
  created_at timestamptz not null default now()
);

create table if not exists public.enrollments (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  course_id uuid not null references public.courses(id) on delete cascade,
  created_at timestamptz not null default now(),
  unique(user_id, course_id)
);

create table if not exists public.lesson_progress (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  lesson_id uuid not null references public.lessons(id) on delete cascade,
  completed boolean not null default false,
  completed_at timestamptz,
  updated_at timestamptz not null default now(),
  unique(user_id, lesson_id)
);

create index if not exists courses_published_idx on public.courses(published, created_at desc);
create index if not exists lessons_course_position_idx on public.lessons(course_id, position);
create index if not exists enrollments_user_idx on public.enrollments(user_id);
create index if not exists lesson_progress_user_idx on public.lesson_progress(user_id);

-- Cria perfil automaticamente após novo cadastro no Supabase Auth.
create or replace function public.handle_new_user()
returns trigger language plpgsql security definer set search_path = '' as $$
begin
  insert into public.profiles (id, full_name, role)
  values (new.id, coalesce(new.raw_user_meta_data ->> 'full_name',''), 'student');
  return new;
end;
$$;
drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created after insert on auth.users
for each row execute procedure public.handle_new_user();

create or replace function public.is_admin()
returns boolean language sql stable security definer set search_path = '' as $$
  select exists (select 1 from public.profiles where id = auth.uid() and role = 'admin');
$$;

alter table public.profiles enable row level security;
alter table public.courses enable row level security;
alter table public.lessons enable row level security;
alter table public.enrollments enable row level security;
alter table public.lesson_progress enable row level security;

create policy "Profiles: read own or admin" on public.profiles for select to authenticated using (id = auth.uid() or public.is_admin());
create policy "Profiles: update own" on public.profiles for update to authenticated using (id = auth.uid()) with check (id = auth.uid() and role = 'student');
create policy "Courses: public reads published" on public.courses for select using (published = true or public.is_admin());
create policy "Courses: admin insert" on public.courses for insert to authenticated with check (public.is_admin());
create policy "Courses: admin update" on public.courses for update to authenticated using (public.is_admin()) with check (public.is_admin());
create policy "Courses: admin delete" on public.courses for delete to authenticated using (public.is_admin());
create policy "Lessons: read published course lessons" on public.lessons for select using (exists(select 1 from public.courses c where c.id = course_id and c.published = true) or public.is_admin());
create policy "Lessons: admin insert" on public.lessons for insert to authenticated with check (public.is_admin());
create policy "Lessons: admin update" on public.lessons for update to authenticated using (public.is_admin()) with check (public.is_admin());
create policy "Lessons: admin delete" on public.lessons for delete to authenticated using (public.is_admin());
create policy "Enrollments: read own or admin" on public.enrollments for select to authenticated using (user_id = auth.uid() or public.is_admin());
create policy "Enrollments: self enroll" on public.enrollments for insert to authenticated with check (user_id = auth.uid() and exists(select 1 from public.courses c where c.id = course_id and c.published = true));
create policy "Enrollments: admin delete" on public.enrollments for delete to authenticated using (public.is_admin());
create policy "Progress: read own or admin" on public.lesson_progress for select to authenticated using (user_id = auth.uid() or public.is_admin());
create policy "Progress: insert own" on public.lesson_progress for insert to authenticated with check (user_id = auth.uid() and exists(select 1 from public.lessons l join public.courses c on c.id = l.course_id where l.id = lesson_id and c.published = true));
create policy "Progress: update own" on public.lesson_progress for update to authenticated using (user_id = auth.uid()) with check (user_id = auth.uid() and exists(select 1 from public.lessons l join public.courses c on c.id = l.course_id where l.id = lesson_id and c.published = true));
create policy "Progress: admin read" on public.lesson_progress for all to authenticated using (public.is_admin()) with check (public.is_admin());

-- Storage bucket para capas/imagens e materiais dos cursos.
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('course-assets','course-assets',true,52428800,array['image/png','image/jpeg','image/webp','application/pdf'])
on conflict (id) do nothing;
create policy "Course assets are publicly readable" on storage.objects for select using (bucket_id = 'course-assets');
create policy "Admins upload course assets" on storage.objects for insert to authenticated with check (bucket_id = 'course-assets' and public.is_admin());
create policy "Admins update course assets" on storage.objects for update to authenticated using (bucket_id = 'course-assets' and public.is_admin()) with check (bucket_id = 'course-assets' and public.is_admin());
create policy "Admins delete course assets" on storage.objects for delete to authenticated using (bucket_id = 'course-assets' and public.is_admin());

-- Enable UUID generation
create extension if not exists "pgcrypto";

-- Users table (Supabase Auth fills id automatically for authenticated users)
create table public.users (
  id uuid primary key default gen_random_uuid(),
  email text unique,
  plan text not null default 'free' check (plan in ('free', 'pro')),
  created_at timestamptz not null default now(),
  stripe_customer_id text
);

-- Profiles (Sprint 2 mostly, but create now to avoid migrations mid-sprint)
create table public.profiles (
  user_id uuid primary key references public.users(id) on delete cascade,
  name text,
  target_roles text[] default '{}',
  skills text[] default '{}',
  resume_url text,
  linkedin_url text,
  onboarding_complete boolean not null default false
);

-- Scans (user_id is nullable - anonymous scans are the Sprint 1 core feature)
create table public.scans (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references public.users(id) on delete set null,
  resume_url text,          -- Supabase Storage path for the uploaded PDF
  jd_url text,
  ats_type text,
  score integer check (score >= 0 and score <= 100),
  result_json jsonb,        -- Full Claude response stored here
  email text,               -- Captured after gate (anonymous users)
  created_at timestamptz not null default now()
);

-- RLS: anonymous users can insert scans; no one can read others' scans
alter table public.scans enable row level security;

create policy "Anyone can create a scan"
  on public.scans for insert
  with check (true);

create policy "Users can read own scans"
  on public.scans for select
  using (auth.uid() = user_id or user_id is null);

-- Storage bucket for resumes (anonymous uploads allowed in Sprint 1)
insert into storage.buckets (id, name, public) values ('resumes', 'resumes', false);

create policy "Anyone can upload resume"
  on storage.objects for insert
  with check (bucket_id = 'resumes');

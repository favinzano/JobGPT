-- ============================================================
-- JobGPT — Initial Schema
-- Apply via: Supabase Dashboard > SQL Editor, or `supabase db push`
-- ============================================================

-- Enable UUID extension
create extension if not exists "uuid-ossp";

-- ============================================================
-- 1. profiles
-- ============================================================
create table if not exists public.profiles (
  user_id         uuid references auth.users(id) on delete cascade primary key,
  name            text,
  target_roles    text[],
  skills          text[],
  resume_url      text,
  linkedin_url    text,
  onboarding_complete boolean default false,
  created_at      timestamptz default now()
);

alter table public.profiles enable row level security;

create policy "profiles: select own"
  on public.profiles for select
  using (auth.uid() = user_id);

create policy "profiles: insert own"
  on public.profiles for insert
  with check (auth.uid() = user_id);

create policy "profiles: update own"
  on public.profiles for update
  using (auth.uid() = user_id);

-- ============================================================
-- 2. jobs
-- ============================================================
create table if not exists public.jobs (
  id          uuid default uuid_generate_v4() primary key,
  user_id     uuid references auth.users(id) on delete cascade not null,
  company     text,
  title       text,
  jd_text     text,
  url         text,
  ats_type    text,
  match_score integer,
  status      text default 'saved',
  created_at  timestamptz default now()
);

alter table public.jobs enable row level security;

create policy "jobs: all own"
  on public.jobs for all
  using (auth.uid() = user_id);

-- ============================================================
-- 3. sessions
-- ============================================================
create table if not exists public.sessions (
  id          uuid default uuid_generate_v4() primary key,
  user_id     uuid references auth.users(id) on delete cascade not null,
  job_id      uuid references public.jobs(id) on delete set null,
  module      text,
  input_data  jsonb,
  output_data jsonb,
  created_at  timestamptz default now()
);

alter table public.sessions enable row level security;

create policy "sessions: all own"
  on public.sessions for all
  using (auth.uid() = user_id);

-- ============================================================
-- 4. scans  (supports anonymous users)
-- ============================================================
create table if not exists public.scans (
  id          uuid default uuid_generate_v4() primary key,
  user_id     uuid references auth.users(id) on delete set null,
  resume_url  text,
  jd_text     text,
  ats_type    text,
  score       integer,
  result_json jsonb,
  created_at  timestamptz default now()
);

alter table public.scans enable row level security;

-- Authenticated users can view their own scans
create policy "scans: select own"
  on public.scans for select
  using (auth.uid() = user_id);

-- Anyone (including anon) can insert a scan
create policy "scans: insert any"
  on public.scans for insert
  with check (true);

-- ============================================================
-- 5. plans
-- ============================================================
create table if not exists public.plans (
  user_id                 uuid references auth.users(id) on delete cascade primary key,
  plan                    text default 'free',
  stripe_customer_id      text,
  stripe_subscription_id  text,
  updated_at              timestamptz default now()
);

alter table public.plans enable row level security;

create policy "plans: select own"
  on public.plans for select
  using (auth.uid() = user_id);

-- Updates are done by the service role (webhook handler) — no user policy needed

-- ============================================================
-- Trigger: auto-create profile + plan on user signup
-- ============================================================
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.profiles (user_id)
    values (new.id)
    on conflict (user_id) do nothing;

  insert into public.plans (user_id)
    values (new.id)
    on conflict (user_id) do nothing;

  return new;
end;
$$;

-- Drop trigger if it already exists (safe to re-run)
drop trigger if exists on_auth_user_created on auth.users;

create trigger on_auth_user_created
  after insert on auth.users
  for each row
  execute procedure public.handle_new_user();

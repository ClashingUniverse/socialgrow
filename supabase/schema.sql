-- ─────────────────────────────────────────────────
-- SocialGrow Database Schema
-- Run this in your Supabase SQL editor
-- ─────────────────────────────────────────────────

-- Enable UUID extension
create extension if not exists "uuid-ossp";

-- ─── Profiles ────────────────────────────────────
create table public.profiles (
  id uuid references auth.users on delete cascade primary key,
  email text not null,
  full_name text,
  avatar_url text,
  stripe_customer_id text unique,
  subscription_status text check (subscription_status in ('active','trialing','past_due','canceled','unpaid','incomplete')),
  subscription_tier text check (subscription_tier in ('starter','pro','agency')),
  created_at timestamptz default now() not null,
  updated_at timestamptz default now() not null
);

-- ─── Subscriptions ───────────────────────────────
create table public.subscriptions (
  id uuid default uuid_generate_v4() primary key,
  user_id uuid references public.profiles(id) on delete cascade not null,
  stripe_subscription_id text unique not null,
  stripe_price_id text not null,
  status text not null,
  tier text check (tier in ('starter','pro','agency')),
  billing_cycle text check (billing_cycle in ('monthly','yearly')),
  current_period_start timestamptz,
  current_period_end timestamptz,
  cancel_at_period_end boolean default false,
  created_at timestamptz default now() not null
);

-- ─── Connected Accounts ───────────────────────────
create table public.connected_accounts (
  id uuid default uuid_generate_v4() primary key,
  user_id uuid references public.profiles(id) on delete cascade not null,
  platform text default 'instagram' not null,
  username text not null,
  followers_count integer default 0,
  following_count integer default 0,
  is_active boolean default true,
  created_at timestamptz default now() not null
);

-- ─── Row Level Security ───────────────────────────
alter table public.profiles enable row level security;
alter table public.subscriptions enable row level security;
alter table public.connected_accounts enable row level security;

-- Grants required for API roles to access the public schema.
-- If these are missing in an existing Supabase project, service-role writes can fail with
-- "permission denied for schema public".
grant usage on schema public to anon, authenticated, service_role;
grant all on all tables in schema public to service_role;
grant all on all sequences in schema public to service_role;
grant all on all functions in schema public to service_role;
grant select, insert, update, delete on all tables in schema public to authenticated;
alter default privileges in schema public grant all on tables to service_role;
alter default privileges in schema public grant all on sequences to service_role;
alter default privileges in schema public grant all on functions to service_role;

-- Profiles: users can only see/update their own
create policy "Users can view own profile"
  on public.profiles for select using (auth.uid() = id);

create policy "Users can insert own profile"
  on public.profiles for insert with check (auth.uid() = id);

create policy "Users can update own profile"
  on public.profiles for update using (auth.uid() = id);

-- Subscriptions: users can only view their own
create policy "Users can view own subscriptions"
  on public.subscriptions for select using (auth.uid() = user_id);

-- Connected accounts: users can CRUD their own
create policy "Users can manage own connected accounts"
  on public.connected_accounts for all using (auth.uid() = user_id);

-- ─── Functions ────────────────────────────────────

-- Auto-create profile on signup
create or replace function public.handle_new_user()
returns trigger as $$
begin
  insert into public.profiles (id, email, full_name, avatar_url)
  values (
    new.id,
    new.email,
    new.raw_user_meta_data->>'full_name',
    new.raw_user_meta_data->>'avatar_url'
  );
  return new;
end;
$$ language plpgsql security definer;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

-- Auto-update updated_at
create or replace function public.handle_updated_at()
returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql;

create trigger set_profiles_updated_at
  before update on public.profiles
  for each row execute procedure public.handle_updated_at();

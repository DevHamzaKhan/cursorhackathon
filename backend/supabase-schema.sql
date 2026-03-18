-- CalmVest schema for Supabase SQL Editor
-- Run this in Supabase -> SQL Editor.

create extension if not exists "pgcrypto";

create table if not exists public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  email text not null unique,
  created_at timestamptz not null default timezone('utc', now())
);

create table if not exists public.onboarding_plans (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles (id) on delete cascade,
  income numeric(12,2) not null check (income >= 0),
  rent numeric(12,2) not null default 0 check (rent >= 0),
  groceries numeric(12,2) not null default 0 check (groceries >= 0),
  utilities numeric(12,2) not null default 0 check (utilities >= 0),
  transport numeric(12,2) not null default 0 check (transport >= 0),
  debt numeric(12,2) not null default 0 check (debt >= 0),
  other_expenses numeric(12,2) not null default 0 check (other_expenses >= 0),
  total_expenses numeric(12,2) not null check (total_expenses >= 0),
  available_to_invest numeric(12,2) not null check (available_to_invest >= 0),
  risk_score smallint not null check (risk_score between 1 and 5),
  timeline_value integer not null check (timeline_value >= 1),
  timeline_unit text not null check (timeline_unit in ('weeks', 'months', 'years')),
  strategies jsonb not null,
  selected_strategy_id text null,
  created_at timestamptz not null default timezone('utc', now())
);

-- Automatically create a profile row whenever a new auth user signs up.
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.profiles (id, email)
  values (new.id, coalesce(new.email, 'unknown@example.com'))
  on conflict (id) do update set email = excluded.email;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
after insert on auth.users
for each row execute function public.handle_new_user();

alter table public.profiles enable row level security;
alter table public.onboarding_plans enable row level security;

drop policy if exists "Users can read own profile" on public.profiles;
create policy "Users can read own profile"
on public.profiles
for select
to authenticated
using (auth.uid() = id);

drop policy if exists "Users can update own profile" on public.profiles;
create policy "Users can update own profile"
on public.profiles
for update
to authenticated
using (auth.uid() = id)
with check (auth.uid() = id);

drop policy if exists "Users can read own plans" on public.onboarding_plans;
create policy "Users can read own plans"
on public.onboarding_plans
for select
to authenticated
using (auth.uid() = user_id);

drop policy if exists "Users can insert own plans" on public.onboarding_plans;
create policy "Users can insert own plans"
on public.onboarding_plans
for insert
to authenticated
with check (auth.uid() = user_id);

drop policy if exists "Users can update own plans" on public.onboarding_plans;
create policy "Users can update own plans"
on public.onboarding_plans
for update
to authenticated
using (auth.uid() = user_id)
with check (auth.uid() = user_id);

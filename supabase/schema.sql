-- Finance Journal AI Supabase schema
-- Run this in the Supabase SQL editor for your project.

create extension if not exists pgcrypto;

create schema if not exists private;

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  email text,
  full_name text,
  currency text not null default 'IDR' check (currency = 'IDR'),
  monthly_savings_goal numeric(12,2) not null default 0 check (monthly_savings_goal >= 0),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.profiles alter column currency set default 'IDR';
update public.profiles set currency = 'IDR' where currency is distinct from 'IDR';
alter table public.profiles drop constraint if exists profiles_currency_check;
alter table public.profiles add constraint profiles_currency_check check (currency = 'IDR');

create table if not exists public.transactions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  type text not null check (type in ('income', 'expense')),
  amount numeric(12,2) not null check (amount > 0),
  category text not null check (char_length(category) between 1 and 60),
  note text check (note is null or char_length(note) <= 240),
  transaction_date date not null default ((now() at time zone 'Asia/Jakarta')::date),
  payment_method text check (payment_method is null or char_length(payment_method) <= 60),
  created_at timestamptz not null default now()
);

create table if not exists public.budgets (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  category text not null check (char_length(category) between 1 and 60),
  month date not null,
  monthly_limit numeric(12,2) not null check (monthly_limit > 0),
  created_at timestamptz not null default now(),
  unique (user_id, category, month)
);

create table if not exists public.ai_insights (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  month date not null,
  insight jsonb not null,
  prompt_version text not null default 'finance-journal-ai-v1',
  created_at timestamptz not null default now()
);

create table if not exists public.email_reports (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  month date not null,
  recipient_email text not null,
  status text not null default 'draft' check (status in ('draft', 'queued', 'sent', 'failed')),
  payload jsonb,
  created_at timestamptz not null default now(),
  sent_at timestamptz
);

create index if not exists transactions_user_date_idx
  on public.transactions (user_id, transaction_date desc);

create index if not exists transactions_user_category_idx
  on public.transactions (user_id, category);

create index if not exists budgets_user_month_idx
  on public.budgets (user_id, month);

create index if not exists ai_insights_user_created_idx
  on public.ai_insights (user_id, created_at desc);

create index if not exists email_reports_user_created_idx
  on public.email_reports (user_id, created_at desc);

create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists set_profiles_updated_at on public.profiles;
create trigger set_profiles_updated_at
before update on public.profiles
for each row execute function public.set_updated_at();

create or replace function private.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public, auth
as $$
begin
  insert into public.profiles (id, email, full_name)
  values (
    new.id,
    new.email,
    new.raw_user_meta_data ->> 'full_name'
  )
  on conflict (id) do update
  set email = excluded.email,
      full_name = coalesce(public.profiles.full_name, excluded.full_name);

  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
after insert on auth.users
for each row execute function private.handle_new_user();

alter table public.profiles enable row level security;
alter table public.transactions enable row level security;
alter table public.budgets enable row level security;
alter table public.ai_insights enable row level security;
alter table public.email_reports enable row level security;

alter table public.profiles force row level security;
alter table public.transactions force row level security;
alter table public.budgets force row level security;
alter table public.ai_insights force row level security;
alter table public.email_reports force row level security;

drop policy if exists "Profiles are viewable by owner" on public.profiles;
create policy "Profiles are viewable by owner"
on public.profiles for select
to authenticated
using ((select auth.uid()) = id);

drop policy if exists "Profiles are insertable by owner" on public.profiles;
create policy "Profiles are insertable by owner"
on public.profiles for insert
to authenticated
with check ((select auth.uid()) = id);

drop policy if exists "Profiles are updatable by owner" on public.profiles;
create policy "Profiles are updatable by owner"
on public.profiles for update
to authenticated
using ((select auth.uid()) = id)
with check ((select auth.uid()) = id);

drop policy if exists "Transactions are viewable by owner" on public.transactions;
create policy "Transactions are viewable by owner"
on public.transactions for select
to authenticated
using ((select auth.uid()) = user_id);

drop policy if exists "Transactions are insertable by owner" on public.transactions;
create policy "Transactions are insertable by owner"
on public.transactions for insert
to authenticated
with check ((select auth.uid()) = user_id);

drop policy if exists "Transactions are updatable by owner" on public.transactions;
create policy "Transactions are updatable by owner"
on public.transactions for update
to authenticated
using ((select auth.uid()) = user_id)
with check ((select auth.uid()) = user_id);

drop policy if exists "Transactions are deletable by owner" on public.transactions;
create policy "Transactions are deletable by owner"
on public.transactions for delete
to authenticated
using ((select auth.uid()) = user_id);

drop policy if exists "Budgets are viewable by owner" on public.budgets;
create policy "Budgets are viewable by owner"
on public.budgets for select
to authenticated
using ((select auth.uid()) = user_id);

drop policy if exists "Budgets are insertable by owner" on public.budgets;
create policy "Budgets are insertable by owner"
on public.budgets for insert
to authenticated
with check ((select auth.uid()) = user_id);

drop policy if exists "Budgets are updatable by owner" on public.budgets;
create policy "Budgets are updatable by owner"
on public.budgets for update
to authenticated
using ((select auth.uid()) = user_id)
with check ((select auth.uid()) = user_id);

drop policy if exists "Budgets are deletable by owner" on public.budgets;
create policy "Budgets are deletable by owner"
on public.budgets for delete
to authenticated
using ((select auth.uid()) = user_id);

drop policy if exists "AI insights are viewable by owner" on public.ai_insights;
create policy "AI insights are viewable by owner"
on public.ai_insights for select
to authenticated
using ((select auth.uid()) = user_id);

drop policy if exists "AI insights are insertable by owner" on public.ai_insights;
create policy "AI insights are insertable by owner"
on public.ai_insights for insert
to authenticated
with check ((select auth.uid()) = user_id);

drop policy if exists "AI insights are deletable by owner" on public.ai_insights;
create policy "AI insights are deletable by owner"
on public.ai_insights for delete
to authenticated
using ((select auth.uid()) = user_id);

drop policy if exists "Email reports are viewable by owner" on public.email_reports;
create policy "Email reports are viewable by owner"
on public.email_reports for select
to authenticated
using ((select auth.uid()) = user_id);

drop policy if exists "Email reports are insertable by owner" on public.email_reports;
create policy "Email reports are insertable by owner"
on public.email_reports for insert
to authenticated
with check ((select auth.uid()) = user_id);

drop policy if exists "Email reports are updatable by owner" on public.email_reports;
create policy "Email reports are updatable by owner"
on public.email_reports for update
to authenticated
using ((select auth.uid()) = user_id)
with check ((select auth.uid()) = user_id);

drop policy if exists "Email reports are deletable by owner" on public.email_reports;
create policy "Email reports are deletable by owner"
on public.email_reports for delete
to authenticated
using ((select auth.uid()) = user_id);

grant usage on schema public to authenticated;
grant select, insert, update, delete on public.profiles to authenticated;
grant select, insert, update, delete on public.transactions to authenticated;
grant select, insert, update, delete on public.budgets to authenticated;
grant select, insert, delete on public.ai_insights to authenticated;
grant select, insert, update, delete on public.email_reports to authenticated;

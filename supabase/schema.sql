-- Giftmu Clone — Supabase Database Schema
-- Run this SQL in your Supabase SQL Editor

create extension if not exists "pgcrypto";

create table if not exists public.gifts (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  template_slug text not null,
  language text not null default 'id' check (language in ('id', 'en', 'my')),
  sender_name text not null,
  recipient_name text not null,
  title text not null,
  payload jsonb not null default '{}'::jsonb,
  wrap_style text not null default 'lavender',
  lock_type text not null default 'pin' check (lock_type in ('none', 'pin', 'date', 'word')),
  lock_code text default '1234',
  lock_hint text,
  open_count integer not null default 0,
  first_opened_at timestamptz,
  last_opened_at timestamptz,
  is_published boolean not null default true,
  created_at timestamptz not null default now(),
  expires_at timestamptz default (now() + interval '30 days')
);

create index if not exists gifts_slug_idx on public.gifts (slug);
create index if not exists gifts_template_slug_idx on public.gifts (template_slug);

-- Enable Row Level Security
alter table public.gifts enable row level security;

-- Anyone with the private slug can view a published gift
create policy "Published gifts are readable by anyone"
  on public.gifts
  for select
  using (is_published = true);

-- Anyone can create a gift (auth-free flow like giftmu.com)
create policy "Anyone can create a gift"
  on public.gifts
  for insert
  with check (true);

-- RPC function to safely record when a recipient opens a gift
create or replace function public.increment_gift_open(gift_slug text)
returns void
language plpgsql
security definer
as $$
begin
  update public.gifts
  set
    open_count = open_count + 1,
    first_opened_at = coalesce(first_opened_at, now()),
    last_opened_at = now()
  where slug = gift_slug and is_published = true;
end;
$$;

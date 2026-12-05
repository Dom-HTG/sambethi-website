-- Sambethi admin — bookings schema (Supabase / Postgres)
-- Run this once in the Supabase SQL editor before starting the API.

create table if not exists public.bookings (
  id          text primary key,
  status      text not null default 'new'
              check (status in ('new', 'contacted', 'confirmed', 'completed', 'cancelled')),
  occasion    text not null default '',
  date        text not null default '',
  guests      text not null default '',
  location    text not null default '',
  services    jsonb not null default '[]'::jsonb,
  budget      text not null default '',
  name        text not null default '',
  email       text not null default '',
  phone       text not null default '',
  message     text not null default '',
  notes       text not null default '',
  source      text not null default 'website',
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now(),
  activity    jsonb not null default '[]'::jsonb
);

create index if not exists bookings_created_at_idx on public.bookings (created_at desc);
create index if not exists bookings_status_idx on public.bookings (status);

-- The API talks to Postgres with the service_role key, which bypasses RLS.
-- Enable RLS anyway so the public anon key cannot read or write bookings
-- directly from the browser.
alter table public.bookings enable row level security;

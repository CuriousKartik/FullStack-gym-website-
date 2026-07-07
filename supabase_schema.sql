-- ========================================================
-- Farhan Fitness Zone — Supabase PostgreSQL Schema
-- ========================================================

-- Enable UUID generation
create extension if not exists "pgcrypto";

-- ---------- ADMINS ----------
create table if not exists admins (
  id uuid primary key default gen_random_uuid(),
  username text unique not null,
  password_hash text not null,
  created_at timestamptz default now()
);

-- ---------- REVIEWS ----------
create table if not exists reviews (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  rating int not null check (rating >= 1 and rating <= 5),
  review text not null,
  image_url text,
  video_url text,
  created_at timestamptz default now()
);

-- Index for newest-first queries
create index if not exists idx_reviews_created_at on reviews (created_at desc);

-- ---------- ROW LEVEL SECURITY ----------
-- The backend uses the SERVICE ROLE key which bypasses RLS entirely.
-- RLS is enabled here anyway as defense-in-depth in case the anon key
-- is ever used directly from the client.
alter table admins enable row level security;
alter table reviews enable row level security;

-- No public policies on admins — only the service role (backend) can touch it.

-- Public can only SELECT reviews (read-only), never insert/update/delete directly.
create policy "Public can view reviews"
  on reviews for select
  using (true);

-- ---------- SEED: create your one admin account ----------
-- Generate password_hash with bcrypt (see server/utils or a quick node script):
--   node -e "console.log(require('bcryptjs').hashSync('YOUR_PASSWORD', 10))"
-- Then run:
-- insert into admins (username, password_hash) values ('admin', '<bcrypt-hash-here>');

-- ========================================================
-- STORAGE BUCKETS (create via Supabase Dashboard > Storage,
-- or via SQL using the storage schema)
-- ========================================================
insert into storage.buckets (id, name, public)
values
  ('gallery', 'gallery', true),
  ('videos', 'videos', true),
  ('review-images', 'review-images', true),
  ('review-videos', 'review-videos', true)
on conflict (id) do nothing;

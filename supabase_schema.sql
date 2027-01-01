-- Jalankan SQL ini di Supabase Dashboard -> SQL Editor
create table if not exists public.app_state (
  key text primary key,
  data jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

create table if not exists public.maktabah_items (
  id text primary key,
  type text not null,
  owner text default 'ADMIN',
  payload jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

create index if not exists idx_maktabah_items_type on public.maktabah_items(type);

alter table public.app_state enable row level security;
alter table public.maktabah_items enable row level security;

drop policy if exists "Allow anon read app_state" on public.app_state;
create policy "Allow anon read app_state" on public.app_state for select using (true);

drop policy if exists "Allow anon insert app_state" on public.app_state;
create policy "Allow anon insert app_state" on public.app_state for insert with check (true);

drop policy if exists "Allow anon update app_state" on public.app_state;
create policy "Allow anon update app_state" on public.app_state for update using (true);

drop policy if exists "Allow anon read maktabah_items" on public.maktabah_items;
create policy "Allow anon read maktabah_items" on public.maktabah_items for select using (true);

drop policy if exists "Allow anon insert maktabah_items" on public.maktabah_items;
create policy "Allow anon insert maktabah_items" on public.maktabah_items for insert with check (true);

drop policy if exists "Allow anon update maktabah_items" on public.maktabah_items;
create policy "Allow anon update maktabah_items" on public.maktabah_items for update using (true);

drop policy if exists "Allow anon delete maktabah_items" on public.maktabah_items;
create policy "Allow anon delete maktabah_items" on public.maktabah_items for delete using (true);

-- MarketMind AI: initial user-scoped research schema
create extension if not exists pgcrypto;

create table if not exists public.watchlists (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  name text not null default 'My Watchlist',
  created_at timestamptz not null default now()
);

create table if not exists public.watchlist_items (
  id uuid primary key default gen_random_uuid(),
  watchlist_id uuid not null references public.watchlists(id) on delete cascade,
  symbol text not null,
  exchange text not null default 'NSE',
  added_at timestamptz not null default now(),
  unique (watchlist_id, symbol, exchange)
);

create table if not exists public.research_notes (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  symbol text,
  title text not null,
  content text not null default '',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.watchlists enable row level security;
alter table public.watchlist_items enable row level security;
alter table public.research_notes enable row level security;

create policy "Users manage their own watchlists" on public.watchlists
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

create policy "Users manage items in their watchlists" on public.watchlist_items
  for all using (exists (
    select 1 from public.watchlists w where w.id = watchlist_id and w.user_id = auth.uid()
  )) with check (exists (
    select 1 from public.watchlists w where w.id = watchlist_id and w.user_id = auth.uid()
  ));

create policy "Users manage their own research notes" on public.research_notes
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

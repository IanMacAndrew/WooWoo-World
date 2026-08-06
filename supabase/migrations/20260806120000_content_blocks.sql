create table if not exists public.content_blocks (
  id uuid primary key default gen_random_uuid(),
  site text not null,
  key text not null,
  value text not null,
  updated_at timestamptz not null default now(),
  unique (site, key)
);

alter table public.content_blocks enable row level security;

create policy "Public can read content_blocks"
  on public.content_blocks for select
  using (true);

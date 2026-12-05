-- Shared garden storage for /plant/ (assets/js/garden.js).
-- Run once in the Supabase SQL editor of your project, then put the project URL and
-- anon key into _config.yml under `garden:`.

create table if not exists public.plots (
  id          bigint generated always as identity primary key,
  item        text    not null,
  x           real    not null,          -- x inside the 1000px background tile
  y           real    not null,          -- absolute page y
  v           integer not null default 0, -- colour variant
  t           bigint  not null,          -- planted at (ms since epoch)
  created_at  timestamptz not null default now()
);

alter table public.plots enable row level security;

-- anyone may look at the garden
create policy "plots are public"   on public.plots for select to anon using (true);

-- anyone may plant one thing, within sane bounds; nobody may edit or dig up (no update/delete policy)
create policy "anyone can plant"   on public.plots for insert to anon
  with check (
    item ~ '^[a-z]{2,16}$'
    and x between 0 and 1000 and y between 0 and 4000 and v between 0 and 8
  );

grant select, insert on public.plots to anon;
create index if not exists plots_t_idx on public.plots (t desc);

-- Already ran an older version with a fixed item list? Replace the insert policy:
--   drop policy "anyone can plant" on public.plots;
--   create policy "anyone can plant" on public.plots for insert to anon
--     with check (item ~ '^[a-z]{2,16}$' and x between 0 and 1000 and y between 0 and 4000 and v between 0 and 8);

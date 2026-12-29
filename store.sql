-- VEGA store: run this whole file once in Supabase > SQL Editor. Safe to run again.
-- Needs: public.is_admin() (already used by announcements) and the 'post-images' bucket.

-- 1. Items (menu products with their post template)
create table if not exists public.store_items(
  id bigint generated always as identity primary key,
  name text not null,
  category text not null default 'Other',
  price integer not null check (price >= 0),
  description text,
  details jsonb not null default '[]'::jsonb,
  post_text text,
  images text[] not null default '{}',
  colour text,
  sort integer not null default 0,
  active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 2. Banner ads (shown where search used to be)
create table if not exists public.store_banners(
  id bigint generated always as identity primary key,
  title text not null,
  subtitle text,
  image text,
  colour text not null default 'blue',
  item_id bigint references public.store_items(id) on delete set null,
  sort integer not null default 0,
  active boolean not null default true,
  created_at timestamptz not null default now()
);

-- 3. Store posts (post cards on the home page)
create table if not exists public.store_posts(
  id bigint generated always as identity primary key,
  title text not null,
  body text,
  image text,
  colour text not null default 'violet',
  item_id bigint references public.store_items(id) on delete set null,
  sort integer not null default 0,
  active boolean not null default true,
  created_at timestamptz not null default now()
);

-- 4. Look and layout settings (one row, key 'ui')
create table if not exists public.store_settings(
  key text primary key,
  value jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

-- Row level security: everyone reads active rows, only admins write
alter table public.store_items enable row level security;
alter table public.store_banners enable row level security;
alter table public.store_posts enable row level security;
alter table public.store_settings enable row level security;

do $$ declare t text; begin
  foreach t in array array['store_items','store_banners','store_posts'] loop
    execute format('drop policy if exists "%s read" on public.%I', t, t);
    execute format('create policy "%s read" on public.%I for select using (active or public.is_admin())', t, t);
    execute format('drop policy if exists "%s admin insert" on public.%I', t, t);
    execute format('create policy "%s admin insert" on public.%I for insert to authenticated with check (public.is_admin())', t, t);
    execute format('drop policy if exists "%s admin update" on public.%I', t, t);
    execute format('create policy "%s admin update" on public.%I for update to authenticated using (public.is_admin()) with check (public.is_admin())', t, t);
    execute format('drop policy if exists "%s admin delete" on public.%I', t, t);
    execute format('create policy "%s admin delete" on public.%I for delete to authenticated using (public.is_admin())', t, t);
    execute format('grant select on public.%I to anon, authenticated', t);
    execute format('grant insert, update, delete on public.%I to authenticated', t);
  end loop;
end $$;

drop policy if exists "store settings read" on public.store_settings;
create policy "store settings read" on public.store_settings for select using (true);
drop policy if exists "store settings admin write" on public.store_settings;
create policy "store settings admin write" on public.store_settings for all to authenticated
  using (public.is_admin()) with check (public.is_admin());
grant select on public.store_settings to anon, authenticated;
grant insert, update, delete on public.store_settings to authenticated;

grant usage, select on all sequences in schema public to authenticated;

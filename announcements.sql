create table if not exists public.announcements(
  id bigint generated always as identity primary key,
  body text,
  image_path text,
  created_at timestamptz not null default now()
);
alter table public.announcements enable row level security;
create policy "announcements read" on public.announcements for select using (true);
create policy "announcements admin insert" on public.announcements for insert to authenticated with check (public.is_admin());
create policy "announcements admin delete" on public.announcements for delete to authenticated using (public.is_admin());
grant select on public.announcements to anon, authenticated;
grant insert, delete on public.announcements to authenticated;

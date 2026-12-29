-- Supabase > SQL Editor mein ek baar run karein
create table if not exists public.user_settings(
  user_id uuid primary key references auth.users(id) on delete cascade,
  data jsonb not null default '{}',
  backup jsonb,
  backup_at timestamptz
);
alter table public.user_settings enable row level security;
drop policy if exists "own settings" on public.user_settings;
create policy "own settings" on public.user_settings for all to authenticated
  using (auth.uid() = user_id) with check (auth.uid() = user_id);
grant select, insert, update on public.user_settings to authenticated;

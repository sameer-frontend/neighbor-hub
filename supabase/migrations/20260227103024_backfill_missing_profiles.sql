-- ============================================
-- BACKFILL: Create profiles for any auth.users
-- that are missing a corresponding profile row.
-- This handles accounts created before the trigger existed.
-- ============================================
insert into public.profiles (id, username, full_name, avatar_url, created_at, updated_at)
select
  u.id,
  u.raw_user_meta_data->>'username',
  u.raw_user_meta_data->>'full_name',
  u.raw_user_meta_data->>'avatar_url',
  u.created_at,
  now()
from auth.users u
left join public.profiles p on p.id = u.id
where p.id is null
on conflict (id) do nothing;

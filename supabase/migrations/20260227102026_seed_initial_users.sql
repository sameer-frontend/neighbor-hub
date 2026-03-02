-- ============================================
-- SEED: 5 INITIAL USERS
-- Default password for all users: Password123!
-- ============================================

-- Set search path to include extensions schema (where pgcrypto lives in Supabase)
set search_path to extensions, public, auth;

-- Insert users into auth.users
-- The on_auth_user_created trigger will auto-create profiles from raw_user_meta_data
insert into auth.users (
  id,
  instance_id,
  aud,
  role,
  email,
  encrypted_password,
  email_confirmed_at,
  raw_user_meta_data,
  raw_app_meta_data,
  created_at,
  updated_at
)
values
  (
    'a1b2c3d4-0001-0001-0001-000000000001',
    '00000000-0000-0000-0000-000000000000',
    'authenticated',
    'authenticated',
    'alice@neighbohub.dev',
    crypt('Password123!', gen_salt('bf')),
    now(),
    '{"full_name": "Alice Morgan", "username": "alice_morgan"}'::jsonb,
    '{"provider": "email", "providers": ["email"]}'::jsonb,
    now(),
    now()
  ),
  (
    'a1b2c3d4-0002-0002-0002-000000000002',
    '00000000-0000-0000-0000-000000000000',
    'authenticated',
    'authenticated',
    'bob@neighbohub.dev',
    crypt('Password123!', gen_salt('bf')),
    now(),
    '{"full_name": "Bob Carter", "username": "bob_carter"}'::jsonb,
    '{"provider": "email", "providers": ["email"]}'::jsonb,
    now(),
    now()
  ),
  (
    'a1b2c3d4-0003-0003-0003-000000000003',
    '00000000-0000-0000-0000-000000000000',
    'authenticated',
    'authenticated',
    'carol@neighbohub.dev',
    crypt('Password123!', gen_salt('bf')),
    now(),
    '{"full_name": "Carol Davis", "username": "carol_davis"}'::jsonb,
    '{"provider": "email", "providers": ["email"]}'::jsonb,
    now(),
    now()
  ),
  (
    'a1b2c3d4-0004-0004-0004-000000000004',
    '00000000-0000-0000-0000-000000000000',
    'authenticated',
    'authenticated',
    'david@neighbohub.dev',
    crypt('Password123!', gen_salt('bf')),
    now(),
    '{"full_name": "David Kim", "username": "david_kim"}'::jsonb,
    '{"provider": "email", "providers": ["email"]}'::jsonb,
    now(),
    now()
  ),
  (
    'a1b2c3d4-0005-0005-0005-000000000005',
    '00000000-0000-0000-0000-000000000000',
    'authenticated',
    'authenticated',
    'emma@neighbohub.dev',
    crypt('Password123!', gen_salt('bf')),
    now(),
    '{"full_name": "Emma Wilson", "username": "emma_wilson"}'::jsonb,
    '{"provider": "email", "providers": ["email"]}'::jsonb,
    now(),
    now()
  )
on conflict (id) do nothing;

-- ============================================
-- Add auth.identities (required for email/password login)
-- ============================================
insert into auth.identities (
  id,
  user_id,
  identity_data,
  provider,
  provider_id,
  last_sign_in_at,
  created_at,
  updated_at
)
values
  (
    'a1b2c3d4-0001-0001-0001-000000000001',
    'a1b2c3d4-0001-0001-0001-000000000001',
    '{"sub": "a1b2c3d4-0001-0001-0001-000000000001", "email": "alice@neighbohub.dev", "email_verified": true}'::jsonb,
    'email', 'alice@neighbohub.dev', now(), now(), now()
  ),
  (
    'a1b2c3d4-0002-0002-0002-000000000002',
    'a1b2c3d4-0002-0002-0002-000000000002',
    '{"sub": "a1b2c3d4-0002-0002-0002-000000000002", "email": "bob@neighbohub.dev", "email_verified": true}'::jsonb,
    'email', 'bob@neighbohub.dev', now(), now(), now()
  ),
  (
    'a1b2c3d4-0003-0003-0003-000000000003',
    'a1b2c3d4-0003-0003-0003-000000000003',
    '{"sub": "a1b2c3d4-0003-0003-0003-000000000003", "email": "carol@neighbohub.dev", "email_verified": true}'::jsonb,
    'email', 'carol@neighbohub.dev', now(), now(), now()
  ),
  (
    'a1b2c3d4-0004-0004-0004-000000000004',
    'a1b2c3d4-0004-0004-0004-000000000004',
    '{"sub": "a1b2c3d4-0004-0004-0004-000000000004", "email": "david@neighbohub.dev", "email_verified": true}'::jsonb,
    'email', 'david@neighbohub.dev', now(), now(), now()
  ),
  (
    'a1b2c3d4-0005-0005-0005-000000000005',
    'a1b2c3d4-0005-0005-0005-000000000005',
    '{"sub": "a1b2c3d4-0005-0005-0005-000000000005", "email": "emma@neighbohub.dev", "email_verified": true}'::jsonb,
    'email', 'emma@neighbohub.dev', now(), now(), now()
  )
on conflict (id) do nothing;

-- Update profiles with a short bio (trigger may not include bio)
update public.profiles set bio = 'Friendly neighbor and community enthusiast 🌱'
  where id in (
    'a1b2c3d4-0001-0001-0001-000000000001',
    'a1b2c3d4-0002-0002-0002-000000000002',
    'a1b2c3d4-0003-0003-0003-000000000003',
    'a1b2c3d4-0004-0004-0004-000000000004',
    'a1b2c3d4-0005-0005-0005-000000000005'
  );

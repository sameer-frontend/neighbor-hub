-- ============================================
-- FIX: Add auth.identities for seeded users
-- Required for email/password login to work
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
    'email',
    'alice@neighbohub.dev',
    now(), now(), now()
  ),
  (
    'a1b2c3d4-0002-0002-0002-000000000002',
    'a1b2c3d4-0002-0002-0002-000000000002',
    '{"sub": "a1b2c3d4-0002-0002-0002-000000000002", "email": "bob@neighbohub.dev", "email_verified": true}'::jsonb,
    'email',
    'bob@neighbohub.dev',
    now(), now(), now()
  ),
  (
    'a1b2c3d4-0003-0003-0003-000000000003',
    'a1b2c3d4-0003-0003-0003-000000000003',
    '{"sub": "a1b2c3d4-0003-0003-0003-000000000003", "email": "carol@neighbohub.dev", "email_verified": true}'::jsonb,
    'email',
    'carol@neighbohub.dev',
    now(), now(), now()
  ),
  (
    'a1b2c3d4-0004-0004-0004-000000000004',
    'a1b2c3d4-0004-0004-0004-000000000004',
    '{"sub": "a1b2c3d4-0004-0004-0004-000000000004", "email": "david@neighbohub.dev", "email_verified": true}'::jsonb,
    'email',
    'david@neighbohub.dev',
    now(), now(), now()
  ),
  (
    'a1b2c3d4-0005-0005-0005-000000000005',
    'a1b2c3d4-0005-0005-0005-000000000005',
    '{"sub": "a1b2c3d4-0005-0005-0005-000000000005", "email": "emma@neighbohub.dev", "email_verified": true}'::jsonb,
    'email',
    'emma@neighbohub.dev',
    now(), now(), now()
  )
on conflict (id) do nothing;

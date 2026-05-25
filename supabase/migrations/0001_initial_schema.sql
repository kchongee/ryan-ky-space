-- =============================================================================
-- Confession Site initial schema
-- Run in Supabase SQL Editor: paste this entire file and click Run.
--
-- 设计原则：
-- 1. 只有一对 couple（你跟她），不做多租户。
-- 2. 所有读写都从 Next.js server actions 走 service_role key。
-- 3. RLS 开启但不写 policy → anon / authenticated 全部读不到。
--    只有 service_role 可以绕过 RLS。
-- 4. 浪漫内容默认软删（status = inactive），不真删。
-- =============================================================================

-- 0. Extensions ---------------------------------------------------------------
create extension if not exists "pgcrypto";

-- 1. couples ------------------------------------------------------------------
create table if not exists couples (
  id uuid primary key default gen_random_uuid(),
  couple_name text not null default '我们的小空间',
  private_slug text unique not null,
  relationship_start_date date,
  first_chat_date date,
  confession_date date,
  status text not null default 'pending',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint couples_status_check
    check (status in ('pending', 'active', 'paused'))
);

-- 2. confession_responses -----------------------------------------------------
create table if not exists confession_responses (
  id uuid primary key default gen_random_uuid(),
  couple_id uuid not null references couples(id) on delete cascade,
  response text not null,
  responded_at timestamptz not null default now(),
  metadata jsonb not null default '{}'::jsonb,
  constraint confession_responses_response_check
    check (response in ('accepted', 'answer_in_person'))
);

create index if not exists confession_responses_couple_responded_idx
  on confession_responses (couple_id, responded_at desc);

-- 3. memories -----------------------------------------------------------------
create table if not exists memories (
  id uuid primary key default gen_random_uuid(),
  couple_id uuid not null references couples(id) on delete cascade,
  title text not null,
  content text default '',
  memory_date date not null default current_date,
  location text default '',
  mood text default '',
  status text not null default 'active',
  is_favorite boolean not null default false,
  source_type text not null default 'manual',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint memories_status_check
    check (status in ('active', 'inactive')),
  constraint memories_source_type_check
    check (source_type in ('manual', 'wishlist', 'note', 'confession'))
);

create index if not exists memories_couple_status_idx
  on memories (couple_id, status, memory_date desc);

-- 4. memory_images ------------------------------------------------------------
create table if not exists memory_images (
  id uuid primary key default gen_random_uuid(),
  memory_id uuid not null references memories(id) on delete cascade,
  couple_id uuid not null references couples(id) on delete cascade,
  image_url text not null,
  storage_path text,
  caption text default '',
  sort_order int not null default 0,
  status text not null default 'active',
  created_at timestamptz not null default now(),
  constraint memory_images_status_check
    check (status in ('active', 'inactive'))
);

create index if not exists memory_images_memory_idx
  on memory_images (memory_id, sort_order);

-- 5. wishlist_items -----------------------------------------------------------
create table if not exists wishlist_items (
  id uuid primary key default gen_random_uuid(),
  couple_id uuid not null references couples(id) on delete cascade,
  title text not null,
  description text default '',
  status text not null default 'active',
  completed_at timestamptz,
  completed_memory_id uuid references memories(id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint wishlist_items_status_check
    check (status in ('active', 'completed', 'inactive'))
);

create index if not exists wishlist_items_couple_status_idx
  on wishlist_items (couple_id, status, created_at desc);

-- 6. love_notes ---------------------------------------------------------------
create table if not exists love_notes (
  id uuid primary key default gen_random_uuid(),
  couple_id uuid not null references couples(id) on delete cascade,
  content text not null,
  pinned boolean not null default false,
  status text not null default 'active',
  converted_memory_id uuid references memories(id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint love_notes_status_check
    check (status in ('active', 'inactive'))
);

create index if not exists love_notes_couple_status_idx
  on love_notes (couple_id, status, pinned desc, created_at desc);

-- 7. important_dates ----------------------------------------------------------
create table if not exists important_dates (
  id uuid primary key default gen_random_uuid(),
  couple_id uuid not null references couples(id) on delete cascade,
  title text not null,
  date date not null,
  type text not null default 'custom',
  repeat_yearly boolean not null default false,
  status text not null default 'active',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint important_dates_type_check
    check (type in ('first_chat', 'confession', 'relationship_start', 'birthday', 'custom')),
  constraint important_dates_status_check
    check (status in ('active', 'inactive'))
);

create index if not exists important_dates_couple_status_idx
  on important_dates (couple_id, status, date);

-- =============================================================================
-- updated_at trigger
-- =============================================================================
create or replace function set_updated_at()
returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql;

drop trigger if exists couples_set_updated_at on couples;
create trigger couples_set_updated_at
  before update on couples
  for each row execute function set_updated_at();

drop trigger if exists memories_set_updated_at on memories;
create trigger memories_set_updated_at
  before update on memories
  for each row execute function set_updated_at();

drop trigger if exists wishlist_items_set_updated_at on wishlist_items;
create trigger wishlist_items_set_updated_at
  before update on wishlist_items
  for each row execute function set_updated_at();

drop trigger if exists love_notes_set_updated_at on love_notes;
create trigger love_notes_set_updated_at
  before update on love_notes
  for each row execute function set_updated_at();

drop trigger if exists important_dates_set_updated_at on important_dates;
create trigger important_dates_set_updated_at
  before update on important_dates
  for each row execute function set_updated_at();

-- =============================================================================
-- Row Level Security
-- 全部启用 RLS 但不写 policy → 只有 service_role 可以访问。
-- Next.js server actions 用 service_role 跑所有读写。
-- =============================================================================
alter table couples              enable row level security;
alter table confession_responses enable row level security;
alter table memories             enable row level security;
alter table memory_images        enable row level security;
alter table wishlist_items       enable row level security;
alter table love_notes           enable row level security;
alter table important_dates      enable row level security;

-- =============================================================================
-- Seed data
-- =============================================================================

-- 唯一的一对 couple（slug 跟 .env.local 里的 PRIVATE_CONFESSION_SLUG 保持一致）
insert into couples (couple_name, private_slug, status)
values ('我们的小空间', 'from-maybe-to-us-8x4p', 'pending')
on conflict (private_slug) do nothing;

-- Seed wishlist（跟原 localStorage 默认一致）
insert into wishlist_items (couple_id, title, description)
select c.id, w.title, w.description
from couples c,
     (values
       ('一起唱 K',                          '以后想听妳唱很多歌。'),
       ('一起去看 cheer',                    '看妳认真喜欢的东西。'),
       ('一起吃甜点',                        'PJ / Puchong 都可以。'),
       ('一起去新的 pet cafe',               '再去看可爱的动物。'),
       ('一起去 KLCC 拍照',                  '记录新的小片段。'),
       ('一起去 fun fair again',             '这一次可以更自然一点牵手。'),
       ('一起逛 Watson 买奇奇怪怪的东西',    '生活化但很像我们。')
     ) as w(title, description)
where c.private_slug = 'from-maybe-to-us-8x4p'
  and not exists (
    select 1 from wishlist_items wi
    where wi.couple_id = c.id and wi.title = w.title
  );

-- Seed 一条小纸条
insert into love_notes (couple_id, content, pinned)
select c.id, '练 cheer 要小心一点，也记得喝水。', true
from couples c
where c.private_slug = 'from-maybe-to-us-8x4p'
  and not exists (
    select 1 from love_notes ln
    where ln.couple_id = c.id and ln.content = '练 cheer 要小心一点，也记得喝水。'
  );

-- =============================================================================
-- Storage bucket for memory images
-- 不能在 SQL 里建 bucket，请到 Dashboard:
--   Storage → New bucket → name: couple-memory-images → Public bucket: ✓
-- =============================================================================

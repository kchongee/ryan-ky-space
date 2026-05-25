-- =============================================================================
-- Add memory_point_photos table
-- 之前漏了：告白 journey 里每个记忆点（pet-cafe、fun-fair 等）的照片
-- 之前存在 localStorage，她在自己手机上看不到你上传的照片。改成存 DB。
-- 跑法：贴到 Supabase SQL Editor → Run
-- =============================================================================

create table if not exists memory_point_photos (
  id uuid primary key default gen_random_uuid(),
  couple_id uuid not null references couples(id) on delete cascade,
  stop_id text not null,
  image_url text not null,
  storage_path text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (couple_id, stop_id)
);

create index if not exists memory_point_photos_couple_idx
  on memory_point_photos (couple_id);

drop trigger if exists memory_point_photos_set_updated_at on memory_point_photos;
create trigger memory_point_photos_set_updated_at
  before update on memory_point_photos
  for each row execute function set_updated_at();

alter table memory_point_photos enable row level security;

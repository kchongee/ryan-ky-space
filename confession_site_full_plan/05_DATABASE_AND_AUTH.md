# Database and Auth Plan

## Recommended Database

Use Supabase Postgres.

## Core Design Rules

1. Do not hard delete romantic content by default.
2. Use `status = active | inactive`.
3. Keep `created_by` for future accountability.
4. Keep timestamps.
5. Keep couple-level scoping on every shared table.
6. Use RLS before production.

---

# Tables Overview

```txt
profiles
couples
couple_members
confession_journeys
confession_responses
memories
memory_images
wishlist_items
love_notes
important_dates
activity_events
```

---

# 1. profiles

Stores user profile data after auth.

```sql
create table profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  display_name text,
  avatar_url text,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);
```

## Notes

- You can manually create your profile first.
- Her profile can be created after she joins.

---

# 2. couples

Represents one couple space.

```sql
create table couples (
  id uuid primary key default gen_random_uuid(),
  couple_name text not null default '我们的小空间',
  owner_user_id uuid references auth.users(id),
  private_slug text unique not null,
  invite_code text unique,
  relationship_start_date date,
  first_chat_date date,
  confession_date date,
  status text not null default 'pending',
  created_at timestamptz default now(),
  updated_at timestamptz default now(),

  constraint couples_status_check
    check (status in ('pending', 'active', 'paused'))
);
```

## Suggested Status Meaning

```txt
pending = confession prepared but not accepted
active = accepted / couple space active
paused = temporarily paused
```

## Main Routing Meaning

`couples.status` is the main switch for `/love/[slug]`.

```txt
pending:
  show first-time confession journey unless latest response is answer_in_person

active:
  show UnlockedLanding, with options to enter /space or replay

paused:
  show PausedLanding
```

The private love link should not restart the confession journey by default after `status = active`.

---

# 3. couple_members

```sql
create table couple_members (
  id uuid primary key default gen_random_uuid(),
  couple_id uuid not null references couples(id) on delete cascade,
  user_id uuid not null references auth.users(id) on delete cascade,
  role text not null default 'partner',
  display_name text,
  joined_at timestamptz default now(),
  status text not null default 'active',

  constraint couple_members_role_check
    check (role in ('owner', 'partner')),

  constraint couple_members_status_check
    check (status in ('active', 'inactive')),

  unique (couple_id, user_id)
);
```

---

# 4. confession_journeys

Stores configured confession content.

You can hardcode first, but table gives flexibility.

```sql
create table confession_journeys (
  id uuid primary key default gen_random_uuid(),
  couple_id uuid not null references couples(id) on delete cascade,
  title text not null,
  subtitle text,
  slug text unique not null,
  content jsonb not null default '{}'::jsonb,
  status text not null default 'draft',
  published_at timestamptz,
  created_at timestamptz default now(),
  updated_at timestamptz default now(),

  constraint confession_journeys_status_check
    check (status in ('draft', 'published', 'archived'))
);
```

## Status Note

`confession_journeys.status` should keep draft/published/content state only. The main post-confession routing should be controlled by:

- `couples.status`
- latest `confession_responses.response`

Do not rely only on `confession_journeys.status` to decide whether `/love/[slug]` should show the confession flow or unlocked landing.

## Example JSON Content

```json
{
  "opening": {
    "title": "妳发现了一个小网站。",
    "body": ["这个网站不是普通的页面。", "也不是我随便做来玩的。"]
  },
  "memoryMap": [
    {
      "title": "Pet Cafe 的日式午餐",
      "body": "第一次去 pet cafe，妳吃麻婆豆腐饭，我吃拉面。"
    }
  ],
  "evidenceCards": [
    {
      "front": "第一天就聊到很夜",
      "back": "其实从第一天聊到很夜开始，我就有一点点心动了。"
    }
  ]
}
```

## Recommendation

For first build, hardcode the copy in `confession-content.ts`.

Move to DB later if you want an admin editor.

---

# 5. confession_responses

```sql
create table confession_responses (
  id uuid primary key default gen_random_uuid(),
  couple_id uuid not null references couples(id) on delete cascade,
  journey_id uuid references confession_journeys(id) on delete set null,
  response text not null,
  responded_at timestamptz default now(),
  metadata jsonb default '{}'::jsonb,

  constraint confession_responses_response_check
    check (response in ('accepted', 'answer_in_person'))
);
```

## Do not include a `rejected` button in UI.

If she wants to say no, that should happen respectfully in person/chat, not as a “failure route”.

## Response State Transitions

### When She Clicks `我愿意 ❤️`

Do:

```sql
update couples
set
  status = 'active',
  relationship_start_date = current_date,
  confession_date = current_date,
  updated_at = now()
where id = :couple_id;
```

Then:

```sql
insert into confession_responses (
  couple_id,
  journey_id,
  response,
  responded_at
) values (
  :couple_id,
  :journey_id,
  'accepted',
  now()
);
```

Result:

```txt
/love/[slug] should now show UnlockedLanding by default.
/space is unlocked.
/love/[slug]/replay preserves the original confession journey.
```

### When She Clicks `我想当面回答你`

Do:

```sql
insert into confession_responses (
  couple_id,
  journey_id,
  response,
  responded_at
) values (
  :couple_id,
  :journey_id,
  'answer_in_person',
  now()
);
```

Do not set:

```txt
couples.status = active
```

Keep:

```txt
couples.status = pending
```

Result:

```txt
/love/[slug] should show AnswerInPersonReturningLanding.
/space is not unlocked yet.
```

---

# 6. memories

```sql
create table memories (
  id uuid primary key default gen_random_uuid(),
  couple_id uuid not null references couples(id) on delete cascade,
  title text not null,
  content text,
  memory_date date not null,
  location text,
  mood text,
  created_by uuid references auth.users(id),
  status text not null default 'active',
  is_favorite boolean default false,
  source_type text default 'manual',
  source_id uuid,
  created_at timestamptz default now(),
  updated_at timestamptz default now(),

  constraint memories_status_check
    check (status in ('active', 'inactive')),

  constraint memories_source_type_check
    check (source_type in ('manual', 'wishlist', 'note', 'confession'))
);
```

## User-facing Delete

Technical:

```txt
status = inactive
```

UI:

```txt
先藏起来
```

---

# 7. memory_images

```sql
create table memory_images (
  id uuid primary key default gen_random_uuid(),
  memory_id uuid not null references memories(id) on delete cascade,
  couple_id uuid not null references couples(id) on delete cascade,
  image_url text not null,
  storage_path text,
  caption text,
  sort_order int default 0,
  status text not null default 'active',
  created_at timestamptz default now(),

  constraint memory_images_status_check
    check (status in ('active', 'inactive'))
);
```

---

# 8. wishlist_items

```sql
create table wishlist_items (
  id uuid primary key default gen_random_uuid(),
  couple_id uuid not null references couples(id) on delete cascade,
  title text not null,
  description text,
  status text not null default 'active',
  completed_at timestamptz,
  completed_memory_id uuid references memories(id) on delete set null,
  created_by uuid references auth.users(id),
  created_at timestamptz default now(),
  updated_at timestamptz default now(),

  constraint wishlist_items_status_check
    check (status in ('active', 'completed', 'inactive'))
);
```

## Wishlist Status

```txt
active = 想做
completed = 完成了
inactive = 先藏起来
```

---

# 9. love_notes

```sql
create table love_notes (
  id uuid primary key default gen_random_uuid(),
  couple_id uuid not null references couples(id) on delete cascade,
  content text not null,
  created_by uuid references auth.users(id),
  pinned boolean default false,
  status text not null default 'active',
  converted_memory_id uuid references memories(id) on delete set null,
  created_at timestamptz default now(),
  updated_at timestamptz default now(),

  constraint love_notes_status_check
    check (status in ('active', 'inactive'))
);
```

---

# 10. important_dates

```sql
create table important_dates (
  id uuid primary key default gen_random_uuid(),
  couple_id uuid not null references couples(id) on delete cascade,
  title text not null,
  date date not null,
  type text not null default 'custom',
  repeat_yearly boolean default false,
  status text not null default 'active',
  created_by uuid references auth.users(id),
  created_at timestamptz default now(),
  updated_at timestamptz default now(),

  constraint important_dates_type_check
    check (type in ('first_chat', 'confession', 'relationship_start', 'birthday', 'custom')),

  constraint important_dates_status_check
    check (status in ('active', 'inactive'))
);
```

---

# 11. activity_events

Optional but useful for future.

```sql
create table activity_events (
  id uuid primary key default gen_random_uuid(),
  couple_id uuid not null references couples(id) on delete cascade,
  actor_user_id uuid references auth.users(id),
  event_type text not null,
  target_type text,
  target_id uuid,
  metadata jsonb default '{}'::jsonb,
  created_at timestamptz default now()
);
```

Examples:

```txt
memory.created
memory.hidden
wishlist.completed
note.created
confession.accepted
```

---

# Supabase Storage

Bucket:

```txt
couple-memory-images
```

Path pattern:

```txt
couples/{coupleId}/memories/{memoryId}/{filename}
```

## Upload Rules

- Max file size: 5MB or 10MB.
- Accept image/jpeg, image/png, image/webp.
- Compress client-side later if needed.

---

# RLS Strategy

## Helper Function

```sql
create or replace function is_couple_member(target_couple_id uuid)
returns boolean as $$
  select exists (
    select 1
    from couple_members
    where couple_members.couple_id = target_couple_id
      and couple_members.user_id = auth.uid()
      and couple_members.status = 'active'
  );
$$ language sql security definer;
```

## couples Policy

```sql
alter table couples enable row level security;

create policy "Members can view their couples"
on couples for select
using (
  owner_user_id = auth.uid()
  or is_couple_member(id)
);
```

## memories Policy

```sql
alter table memories enable row level security;

create policy "Members can view memories"
on memories for select
using (is_couple_member(couple_id));

create policy "Members can insert memories"
on memories for insert
with check (is_couple_member(couple_id));

create policy "Members can update memories"
on memories for update
using (is_couple_member(couple_id));
```

Apply similar rules to:

- wishlist_items
- love_notes
- important_dates
- memory_images

## Confession Public Read

For the confession journey, you may need public read by slug before login.

Option:

- Create a route handler using service role to read by slug.
- Or allow public select only for published journeys with slug.

Safer approach:

- Use a Next.js server route to read published journey by slug.
- Do not expose service role to browser.

---

# Initial Seed Data

## Couple

```sql
insert into couples (
  couple_name,
  private_slug,
  relationship_start_date,
  first_chat_date,
  confession_date,
  status
) values (
  '我们的小空间',
  'from-maybe-to-us-8x4p',
  null,
  null,
  null,
  'pending'
);
```

## Important Dates

Add after you know exact dates:

```sql
insert into important_dates (couple_id, title, date, type, repeat_yearly)
values
  ('COUPLE_ID', '第一次聊到很夜', '2026-XX-XX', 'first_chat', false),
  ('COUPLE_ID', '告白日', '2026-XX-XX', 'confession', true);
```

## Wishlist Seed Ideas

```sql
insert into wishlist_items (couple_id, title, description)
values
  ('COUPLE_ID', '一起唱 K', '以后想听妳唱很多歌'),
  ('COUPLE_ID', '一起去新的 pet cafe', '再去看可爱的动物'),
  ('COUPLE_ID', '一起吃甜点', 'PJ / Puchong 都可以'),
  ('COUPLE_ID', '一起去 KLCC 拍照', '记录新的小片段'),
  ('COUPLE_ID', '一起逛 Watson 买奇奇怪怪的东西', '生活化但很像我们');
```

---

# Auth UX

## Login Copy

Title:

加入我们的小空间

Body:

这里是我们一起记录小事的地方。  
输入 email 后，我会给妳一个安全的登入链接。

Button:

发送登入链接

## Invite Flow

1. She reaches `/space/join?invite=xxx`.
2. If not logged in, show magic link form.
3. After login, validate invite code.
4. Insert into `couple_members`.
5. Redirect `/space`.

## Low-friction Alternative

For first romantic use:

- Let accepted page show read-only preview.
- Ask login only when she wants to add something.

Copy:

> 想一起写新的甜蜜证据时，再加入就好。

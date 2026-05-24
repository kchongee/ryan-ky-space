# Backlog and Future Ideas

These are ideas after the first full release.

Do not build all of these before confession unless you have enough time.

---

# V1.5 Enhancements

## 1. Passcode Protection

Before opening the confession journey, ask:

```txt
请输入只有妳可能知道的小暗号
```

Possible passcode ideas:

- A place.
- A food.
- A small inside joke.

Be careful: do not make it too hard.

## 2. Music Mode

Add optional background music toggle.

Rules:

- Default off.
- Let her tap to play.
- Do not autoplay loudly.

Button:

```txt
播放一点点背景音乐
```

## 3. More Personal Animations

- Small map route drawing.
- Floating blue/pink dots.
- Evidence cards stamped as “已确认”.
- Heart progress terminal effect.

## 4. Memory Reactions

Allow reactions on memories:

- ❤️
- 🥺
- 😆
- 🍰
- 🎤
- 📸

## 5. Memory Tags

Tags:

- 甜点
- 约会
- 日常
- Cheer
- KTV
- 旅行
- 小插曲

---

# V2 Features

## 1. Date Spinner / 约会轮盘

A wheel that randomly chooses what to do.

Categories:

- 吃甜点
- 唱 K
- 看电影
- 逛街
- 夜景
- Pet cafe
- 安静陪伴
- 火锅
- 去拍照
- 逛 Watson

Flow:

```txt
Spin
↓
Get idea
↓
Save to wishlist
↓
Complete later
↓
Convert to memory
```

This connects directly to existing wishlist/memory modules.

## 2. Monthly Recap

Generate monthly summary:

```txt
这个月我们一起：
- 去了 X 个地方
- 新增了 X 个甜蜜证据
- 完成了 X 件想做的事
- 留了 X 张小纸条
```

## 3. Anniversary Recap

On 100 days / 1 year:

- Show top memories.
- Show first memory.
- Show favorite notes.
- Create a recap page.

## 4. Private Photo Gallery

- Album view.
- Filter by month.
- Favorite photos.
- Download album.

## 5. Shared Calendar

Add future dates:

- Date plans.
- Birthdays.
- Cheer events.
- KTV plans.
- Anniversary.

## 6. Gentle Reminder System

Examples:

- “今天要不要留一句话？”
- “这个愿望好像还没完成。”
- “距离纪念日还有 X 天。”

Use carefully.  
Do not make it feel like a chore.

---

# V3 Features

## 1. Mood Check-in

Only add this later, when relationship is stable.

Options:

- 开心
- 普通
- 有点累
- 想被哄
- 想安静
- 想聊天
- 想吃甜的

Good copy:

```txt
今天想被怎样对待？
```

Avoid making it clinical.

## 2. Repair Mode

For small conflicts.

Possible options:

- 我想好好说
- 我需要一点时间
- 我想被抱抱
- 我不是生气，是有点难过
- 我想解释但不知道怎么开口

Use only if both are comfortable.

## 3. Couple Prompts

Daily or weekly questions:

- 这个星期最开心的一刻是什么？
- 最近有没有什么想一起做？
- 我有什么地方可以更体贴？
- 下一次想去哪里？

## 4. AI-assisted Memory Summary

Use AI to summarize memories into gentle recap.

Important:

- Do not send private data to AI without consent.
- Make this optional.

## 5. Export to PDF

Create an anniversary PDF:

- Cover page.
- Timeline.
- Favorite photos.
- Notes.
- Wishlist completed items.

---

# Technical Backlog

## 1. Admin Editor

Build a hidden admin page to edit confession copy.

Route:

```txt
/admin/confession
```

Features:

- Edit opening copy.
- Edit memory stops.
- Edit evidence cards.
- Preview.

## 2. Real-time Updates

Use Supabase Realtime:

- New notes appear instantly.
- New memories appear instantly.
- Wishlist completion updates live.

## 3. Offline Support

PWA:

- Add manifest.
- Add service worker.
- Cache static confession pages.

## 4. Data Export

- Export JSON.
- Export CSV.
- Export PDF.

## 5. Audit Log

Use `activity_events` to show:

```txt
今天新增了一段小回忆
今天完成了一件想做的事
```

## 6. Role Permissions

More advanced roles:

- Owner can manage settings.
- Partner can add/edit own content.
- Both can hide their own content.
- Shared delete requires confirmation.

---

# Design Backlog

## 1. Custom Illustrations

Small illustrations:

- Pet cafe.
- Dessert.
- KLCC.
- Fun fair.
- Watson.
- KTV mic.
- Cheer star.

## 2. Theme Switcher

Themes:

- 蓝粉日记
- 暖色甜点
- 夜景模式
- Fun Fair mode

## 3. Timeline Map Mode

Instead of simple vertical timeline:

- Draw an actual path.
- Each stop becomes a pin.
- Tap pin to open memory.

## 4. Polaroid Memory Cards

For photo memories:

- Polaroid card style.
- Date caption.
- Handwritten-like small note.

## 5. Ticket Stub Style

For places/events:

- Fun fair ticket style.
- Dessert receipt style.
- KTV ticket style.

---

# Product Rule for Future Features

Before adding any feature, ask:

1. Does it make the relationship warmer?
2. Does it help us remember small things?
3. Does it reduce pressure, not increase it?
4. Does it still feel like “us”?
5. Would she actually enjoy using it?

If not, do not build it yet.

---

# Prioritization

## Must Have

- Confession journey.
- Accepted unlock.
- Unlocked landing after acceptance.
- Replay mode for the original confession journey.
- Gentle returning page after `我想当面回答你`.
- Memories.
- Wishlist.
- Notes.
- Important dates.
- Auth/invite.
- Mobile responsiveness.
- Privacy.

## Should Have

- Image upload.
- Gallery.
- Convert wishlist/note to memory.
- Seed data.
- Soft animations.

## Could Have

- Music.
- Date spinner.
- Reactions.
- Monthly recap.
- Passcode.

## Later

- Mood check-in.
- Repair mode.
- AI summaries.
- PDF export.
- PWA.

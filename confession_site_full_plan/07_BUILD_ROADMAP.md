# Full Build Roadmap

This is a practical roadmap to build the complete version, not only an MVP.

## Overall Build Strategy

Build in layers:

1. Static confession journey.
2. Polished animations and mobile UX.
3. Supabase schema and data layer.
4. Couple space read/write features.
5. Auth and invite flow.
6. Image upload.
7. Testing and deployment.
8. Final copy review and private launch.

---

# Stage 0: Preparation

## Goal

Make sure content, design, and tech direction are stable before coding.

## Tasks

- [ ] Confirm final project name.
- [ ] Confirm exact dates if you want day counters.
- [ ] Confirm whether to use 妳 or 你.
- [ ] Confirm whether she will view it alone or beside you.
- [ ] Confirm if you want passcode protection.
- [ ] Prepare any photos if you want to include them.
- [ ] Create Supabase project.
- [ ] Create Vercel project.
- [ ] Create GitHub repository.

## Recommended Decisions

- Use `妳`.
- Use private slug.
- Do not require login during confession.
- Use login only for couple app editing.
- Use Next.js + Supabase.

---

# Stage 1: Project Setup

## Goal

Create the app foundation.

## Commands

```bash
pnpm create next-app confession-space --ts --tailwind --eslint --app
cd confession-space

pnpm add @supabase/supabase-js @supabase/ssr framer-motion lucide-react date-fns zod react-hook-form @hookform/resolvers sonner clsx tailwind-merge
```

Optional shadcn:

```bash
pnpm dlx shadcn@latest init
pnpm dlx shadcn@latest add button card input textarea dialog badge tabs dropdown-menu
```

## Tasks

- [ ] Setup Tailwind theme.
- [ ] Add global color variables.
- [ ] Add base layout.
- [ ] Add metadata noindex.
- [ ] Create shared UI components:
  - [ ] PageContainer
  - [ ] SoftBackground
  - [ ] SoftCard
  - [ ] RomanticButton
  - [ ] EmptyState

## Done When

- App runs locally.
- Basic page renders with correct background.
- Mobile width looks good.

---

# Stage 2: Static Confession Journey

## Goal

Build all confession pages with hardcoded content first.

## Routes

Recommended:

```txt
/love/[slug]
/love/[slug]/signal
/love/[slug]/map
/love/[slug]/evidence
/love/[slug]/details
/love/[slug]/progress
/love/[slug]/confession
/love/[slug]/accepted
/love/[slug]/answer-in-person
/love/[slug]/replay
```

## Tasks

- [ ] Create `confession-content.ts`.
- [ ] Build Opening page.
- [ ] Build Signal Check page.
- [ ] Build Memory Map page.
- [ ] Build Evidence Cards page.
- [ ] Build Her Details page.
- [ ] Build Heart Progress page.
- [ ] Build Confession page.
- [ ] Build Accepted page.
- [ ] Build Answer In Person page.
- [ ] Build Replay intro/final page shell.
- [ ] Add placeholder Unlocked Landing page shell.
- [ ] Add placeholder Answer In Person Returning page shell.

## Done When

- Full journey can be clicked through.
- No database needed yet.
- All copy looks good on mobile.
- Replay mode exists visually, even before database state routing is wired.

---

# Stage 3: Animation and UX Polish

## Goal

Make the experience feel romantic and intentional.

## Tasks

- [ ] Add page fade transitions.
- [ ] Add Signal Check timed loading.
- [ ] Add timeline item reveal.
- [ ] Add Evidence Card flip/tap behavior.
- [ ] Add Her Details tag selection animation.
- [ ] Add Heart Progress step animation.
- [ ] Add soft celebration on accepted page.
- [ ] Add loading states to confession buttons.
- [ ] Add reduced motion consideration if needed.

## Quality Rules

- Animation should support emotion, not distract.
- Total Signal Check wait should be under 5 seconds.
- Total Heart Progress wait should be under 6 seconds.
- No animation should break mobile scrolling.

## Done When

- Journey feels smooth.
- She can understand where to click.
- Nothing feels like a gimmick.

---

# Stage 4: Supabase Database Setup

## Goal

Create persistence layer.

## Tasks

- [ ] Create Supabase project.
- [ ] Add environment variables.
- [ ] Create tables:
  - [ ] profiles
  - [ ] couples
  - [ ] couple_members
  - [ ] confession_journeys
  - [ ] confession_responses
  - [ ] memories
  - [ ] memory_images
  - [ ] wishlist_items
  - [ ] love_notes
  - [ ] important_dates
  - [ ] activity_events
- [ ] Create storage bucket.
- [ ] Add RLS policies.
- [ ] Seed initial couple row.
- [ ] Seed wishlist ideas.
- [ ] Seed important dates if known.

## Done When

- You can query couple by private slug.
- You can save confession response.
- You can create/read memories from local dev.

---

# Stage 5: Confession Response Integration

## Goal

Make the confession buttons save state.

## Tasks

- [ ] Create route handler or server action for response.
- [ ] On `我愿意`, insert `confession_responses`.
- [ ] Update couple status to `active`.
- [ ] Set `relationship_start_date`.
- [ ] Set `confession_date`.
- [ ] Redirect to accepted page.
- [ ] On `我想当面回答你`, insert response.
- [ ] Keep couple status as `pending`.
- [ ] Redirect to answer-in-person page.
- [ ] Add `/love/[slug]` status check:
  - [ ] `active` shows `UnlockedLanding`.
  - [ ] `paused` shows `PausedLanding`.
  - [ ] latest `answer_in_person` shows `AnswerInPersonReturningLanding`.
  - [ ] otherwise shows first-time opening page.
- [ ] Add `/love/[slug]/replay` behavior.
- [ ] Add error handling.

## User-facing Error Copy

```txt
刚刚没有保存成功，但这句话还是算数。
可以再按一次。
```

## Done When

- Responses are saved in database.
- Accepted route unlocks couple space link.
- Reopening `/love/[slug]` after acceptance shows `UnlockedLanding`.
- Reopening `/love/[slug]` after `answer_in_person` shows the gentle waiting page.
- Replay final page does not show first-time answer buttons.
- Answer-in-person route does not feel negative.

---

# Stage 6: Couple App Shell

## Goal

Build the app structure after acceptance.

## Routes

```txt
/space
/space/memories
/space/wishlist
/space/notes
/space/dates
/space/gallery
/space/settings
```

## Tasks

- [ ] Create `SpaceShell`.
- [ ] Create bottom nav.
- [ ] Create page header.
- [ ] Create shared layout.
- [ ] Add mobile navigation.
- [ ] Add desktop responsive layout if needed.

## Done When

- All routes exist.
- Bottom nav works.
- UI feels like continuation of confession site.

---

# Stage 7: Memories Module

## Goal

Build “我们的甜蜜证据”.

## Features

- List memories.
- Add memory.
- Edit memory.
- Hide memory.
- Favorite memory.
- Optional image upload.

## Tasks

- [ ] Create memory query functions.
- [ ] Create memory actions.
- [ ] Create zod schema.
- [ ] Build MemoryTimeline.
- [ ] Build MemoryCard.
- [ ] Build MemoryForm.
- [ ] Build Add Memory page/dialog.
- [ ] Build Edit Memory page/dialog.
- [ ] Build hide confirmation dialog.
- [ ] Add toast messages.

## Toast Copy

Created:

```txt
新的甜蜜证据保存好了。
```

Updated:

```txt
这段小回忆更新好了。
```

Hidden:

```txt
已经先帮它藏起来了。
```

## Done When

- Both users can add memories after auth.
- Memory list shows active only by default.
- Hidden memories do not show in main timeline.

---

# Stage 8: Wishlist Module

## Goal

Build “想和妳一起做的事”.

## Features

- List wishlist items.
- Add item.
- Edit item.
- Hide item.
- Complete item.
- Convert completed item to memory.

## Tasks

- [ ] Create wishlist query functions.
- [ ] Create wishlist actions.
- [ ] Create WishlistItemCard.
- [ ] Create WishlistForm.
- [ ] Create CompleteWishDialog.
- [ ] Implement complete flow.
- [ ] Implement convert-to-memory flow.

## Initial Seed Items

- 一起唱 K
- 一起去看 cheer
- 一起吃甜点
- 一起去新的 pet cafe
- 一起去 KLCC 拍照
- 一起去 fun fair again
- 一起去旅行
- 一起逛 Watson 买奇奇怪怪的东西

## Done When

- Wishlist can be used as real couple planning module.
- Completed item can become memory.

---

# Stage 9: Notes Module

## Goal

Build “今天偷偷留给妳的话”.

## Features

- Add note.
- List notes.
- Pin note.
- Hide note.
- Convert note to memory.

## Tasks

- [ ] Create note query functions.
- [ ] Create note actions.
- [ ] Create NoteComposer.
- [ ] Create NoteCard.
- [ ] Create pinned note style.
- [ ] Create hide action.
- [ ] Create convert-to-memory action.

## Done When

- Notes feel lightweight.
- Adding one takes less than 10 seconds.
- Notes do not feel like a formal message board.

---

# Stage 10: Important Dates Module

## Goal

Build anniversary/day counter system.

## Features

- Show known days.
- Show together days.
- Show upcoming important dates.
- Add custom date.
- Repeat yearly option.

## Tasks

- [ ] Create date utility functions.
- [ ] Create important date query/actions.
- [ ] Build DayCounterCard.
- [ ] Build ImportantDateCard.
- [ ] Build AddDateDialog.
- [ ] Build UpcomingDatesList.

## Done When

- Dashboard can show:
  - 认识第 X 天
  - 在一起第 X 天
  - 下一次重要日子还有 X 天

---

# Stage 11: Auth and Invite Flow

## Goal

Let both people access the couple app.

## Recommended Flow

1. Confession journey requires no login.
2. Accepted page shows couple space preview.
3. Editing requires login.
4. Partner joins by invite link.

## Tasks

- [ ] Setup Supabase Auth.
- [ ] Create login page.
- [ ] Create auth callback route.
- [ ] Create join route.
- [ ] Validate invite code.
- [ ] Insert couple member.
- [ ] Protect `/space` routes.
- [ ] Add logout button in settings.

## Done When

- You can login.
- She can join with invite.
- Non-members cannot access `/space`.

---

# Stage 12: Image Upload

## Goal

Allow memories to include photos.

## Tasks

- [ ] Create Supabase storage bucket.
- [ ] Add upload component.
- [ ] Validate file type and size.
- [ ] Upload to path:
  - `couples/{coupleId}/memories/{memoryId}/{filename}`
- [ ] Insert memory_images row.
- [ ] Show image preview.
- [ ] Add gallery page.

## Done When

- User can add memory with photo.
- Gallery shows photos from active memories.

---

# Stage 13: Testing and QA

## Goal

Avoid embarrassment during the actual confession.

## Tasks

- [ ] Test all routes.
- [ ] Test on Chrome mobile.
- [ ] Test on Safari mobile if possible.
- [ ] Test slow network.
- [ ] Test accepted button.
- [ ] Test answer-in-person button.
- [ ] Test database insert.
- [ ] Test auth login.
- [ ] Test image upload.
- [ ] Test no placeholder text.
- [ ] Test private slug.
- [ ] Test mobile tap areas.
- [ ] Test copy line breaks.

## Done When

- You can run through the whole experience twice without issues.

---

# Stage 14: Deployment

## Goal

Launch privately.

## Tasks

- [ ] Push to GitHub.
- [ ] Connect to Vercel.
- [ ] Add env variables.
- [ ] Deploy staging.
- [ ] Test staging.
- [ ] Deploy production.
- [ ] Test production link.
- [ ] Confirm `noindex`.
- [ ] Prepare backup screenshots in case network fails.

## Done When

- Production link is stable.
- You are confident sending/showing it.

---

# Stage 15: Final Romantic Review

## Goal

Make sure it feels human, not like AI or a product demo.

## Checklist

- [ ] Does the copy sound like you?
- [ ] Are there too many words?
- [ ] Are there any overdramatic lines?
- [ ] Does it respect her shyness?
- [ ] Does it give her space?
- [ ] Does it avoid manipulation?
- [ ] Are the real details accurate?
- [ ] Is the final confession clear enough?
- [ ] Is the app unlock meaningful?

## Final Test

Read the entire website out loud.

If any sentence sounds like something you would never say in real life, rewrite it.

---

# Suggested Timeline

If you build seriously:

## Fast Version: 7–10 days

- Day 1: Setup + design system.
- Day 2: Static confession journey.
- Day 3: Animations.
- Day 4: Supabase setup.
- Day 5: Couple app shell + memories.
- Day 6: Wishlist + notes.
- Day 7: Auth + deployment.
- Extra days: polish.

## Comfortable Version: 2–3 weeks

- Week 1: Confession journey polished.
- Week 2: Couple app features.
- Week 3: Auth, upload, testing, polish.

## Recommended

Do not rush the romantic copy.

The technical part can be fixed.  
A sentence that feels too forced may ruin the mood.

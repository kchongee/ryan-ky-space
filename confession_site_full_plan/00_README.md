# 从好像，到我们 — Confession Website + Couple App Build Plan

> 一个从暧昧证据开始，慢慢走到正式告白，然后解锁两个人小空间的网站。

## Project Positioning

This is not just a confession website.

It is a two-phase romantic product:

1. **Before confession**
   - A private, playful, slightly flirty website.
   - It tells the story of how small moments became “心动证据”.
   - It ends with a sincere confession.

2. **After she accepts**
   - The site unlocks into “我们的小空间”.
   - Both people can add, edit, hide, and continue recording memories.
   - The confession becomes the beginning of a shared couple app.
   - The same private love link should no longer restart the confession by default.
   - The original confession journey is preserved as a replay/memory mode.

## State-Driven Product Correction

Core principle:

> 告白不是结束页面，而是解锁条件。

Before acceptance, the product state is:

> 暧昧证据收集中

After acceptance, the product state becomes:

> 甜蜜证据记录中

Short version:

> 告白成功后，不是重置，而是升级。

This means:

- Before she accepts, `/love/[slug]` opens the full confession journey.
- If she chooses `我想当面回答你`, `/love/[slug]` reopens to a warm waiting page, not a failure page.
- After she accepts, `/love/[slug]` opens an unlocked landing page with:
  - `进入我们的小空间`
  - `重看那天的小网站`
- The original confession journey remains available through `/love/[slug]/replay`.
- Replay mode should feel like revisiting a memory, not asking her to answer again.

## Best-fit Style

Based on the confirmed direction:

- Overall tone: **D + C**
  - Mature and sincere
  - Cute “理工男” system-style romance
- Language: **Chinese only**
- Her personality: **shy type**
- UX direction:
  - Private
  - Low-pressure
  - Soft
  - Slightly playful
  - Not too public
  - Not too cheesy
  - Not too childish

## Core Concept

Chinese title:

> 从好像，到我们

Alternative app name:

> 我们的小空间

Core sentence:

> 我不是突然喜欢妳，是这些小事一点一点累积之后，我越来越确定，我想成为妳身边更特别的人。

## Project Structure of This Plan

This folder contains the complete build plan:

1. `00_README.md`
   - Project summary and how to use this plan.

2. `01_PRODUCT_SPEC.md`
   - Full product requirements, product phases, user roles, core modules.

3. `02_USER_FLOW_AND_COPY.md`
   - Complete confession flow, page-by-page copywriting, button text, state text.

4. `03_DESIGN_SYSTEM_AND_UI.md`
   - Visual direction, colors, typography, layout, motion, component vibe.

5. `04_TECH_ARCHITECTURE.md`
   - Recommended tech stack, folder structure, frontend architecture.

6. `05_DATABASE_AND_AUTH.md`
   - Supabase database schema, auth strategy, RLS direction, status design.

7. `06_COMPONENT_AND_PAGE_BREAKDOWN.md`
   - Detailed components, props, behavior, interactions, states.

8. `07_BUILD_ROADMAP.md`
   - Actual step-by-step build plan from setup to launch.

9. `08_TESTING_DEPLOYMENT_AND_SAFETY.md`
   - Testing checklist, privacy, deployment, mobile QA, fallback plans.

10. `09_BACKLOG_AND_FUTURE_IDEAS.md`
    - Future enhancements after the first full release.

11. `10_ENGINEERING_TEAM.md`
    - Team ownership, delivery pods, milestones, and operating model.

## Recommended Tech Stack

Recommended stack:

- **Next.js App Router**
- **TypeScript**
- **Tailwind CSS**
- **Framer Motion**
- **Supabase**
- **Vercel**
- Optional UI helpers:
  - shadcn/ui
  - lucide-react
  - date-fns
  - zod
  - react-hook-form
  - sonner

## Important Product Principle

Do not make it feel like:

> “I built a system to force you to answer.”

Make it feel like:

> “I carefully kept our little moments, and I want to honestly tell you how I feel.”

After acceptance, make it feel like:

> “This small website has become our private place, and the original confession is something we can revisit together.”

## Recommended Full Flow

```txt
Opening
↓
Signal Check
↓
Memory Map
↓
Evidence Cards
↓
Her Details
↓
Heart Progress
↓
Confession
↓
Accepted Unlock
↓
Our Little Space
```

## Returning Flow After Acceptance

```txt
Open same private link again
↓
System checks couple status = active
↓
Unlocked Landing Page
↓
Primary: 进入我们的小空间
Secondary: 重看那天的小网站
```

## Returning Flow After Answer In Person

```txt
Open same private link again
↓
System checks latest response = answer_in_person
↓
Warm waiting page
↓
Options:
- 重看网站
- 继续看最后一页
```

## Recommended Couple App Modules

After she accepts, unlock:

1. **Today With You**
   - Day counter
   - Latest memory
   - Next planned thing
   - Secret note preview

2. **甜蜜证据**
   - The after-confession version of “暧昧证据”
   - A shared memory timeline

3. **想和妳一起做的事**
   - Wishlist
   - Can convert completed wishes into memories

4. **今天偷偷留给妳的话**
   - Soft private notes

5. **小日子**
   - Anniversary counter
   - Important dates

6. **照片 / Moment Gallery**
   - Optional full version
   - Attached to memories

## Suggested First Full Release Scope

This is more than MVP, but still realistic:

### Confession Site

- Opening
- Signal Check
- Memory Map
- Evidence Cards
- Her Details
- Heart Progress
- Confession
- Accepted Unlock
- Unlocked landing when returning after acceptance
- Replay mode for the original confession journey

### Couple App

- Invite / couple access
- Couple dashboard
- Memory timeline
- Add/edit/hide memory
- Wishlist
- Complete wishlist item
- Convert wishlist item to memory
- Notes
- Hide notes
- Important dates
- Basic image upload
- Mobile responsive UI
- Deployment to Vercel

## Important Assumptions

This plan assumes:

- She will view it mostly on mobile.
- You will probably show it privately, not publicly.
- You want Chinese-only copywriting.
- You want a polished full build, not just a demo.
- You prefer a practical tech stack that you can actually build with your current frontend/backend direction.

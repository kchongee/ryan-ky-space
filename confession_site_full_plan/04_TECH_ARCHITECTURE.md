# Technical Architecture

## Recommended Stack

```txt
Framework: Next.js App Router
Language: TypeScript
Styling: Tailwind CSS
Animation: Framer Motion
Database/Auth/Storage: Supabase
Deployment: Vercel
Forms: react-hook-form + zod
Dates: date-fns
Icons: lucide-react
Toasts: sonner
UI base: shadcn/ui optional
```

## Why This Stack

### Next.js

- You are familiar with Next.js.
- Good for static confession pages and dynamic couple app.
- Easy deployment via Vercel.
- App Router supports clean route groups.

### Supabase

- Database.
- Auth.
- Storage for photos.
- Row Level Security.
- Realtime possible later.

### Framer Motion

- Smooth emotional transitions.
- Progress bar.
- Flip cards.
- Page transitions.

## App Architecture

Use route groups:

```txt
app/
  page.tsx
  (public)/
    love/
      [slug]/
        page.tsx
        signal/
          page.tsx
        map/
          page.tsx
        evidence/
          page.tsx
        details/
          page.tsx
        progress/
          page.tsx
        confession/
          page.tsx
        accepted/
          page.tsx
        answer-in-person/
          page.tsx
        replay/
          page.tsx

  (space)/
    space/
      layout.tsx
      page.tsx
      memories/
        page.tsx
        new/
          page.tsx
        [memoryId]/
          page.tsx
          edit/
            page.tsx
      wishlist/
        page.tsx
      notes/
        page.tsx
      dates/
        page.tsx
      gallery/
        page.tsx
      settings/
        page.tsx

  auth/
    login/
      page.tsx
    callback/
      route.ts

  api/
    confession-response/
      route.ts
    upload/
      route.ts
```

## Suggested Source Structure

```txt
src/
  app/
  components/
    confession/
      OpeningSection.tsx
      SignalCheck.tsx
      MemoryMap.tsx
      EvidenceCard.tsx
      EvidenceCardsSection.tsx
      HerDetails.tsx
      HeartProgress.tsx
      ConfessionSection.tsx
      AcceptedUnlock.tsx
      UnlockedLanding.tsx
      AnswerInPersonReturningLanding.tsx
      ConfessionReplayPage.tsx
      PausedLanding.tsx

    space/
      SpaceShell.tsx
      BottomNav.tsx
      DashboardSummary.tsx
      DayCounterCard.tsx
      MemoryCard.tsx
      MemoryForm.tsx
      WishlistItemCard.tsx
      WishlistForm.tsx
      NoteCard.tsx
      NoteForm.tsx
      ImportantDateCard.tsx

    ui/
      Button.tsx
      Card.tsx
      Input.tsx
      Textarea.tsx
      Dialog.tsx
      Badge.tsx
      EmptyState.tsx
      PageContainer.tsx
      SoftBackground.tsx

  features/
    confession/
      confession-content.ts
      confession-actions.ts
      confession-queries.ts
      confession-types.ts

    couples/
      couple-queries.ts
      couple-types.ts

    memories/
      memory-actions.ts
      memory-queries.ts
      memory-types.ts
      memory-schema.ts

    wishlist/
      wishlist-actions.ts
      wishlist-queries.ts
      wishlist-types.ts
      wishlist-schema.ts

    notes/
      note-actions.ts
      note-queries.ts
      note-types.ts
      note-schema.ts

    dates/
      date-utils.ts
      important-date-actions.ts

  lib/
    supabase/
      browser.ts
      server.ts
      middleware.ts
    utils.ts
    routes.ts
    constants.ts
    date.ts

  styles/
    globals.css
```

## Route Strategy

## Public Confession Journey

The public journey can be available through a private slug:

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

This is better than generic routes because:

- You can keep it private.
- You can create future different journeys if needed.
- The slug can be unguessable.

Example:

```txt
/love/from-maybe-to-us-8x4p
```

## Status-Driven Love Link Behavior

`/love/[slug]` is the main private entry point and must check product state before rendering.

Preferred behavior:

```ts
const couple = await getCoupleBySlug(slug);

if (!couple) {
  notFound();
}

if (couple.status === "active") {
  return <UnlockedLanding couple={couple} />;
}

if (couple.status === "paused") {
  return <PausedLanding />;
}

const latestResponse = await getLatestConfessionResponse(couple.id);

if (latestResponse?.response === "answer_in_person") {
  return <AnswerInPersonReturningLanding couple={couple} />;
}

return <OpeningSection />;
```

Alternative:

```ts
if (couple.status === "active") {
  redirect("/space");
}
```

Preferred UX is not immediate redirect.

Show `UnlockedLanding` first, then let the user choose:

- `进入我们的小空间`
- `重看那天的小网站`

Reason:

- More romantic.
- Preserves the transformation feeling.
- Makes the original love link still meaningful after acceptance.

## Replay Route

```txt
/love/[slug]/replay
```

Purpose:

- Allows both people to rewatch the original confession journey after acceptance.
- Preserves the original confession as a memory.

Behavior:

```txt
/love/[slug]/replay
↓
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
Confession content shown as memory
```

Important:

- In replay mode, the final confession buttons should not behave like the first-time confession.
- Do not show `我愿意 ❤️` again as a decision action.
- Show memory-style actions:
  - `回到我们的小空间`
  - `重看前面的部分`
- Add a small label:

```txt
这是那一天的小网站。
```

## Couple Space Routes

```txt
/space
/space/memories
/space/wishlist
/space/notes
/space/dates
/space/gallery
/space/settings
```

These should require auth after full activation.

## Confession Response Mutation Rules

When she clicks `我愿意 ❤️`:

```txt
1. Insert confession_responses.response = accepted.
2. Update couples.status = active.
3. Set relationship_start_date.
4. Set confession_date.
5. Redirect to /love/[slug]/accepted.
```

When she clicks `我想当面回答你`:

```txt
1. Insert confession_responses.response = answer_in_person.
2. Keep couples.status = pending.
3. Redirect to /love/[slug]/answer-in-person.
```

Do not make `answer_in_person` unlock `/space`.

## Auth Strategy

For a smooth confession flow:

### Before accepted

- No login required.
- Use private slug.
- Optional passcode if you want extra privacy.

### After accepted

There are two options:

## Option A: Simple shared passcode first

Good for fastest romantic experience.

- After she accepts, show couple space.
- Use a shared passcode or local access token.
- Add real auth later.

Pros:

- No friction.
- Romantic flow not interrupted.

Cons:

- Less secure.
- Harder to know who added what.

## Option B: Supabase Auth magic link

More complete.

- You create your account.
- She can join later by invite link.
- Magic link login, no password.

Pros:

- Proper user identity.
- Better permissions.

Cons:

- More setup.
- Login can interrupt the romantic moment.

## Recommended Approach

Use hybrid:

1. Confession journey: no login, private slug.
2. Accepted page: show unlocked preview immediately.
3. Couple app editing: ask to “加入我们的小空间” using magic link later.

This avoids killing the mood.

## Data Fetching Strategy

Use server components for initial data.

Use server actions or route handlers for mutations.

Example:

```txt
Server component:
- Fetch couple info
- Fetch memory list
- Fetch wishlist list

Client component:
- Forms
- Animations
- Interactive cards
```

## State Management

You do not need Redux/Zustand for V1.

Use:

- React state for local UI.
- URL routes for flow.
- Supabase/database for persistent state.
- Optimistic UI only where simple.

## Environment Variables

```env
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=
NEXT_PUBLIC_SITE_URL=
PRIVATE_CONFESSION_SLUG=
```

Never expose service role key to browser.

## Middleware

Use middleware to protect `/space`.

Possible logic:

```txt
if route starts with /space:
  require Supabase session
else:
  allow
```

If using shared passcode, use signed cookie.

## Data Validation

Use zod schemas.

Example memory schema:

```ts
export const memorySchema = z.object({
  title: z.string().min(1).max(80),
  content: z.string().max(1000).optional(),
  memoryDate: z.string(),
  location: z.string().max(120).optional(),
  mood: z.string().max(40).optional(),
});
```

## Error Handling

User-facing messages should be soft:

- “刚刚没有保存成功，再试一次。”
- “图片好像上传失败了。”
- “这个小记录暂时打不开。”

Avoid:

- Raw database errors.
- Technical stack traces.

## Performance

Confession pages should be very fast.

Do:

- Keep images optimized.
- Lazy load heavy modules.
- Avoid huge JS libraries.
- Use simple CSS where possible.

## SEO / Privacy

Since this is private:

- Add `robots: { index: false, follow: false }`.
- Use `noindex`.
- Do not generate sitemap for private route.

In Next.js metadata:

```ts
export const metadata = {
  robots: {
    index: false,
    follow: false,
  },
};
```

## Deployment

Use Vercel.

Branches:

- `main`: production.
- `dev`: staging.

Recommended:

- Deploy staging first.
- Test on your phone.
- Test on her likely phone screen size.
- Only then send/show the production link.

## Packages

Install:

```bash
pnpm add @supabase/supabase-js @supabase/ssr framer-motion lucide-react date-fns zod react-hook-form @hookform/resolvers sonner clsx tailwind-merge
```

If using shadcn:

```bash
pnpm dlx shadcn@latest init
pnpm dlx shadcn@latest add button card input textarea dialog badge tabs dropdown-menu
```

## Suggested Development Commands

```bash
pnpm create next-app confession-space --ts --tailwind --eslint --app
cd confession-space

pnpm add @supabase/supabase-js @supabase/ssr framer-motion lucide-react date-fns zod react-hook-form @hookform/resolvers sonner clsx tailwind-merge
pnpm dev
```

## Production Checklist

Before sending the link:

- [ ] Works on mobile.
- [ ] All copy is correct.
- [ ] No placeholder text.
- [ ] No console errors.
- [ ] No broken route.
- [ ] Buttons work.
- [ ] Accepted route works.
- [ ] Answer in person route works.
- [ ] Private slug is not obvious.
- [ ] Database writes work.
- [ ] Image upload works if enabled.
- [ ] No private secret exposed.

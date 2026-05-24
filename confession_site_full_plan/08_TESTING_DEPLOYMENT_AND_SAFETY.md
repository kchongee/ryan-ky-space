# Testing, Deployment, Privacy, and Safety Plan

## Why This Matters

This website is emotionally important.  
A bug is not just a bug here — it can interrupt the confession moment.

So before showing it to her, test it like a production app.

---

# 1. Functional Testing Checklist

## Public Confession Flow

- [ ] Opening page loads.
- [ ] Button goes to Signal Check.
- [ ] Signal Check animation completes.
- [ ] Signal Check next button appears.
- [ ] Memory Map renders all stops.
- [ ] Evidence Cards can be tapped.
- [ ] Her Details tags are clickable.
- [ ] Heart Progress reaches 100%.
- [ ] Confession page loads.
- [ ] `我愿意 ❤️` works.
- [ ] `我想当面回答你` works.
- [ ] Accepted page loads.
- [ ] Answer-in-person page loads.
- [ ] Replay route loads.
- [ ] Replay final page does not show `我愿意 ❤️` again.
- [ ] Replay final page shows `回到我们的小空间`.
- [ ] No broken route.
- [ ] Back button behavior is acceptable.

## Status-Driven Routing Tests

### Pending

- [ ] Given couple status is `pending`.
- [ ] Opening `/love/[slug]` should show the confession opening page.
- [ ] It should not show `UnlockedLanding`.

### Accepted / Active

- [ ] Given couple status is `active`.
- [ ] Opening `/love/[slug]` should show `UnlockedLanding`.
- [ ] It should show a button to `/space`.
- [ ] It should show a button to `/love/[slug]/replay`.
- [ ] It should not restart the first-time confession journey by default.

### Answer In Person

- [ ] Given latest confession response is `answer_in_person`.
- [ ] Given couple status is still `pending`.
- [ ] Opening `/love/[slug]` should show `AnswerInPersonReturningLanding`.
- [ ] It should not unlock `/space`.
- [ ] It should offer `重看网站`.
- [ ] It should offer `继续看最后一页`.

### Paused

- [ ] Given couple status is `paused`.
- [ ] Opening `/love/[slug]` should show `PausedLanding`.
- [ ] It should not show couple app data.
- [ ] It should not restart the confession journey by default.

### Replay

- [ ] Given couple status is `active`.
- [ ] Opening `/love/[slug]/replay` should allow replaying the original confession content.
- [ ] Final page should not show `我愿意 ❤️` again.
- [ ] Final page should show `回到我们的小空间`.
- [ ] Replay should feel like a memory, not a new request for an answer.

### Accepted Button

- [ ] Clicking `我愿意 ❤️` should insert `confession_responses.response = accepted`.
- [ ] It should update `couples.status = active`.
- [ ] It should set `relationship_start_date`.
- [ ] It should set `confession_date`.
- [ ] It should route to accepted unlock page.
- [ ] Reopening `/love/[slug]` after this should show `UnlockedLanding`.

### Answer In Person Button

- [ ] Clicking `我想当面回答你` should insert `confession_responses.response = answer_in_person`.
- [ ] It should not update couple status to `active`.
- [ ] It should route to answer-in-person page.
- [ ] Reopening `/love/[slug]` after this should show `AnswerInPersonReturningLanding`.

## Couple App

- [ ] `/space` loads after auth.
- [ ] Day counter displays correct days.
- [ ] Memories list loads.
- [ ] Add memory works.
- [ ] Edit memory works.
- [ ] Hide memory works.
- [ ] Wishlist list loads.
- [ ] Add wishlist item works.
- [ ] Complete wishlist item works.
- [ ] Convert wish to memory works.
- [ ] Notes list loads.
- [ ] Add note works.
- [ ] Hide note works.
- [ ] Important dates display.
- [ ] Gallery loads if images exist.

## Auth

- [ ] Owner can login.
- [ ] Partner can join with invite link.
- [ ] Invalid invite code fails gracefully.
- [ ] Non-member cannot access `/space`.
- [ ] Logout works.
- [ ] Magic link callback works.

## Image Upload

- [ ] JPG upload works.
- [ ] PNG upload works.
- [ ] WebP upload works.
- [ ] Large image rejected gracefully.
- [ ] Uploaded image displays.
- [ ] Image does not break layout.
- [ ] Storage path is correct.

---

# 2. Mobile QA

Test on actual phone.

## Viewport Checklist

- [ ] iPhone small screen.
- [ ] iPhone larger screen.
- [ ] Android Chrome.
- [ ] Desktop narrow viewport.

## Mobile UX

- [ ] Text is readable.
- [ ] Buttons are easy to tap.
- [ ] No horizontal scroll.
- [ ] Cards fit screen.
- [ ] Timeline not cramped.
- [ ] Progress bar visible.
- [ ] Bottom nav does not cover content.
- [ ] Forms are not painful to fill.
- [ ] Keyboard does not hide important buttons.

## Recommended CSS

```css
html {
  scroll-behavior: smooth;
}

body {
  min-height: 100vh;
  overflow-x: hidden;
}
```

For mobile tap targets:

```css
button,
a {
  min-height: 44px;
}
```

---

# 3. Copy QA

## Read Out Loud

Read every page out loud.

Ask:

- Does this sound like me?
- Is this too dramatic?
- Is this too AI?
- Is this too long?
- Would she feel pressured?
- Would a shy girl feel safe reading this?

## Detail Accuracy

Verify:

- Pet cafe meal:
  - She ate 麻婆豆腐饭.
  - You ate ramen.
- She likes:
  - Blue.
  - Pink.
  - KTV.
  - Entertainment over food.
  - Cheer.
- Places:
  - Pet cafe.
  - Bukit Jalil Pavilion.
  - Bukit Jalil restobar.
  - Fun fair.
  - KLCC.
  - PJ dessert shop.
  - Puchong dessert shop.
  - Sri Petaling 辣椒板面.
  - Watson supplement moment.
- Cute habit:
  - Tongue-out photo.
- Heart moment:
  - First day chatted until late.
  - Fun fair hand-holding.

## Avoid These Lines

Do not include:

- “没有妳我不行”
- “妳是我的唯一”
- “我等这一天很久了”
- “妳一定要答应”
- “系统不允许妳拒绝”
- “妳逃不掉了”

These can feel pressuring.

---

# 4. Privacy Checklist

## Basic Privacy

- [ ] Use private slug.
- [ ] Do not use her real full name in URL.
- [ ] Add noindex metadata.
- [ ] Do not include in sitemap.
- [ ] Do not post publicly.
- [ ] Avoid public GitHub repo if copy is private.
- [ ] Do not include sensitive photos without consent.

## Private Slug

Good:

```txt
/love/from-maybe-to-us-8x4p
```

Bad:

```txt
/love/her-full-name
/love/confession
/love/i-love-you
```

## Metadata

Add noindex:

```ts
export const metadata = {
  robots: {
    index: false,
    follow: false,
  },
};
```

## Vercel Preview

Be careful with preview URLs.  
Do not share them widely.

---

# 5. Security Checklist

## Environment Variables

- [ ] Never expose Supabase service role key to client.
- [ ] Use `NEXT_PUBLIC_` only for safe public keys.
- [ ] Keep `.env.local` out of Git.
- [ ] Add `.env.local` to `.gitignore`.

## Supabase RLS

- [ ] Enable RLS on shared content tables.
- [ ] Only couple members can view couple app data.
- [ ] Public confession route should only expose intended content.
- [ ] Storage rules prevent random access if needed.

## Auth

- [ ] Use magic link or OAuth.
- [ ] Do not build insecure password system yourself.
- [ ] Validate invite code server-side.

---

# 6. Deployment Plan

## Recommended Environments

```txt
Local
↓
Vercel Preview / Staging
↓
Production
```

## Steps

1. Push code to GitHub.
2. Create Vercel project.
3. Add environment variables:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `SUPABASE_SERVICE_ROLE_KEY`
   - `NEXT_PUBLIC_SITE_URL`
4. Deploy.
5. Test preview.
6. Promote to production.
7. Test production on phone.

## Pre-launch Checklist

- [ ] Correct copy.
- [ ] Correct slug.
- [ ] Correct button behavior.
- [ ] Database insert works.
- [ ] No console errors.
- [ ] No placeholder images.
- [ ] No Lorem Ipsum.
- [ ] No broken mobile layout.
- [ ] No public indexing.

---

# 7. Backup Plan for Confession Day

Because network or phone issues can happen.

Prepare:

## Backup 1: Screenshot Flow

Take screenshots of each major page:

- Opening
- Memory Map
- Evidence Cards
- Heart Progress
- Confession

If the site fails, you can still show screenshots.

## Backup 2: Offline Text

Keep the confession text in Notes app.

## Backup 3: Short Verbal Version

Prepare this:

```txt
其实我不是突然想说这些。

从第一天聊到很夜开始，我就有一点点心动了。
后来一起去了很多地方，也有了很多只有我们知道的小片段。

Fun Fair 那一天，妳挽着我的手，我牵起妳的手的时候，
我好像更确定了，我想认真靠近妳。

所以我想问妳：
妳愿意让我以男朋友的身份，继续陪在妳身边吗？
```

## Backup 4: Local Build

If you want extra safety:

- Run production build on your laptop.
- Have a local copy.
- But phone viewing is still better for the actual moment.

---

# 8. Emotional Safety

## Respect Her Response

The website should give her space.

Good second option:

```txt
我想当面回答你
```

Not good:

```txt
拒绝
你确定？
再想想
系统不接受拒绝
```

## If She Chooses “Answer In Person”

Do not treat it as bad.

Say:

```txt
没关系，我等妳当面告诉我。
不用急。
```

## If She Seems Overwhelmed

Close the site and say:

```txt
不用马上回答。
我只是想认真让妳知道我的心意。
```

## If She Says Yes

Do not over-explain the app immediately.

Say:

```txt
那这个网站以后就是我们的小空间了。
慢慢用就好。
```

## If She Says No

The website should not have a “no” route, but real life might.

Respond maturely:

```txt
谢谢妳认真听我说。
没关系，我尊重妳。
我也不想让妳有压力。
```

---

# 9. Maintenance Plan

## Weekly

- Add memories.
- Add wishlist items.
- Hide irrelevant items.
- Fix small UI bugs.

## Monthly

- Review important dates.
- Add new photos.
- Create monthly summary if future feature exists.

## Future Data Export

Consider adding export later:

- Export memories to JSON.
- Export memories to PDF.
- Create anniversary recap.

---

# 10. Final Launch Readiness Score

Use this score before showing it.

| Area | Score 1-5 |
|---|---|
| Copy feels natural | |
| Mobile UI works | |
| Buttons work | |
| Database works | |
| Privacy is okay | |
| Not too cheesy | |
| Not too pressuring | |
| Details are accurate | |
| Backup prepared | |

Do not launch unless every area is at least 4/5.

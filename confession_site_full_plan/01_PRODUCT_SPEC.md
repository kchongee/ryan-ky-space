# Product Specification

## Product Name

Primary name:

> 从好像，到我们

App name after confession:

> 我们的小空间

## Product Type

A two-phase web app:

1. **Confession Journey**
   - Private romantic interactive website.
   - Read-only from her side until the confession response.
   - Designed as a guided emotional story.

2. **Couple Space**
   - Shared private couple app.
   - Both people can add memories, notes, wishlist items.
   - Delete action should usually become “hide / set inactive”.

## Target Users

### Primary User: You

You are the builder and initiator.

Needs:

- Express feelings sincerely.
- Show that you remember details.
- Avoid being too cheesy or childish.
- Give her a low-pressure way to respond.
- Build something meaningful that can continue after confession.

### Secondary User: Her

She is shy.

Needs:

- Feel safe.
- Feel respected.
- Not be forced into a public or awkward response.
- See that the site is made specifically for her.
- Have enough space to answer directly or in person.

## Product Goal

The product should create this feeling:

> “He really remembers the small things. This is not a random template. It is only for me.”

## Non-goals

Do not make it feel like:

- A public proposal.
- A joke website.
- A forced yes/no form.
- A technical dashboard.
- A relationship management system.
- A heavy emotional pressure tool.

## Core Emotional Arc

```txt
Curiosity
↓
Playful suspicion
↓
Recognition
↓
Warmth
↓
Soft nervousness
↓
Confirmation
↓
Sincere confession
↓
Shared beginning
```

## Main Product Phases

## Phase 1: Pre-confession Journey

### 1. Opening

Purpose:

- Create mystery.
- Let her know the website is special.
- Keep pressure low.

Key message:

> This is something I made for you, but you can slowly read it.

### 2. Signal Check

Purpose:

- Add playful “理工男” style.
- Hint that something is different between both of you.

Key message:

> The system detected that this is not ordinary friendship.

### 3. Memory Map

Purpose:

- Show real shared places.
- Convert ordinary dates/meetups into emotional landmarks.

Real details to include:

- Pet cafe Japanese lunch
  - She ate 麻婆豆腐饭
  - You ate ramen
- Bukit Jalil Pavilion
- Bukit Jalil restobar
- Fun fair
- KLCC
- PJ dessert shop
- Puchong dessert shop
- Sri Petaling 辣椒板面
- Watson supplement moment

### 4. Evidence Cards

Purpose:

- Convert your feelings into “暧昧证据”.
- Show that your confession is not sudden.

Evidence examples:

- First day chatting until late.
- You remember her likes.
- Fun fair hand-holding moment.
- You started anticipating the next meetup.
- Her tongue-out photo habit.
- You became different because of her.

### 5. Her Details

Purpose:

- Make her feel seen.
- Use details she told you.

Details to include:

- Likes blue.
- Likes pink.
- Likes KTV.
- Spends more on entertainment than food.
- Practices cheer seriously.
- Tongue-out photo habit.

### 6. Heart Progress

Purpose:

- Summarize all signals.
- Transition from playful to serious.

Output:

> 不是错觉。我喜欢妳。

### 7. Confession

Purpose:

- Be sincere and clear.
- Do not overdo the playfulness.

Buttons:

- `我愿意 ❤️`
- `我想当面回答你`

Do not use:

- `拒绝`
- `不要`
- `让我想想`
- Any aggressive or manipulative button.

### 8. Accepted Unlock

Purpose:

- Turn the confession website into a couple space.
- Change the main product state from confession journey to couple space active.
- Preserve the original confession journey as a replay/memory mode.

Message:

> 从今天开始，这个网站不只是我偷偷准备的告白，也是我们一起记录小事的地方。

Important behavior:

- Acceptance is an unlock condition, not just an ending page.
- After acceptance, reopening the same private love link should not restart the first-time confession flow by default.
- The private love link should show an unlocked landing page or guide toward `我们的小空间`.
- The original confession content should remain accessible through replay mode.

## State-Driven Product Behavior

Main principle:

> 告白成功后，不是重置，而是升级。

### Before Acceptance

State:

```txt
couples.status = pending
```

Behavior:

```txt
/love/[slug]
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
Confession
```

### If She Chooses “我想当面回答你”

State:

```txt
couples.status = pending
latest confession_response = answer_in_person
```

Behavior:

- Do not unlock the couple space.
- Do not make the page feel like rejection or failure.
- When reopening `/love/[slug]`, show a warm waiting page.
- Give her options to replay or continue to the final confession page.

Suggested message:

> 这个小网站还在这里。  
> 不用急，等妳准备好了，再当面告诉我就好。

### After Acceptance

State:

```txt
couples.status = active
latest confession_response = accepted
```

Behavior:

- The couple app is unlocked.
- `/love/[slug]` should show `UnlockedLanding`, not the first-time opening page.
- `UnlockedLanding` should offer:
  - `进入我们的小空间`
  - `重看那天的小网站`
- `/space` becomes the main app.
- `/love/[slug]/replay` preserves the original confession journey.

Suggested message:

> 欢迎回来。  
> 这里已经不是单纯的告白网站了，  
> 它已经变成我们的小空间。

### If Space Is Paused

State:

```txt
couples.status = paused
```

Behavior:

- `/love/[slug]` should show a soft paused page.
- Do not show couple app data.
- Do not restart the confession journey by default.

Suggested message:

> 这里暂时被收起来了。  
> 有些小空间，也需要一点安静的时间。

## Phase 2: Couple Space

## Core Modules

### 1. Today With You

Homepage after acceptance.

Content:

- Together for X days.
- Known each other for X days.
- Latest memory.
- Next thing to do together.
- Latest secret note.

### 2. 甜蜜证据

This is the continuation of Evidence Cards.

Before confession:

> 暧昧证据

After acceptance:

> 甜蜜证据

Each memory is a new evidence card.

Actions:

- Add memory.
- Edit memory.
- Hide memory.
- Attach image.
- Tag location.
- Add mood.
- Mark as favorite.

### 3. 想和妳一起做的事

Wishlist module.

Actions:

- Add wish.
- Edit wish.
- Mark as completed.
- Hide wish.
- Convert completed wish to memory.

Initial ideas:

- 一起唱 K
- 一起去看 cheer
- 一起吃甜点
- 一起去新的 pet cafe
- 一起去 KLCC 拍照
- 一起去 fun fair again
- 一起去旅行
- 一起逛 Watson 买奇奇怪怪的东西

### 4. 今天偷偷留给妳的话

Private notes module.

Actions:

- Add note.
- Hide note.
- Pin note.
- Convert note to memory.

Examples:

- 今天辛苦了。
- 练 cheer 要小心一点。
- 记得喝水。
- 下次带妳去吃甜的。
- 今天也有想妳一点点。

### 5. 小日子

Important dates.

Track:

- First chat date.
- Confession date.
- Relationship start date.
- First pet cafe date.
- Fun fair date.
- Birthday.
- Custom dates.

### 6. Moment Gallery

Gallery from memories.

Can be V1.5 or V2 if build time is tight.

Actions:

- Upload image to memory.
- View image grid.
- Filter by location/date.

## User Roles

### Owner

You.

Permissions:

- Create confession.
- Configure initial content.
- Invite partner.
- Add/edit/hide all couple content.
- Manage couple settings.

### Partner

Her.

Permissions after joining:

- View couple space.
- Add/edit/hide her own memories.
- Add notes.
- Add wishlist items.
- Mark wishlist items complete.
- View shared content.

For simplicity in first full release, both can edit/hide all shared items if you trust the space.

## Key Product States

### Couple Status

```ts
type CoupleStatus = "pending" | "active" | "paused";
```

Meaning:

- `pending`: confession prepared, not accepted yet.
- `active`: she accepted, couple app unlocked.
- `paused`: couple app temporarily disabled or intentionally hidden.

### Confession Response

```ts
type ConfessionResponse = "accepted" | "answer_in_person";
```

Meaning:

- `accepted`: unlocks couple space and sets couple status to `active`.
- `answer_in_person`: keeps couple status as `pending` and shows a warm returning page.

### Confession Journey Status

Use this for content publishing/admin state, not the main post-acceptance routing decision:

```ts
type ConfessionJourneyStatus = "draft" | "published" | "archived";
```

### Content Status

```ts
type ContentStatus = "active" | "inactive";
```

Use `inactive` instead of hard delete.

## Main Status Routing Rules

```txt
if couples.status = active:
  show UnlockedLanding at /love/[slug]

else if couples.status = paused:
  show PausedLanding at /love/[slug]

else if latest confession_response = answer_in_person:
  show AnswerInPersonReturningLanding at /love/[slug]

else:
  show first-time confession journey at /love/[slug]
```

## Privacy Principles

- Site should not be discoverable publicly.
- Use an unguessable private slug.
- Avoid exposing raw IDs in URLs.
- No public index.
- Do not display overly private details until she opens the private link.
- Consider password/passcode before viewing if needed.

## Success Criteria

The product succeeds if:

- She feels the website is made only for her.
- The journey feels warm, not pressured.
- She has a comfortable answer option.
- The post-acceptance app feels like a natural continuation.
- Reopening the same love link after acceptance feels like returning to “我们的小空间”, not starting over.
- The original confession journey can be replayed later as a shared memory.
- The site works smoothly on mobile.
- You can actually maintain and expand it.

# AI Agent Update Brief — Update Original Confession Website Plan

## Purpose

Please update the existing confession website + couple app plan to clarify the post-confession behavior.

The original plan already defines the confession journey and the couple recording app.  
This update should add a clear **state-driven product behavior**:

> After the confession is accepted, the website should not reset back to the confession flow by default.  
> It should permanently unlock into the couple recording app, while still preserving the original confession journey as a replay/memory mode.

---

# Core Product Correction

## Current Understanding

The website has two phases:

1. **Before confession**
   - It behaves as a confession journey.
   - User opens the private love link.
   - She sees:
     - Opening
     - Signal Check
     - Memory Map
     - Evidence Cards
     - Her Details
     - Heart Progress
     - Confession Page

2. **After confession accepted**
   - It becomes / unlocks into the couple recording app.
   - The same private love link should no longer simply restart the confession journey by default.
   - It should show an unlocked landing page or redirect toward the couple space.

## Required Correction

Please update the plan to make this explicit:

> The confession journey is not deleted after acceptance.  
> It becomes a preserved memory/replay.  
> The main product state becomes “couple space active”.

---

# Recommended Product Model

## Main Concept

Use this product concept:

> 告白不是结束页面，而是解锁条件。

Before acceptance:

```txt
暧昧证据收集中
```

After acceptance:

```txt
甜蜜证据记录中
```

Before acceptance, the site is:

```txt
从好像，到我们
```

After acceptance, the site becomes:

```txt
我们的小空间
```

---

# New State Rules to Add

Please add these state rules to the original plan.

## Status Model

Use these statuses:

```ts
type CoupleStatus = "pending" | "active" | "paused";

type ConfessionResponse = "accepted" | "answer_in_person";
```

Recommended database fields:

```ts
couples {
  id: string;
  private_slug: string;
  status: "pending" | "active" | "paused";
  confession_date: string | null;
  relationship_start_date: string | null;
}
```

```ts
confession_responses {
  id: string;
  couple_id: string;
  response: "accepted" | "answer_in_person";
  responded_at: string;
}
```

## Behavior by Status

### 1. `couples.status = "pending"`

Meaning:

- Confession has not been accepted yet.
- The private love link should show the full confession journey.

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

### 2. `confession_response = "answer_in_person"` and `couples.status = "pending"`

Meaning:

- She chose “我想当面回答你”.
- The app should not unlock the couple space yet.
- The site should remain gentle and non-pressuring.

Behavior when reopening the private link:

```txt
/love/[slug]
↓
Warm waiting page
↓
Options:
- 重看网站
- 继续看最后一页
```

Suggested copy:

```txt
这个小网站还在这里。

不用急，
等妳准备好了，
再当面告诉我就好。
```

### 3. `couples.status = "active"`

Meaning:

- She accepted.
- The couple app is unlocked.
- The private love link should not restart the confession journey by default.

Behavior when reopening the private link:

```txt
/love/[slug]
↓
Unlocked Landing Page
↓
Options:
- 进入我们的小空间
- 重看那天的小网站
```

Suggested copy:

```txt
欢迎回来。

这里已经不是单纯的告白网站了，
它已经变成我们的小空间。
```

Secondary copy:

```txt
以前这里是我偷偷准备的告白。
现在，它是我们一起记录小事的地方。
```

Buttons:

```txt
进入我们的小空间
重看那天的小网站
```

### 4. `couples.status = "paused"`

Meaning:

- Space is temporarily paused/disabled/under maintenance.

Behavior:

```txt
/love/[slug]
↓
Soft paused page
```

Suggested copy:

```txt
这里暂时被收起来了。

有些小空间，
也需要一点安静的时间。
```

---

# New Routes to Add

Please add these routes to the original architecture plan.

## Public Love Routes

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

## New Route: `/love/[slug]/replay`

Purpose:

- Allows both people to rewatch the original confession journey after acceptance.
- The original confession journey becomes a preserved memory.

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
- Instead of showing `我愿意` again, show memory-style buttons.

Suggested buttons:

```txt
回到我们的小空间
重看前面的部分
```

Optional label:

```txt
这是那一天的小网站。
```

## Couple App Route

```txt
/space
```

When couple is active, `/space` is the main app.

---

# Update Required in User Flow

Please update the user flow section to include first-time and returning behavior.

## First-time Flow

```txt
Open private link
↓
Confession Journey
↓
Confession Page
↓
She clicks “我愿意 ❤️”
↓
Save response
↓
Set couple status to active
↓
Accepted Unlock Page
↓
Enter 我们的小空间
```

## Returning Flow After Acceptance

```txt
Open same private link again
↓
System checks status = active
↓
Show Unlocked Landing Page
↓
Primary action: 进入我们的小空间
↓
Secondary action: 重看那天的小网站
```

## Returning Flow After “Answer In Person”

```txt
Open same private link again
↓
System checks latest response = answer_in_person
↓
Show gentle waiting page
↓
Option to replay / continue confession page
```

---

# Update Required in Technical Architecture

Please update the architecture section with this logic.

In `/love/[slug]/page.tsx`:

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

But preferred UX is **not immediate redirect**.

Preferred:

```txt
Show UnlockedLanding first,
then let user choose:
- Enter couple space
- Replay confession
```

Reason:

- More romantic.
- Preserves the transformation feeling.
- Makes the original love link still meaningful.

---

# Update Required in Database Plan

Please update the database plan to make this state transition explicit.

## When She Clicks `我愿意 ❤️`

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
  response,
  responded_at
) values (
  :couple_id,
  'accepted',
  now()
);
```

## When She Clicks `我想当面回答你`

Do:

```sql
insert into confession_responses (
  couple_id,
  response,
  responded_at
) values (
  :couple_id,
  'answer_in_person',
  now()
);
```

Do not set `couples.status = active`.

Keep:

```txt
couples.status = pending
```

---

# Update Required in Component Breakdown

Please add these new components.

## `UnlockedLanding`

Purpose:

- Shown when the same love link is opened after acceptance.
- Confirms that the site has transformed into the couple app.

Props:

```ts
type UnlockedLandingProps = {
  couple: {
    coupleName: string;
    relationshipStartDate?: string | null;
    confessionDate?: string | null;
  };
};
```

Copy:

```txt
欢迎回来。

这里已经不是单纯的告白网站了，
它已经变成我们的小空间。

以前这里是我偷偷准备的告白。
现在，它是我们一起记录小事的地方。
```

Buttons:

```txt
进入我们的小空间
重看那天的小网站
```

Primary button:

```txt
/space
```

Secondary button:

```txt
/love/[slug]/replay
```

---

## `AnswerInPersonReturningLanding`

Purpose:

- Shown when she previously clicked “我想当面回答你”.
- Keeps the tone gentle.
- Does not push her.

Copy:

```txt
这个小网站还在这里。

不用急，
等妳准备好了，
再当面告诉我就好。
```

Buttons:

```txt
重看网站
继续看最后一页
```

---

## `ConfessionReplayPage`

Purpose:

- Allows replay of original confession journey after acceptance.
- Should feel like revisiting a memory, not asking again.

Changes from original confession page:

- Add a small label:

```txt
这是那一天的小网站。
```

- At the final page, do not show first-time answer buttons.
- Show:

```txt
回到我们的小空间
```

Optional:

```txt
那一天，我就是在这里认真问妳的。
```

---

## `PausedLanding`

Purpose:

- Soft inactive state if the couple space is temporarily paused.

Copy:

```txt
这里暂时被收起来了。

有些小空间，
也需要一点安静的时间。
```

---

# Update Required in Copywriting Plan

Please add these copy blocks.

## Unlocked Landing Copy

Title:

```txt
欢迎回来。
```

Body:

```txt
这里已经不是单纯的告白网站了，
它已经变成我们的小空间。

以前这里是我偷偷准备的告白。
现在，它是我们一起记录小事的地方。
```

Buttons:

```txt
进入我们的小空间
重看那天的小网站
```

---

## Replay Mode Intro Copy

Title:

```txt
重看那天的小网站
```

Body:

```txt
这是那一天，
我把那些不太敢直接说出口的话，
慢慢放在这里的地方。
```

Button:

```txt
开始重看
```

---

## Replay Mode Final Page Copy

Title:

```txt
那一天，我就是在这里认真问妳的。
```

Body:

```txt
现在再看一次，
它已经不是一个等待答案的页面了。

它变成了我们开始的纪念。
```

Button:

```txt
回到我们的小空间
```

---

## Answer In Person Returning Copy

Title:

```txt
这个小网站还在这里。
```

Body:

```txt
不用急，
也不用马上回答。

等妳准备好了，
再当面告诉我就好。
```

Buttons:

```txt
重看网站
继续看最后一页
```

---

# Update Required in Testing Plan

Please add these test cases.

## Status-driven Routing Tests

### Pending

- Given couple status is `pending`
- Opening `/love/[slug]`
- Should show the confession opening page.

### Accepted / Active

- Given couple status is `active`
- Opening `/love/[slug]`
- Should show `UnlockedLanding`.
- Should show button to `/space`.
- Should show button to `/love/[slug]/replay`.

### Answer In Person

- Given latest confession response is `answer_in_person`
- And couple status is still `pending`
- Opening `/love/[slug]`
- Should show `AnswerInPersonReturningLanding`.

### Replay

- Given couple status is `active`
- Opening `/love/[slug]/replay`
- Should allow replaying original confession content.
- Final page should not show `我愿意 ❤️` again.
- Final page should show `回到我们的小空间`.

### Accepted Button

- Clicking `我愿意 ❤️`
- Should insert `confession_responses.response = accepted`.
- Should update `couples.status = active`.
- Should set `relationship_start_date`.
- Should route to accepted unlock page.

### Answer In Person Button

- Clicking `我想当面回答你`
- Should insert `confession_responses.response = answer_in_person`.
- Should not update couple status to active.
- Should route to answer-in-person page.

---

# Update Required in Product Principle

Please add this principle to the original plan.

## Product Principle

The confession journey is a one-time emotional unlock flow.

After acceptance:

- The confession journey should not behave like a fresh confession again.
- The original content should be preserved as memory.
- The default experience should become the couple app.
- The same private link should still feel meaningful when reopened.

Short version:

```txt
告白成功后，不是重置，而是升级。
```

---

# Final Expected Result

After updating the original plan, the plan should clearly answer:

1. What happens before she accepts?
2. What happens if she accepts?
3. What happens if she reopens the same link after accepting?
4. What happens if she chooses “我想当面回答你”?
5. How can both of us rewatch the original confession journey later?
6. Which database status controls the behavior?
7. Which routes and components support this?
8. How should this be tested?

The updated plan should preserve the original romantic tone:

- Mature sincere
- 理工男可爱
- Chinese-only
- Suitable for a shy girl
- Private and low-pressure

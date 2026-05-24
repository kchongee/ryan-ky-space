# Component and Page Breakdown

## Component Design Principle

Every component must be:

1. Emotionally meaningful.
2. Slightly flirty or playful.
3. Connected to the next component.
4. Mobile-friendly.
5. Not too long.
6. Not pressuring her.

---

# Confession Pages

## 1. `OpeningSection`

## Purpose

Start with curiosity.

## Props

```ts
type OpeningSectionProps = {
  onNext?: () => void;
};
```

## Content

- Title.
- Body paragraphs.
- Primary button.

## Behavior

- Fade in.
- Button click routes to next page or scrolls to next section.

## UI States

- Default.
- Button hover/tap.

## Implementation Notes

Can be a server component if no interaction except Link.

---

# 2. `SignalCheck`

## Purpose

Fake system scan for heart signals.

## Props

```ts
type SignalCheckProps = {
  scanLines: string[];
  resultLines: string[];
};
```

## State

```ts
const [currentIndex, setCurrentIndex] = useState(0);
const [isComplete, setIsComplete] = useState(false);
```

## Behavior

- Show scan line every 700–900ms.
- Once complete, show result cards.
- Enable next button after complete.

## UI

- Card title.
- Loading lines.
- Result grid.
- Button.

## Important

Do not make her wait too long.

Recommended total duration: 3–5 seconds.

---

# 3. `MemoryMap`

## Purpose

Show shared places as emotional timeline.

## Props

```ts
type MemoryStop = {
  id: string;
  title: string;
  body: string;
  icon?: string;
};

type MemoryMapProps = {
  stops: MemoryStop[];
};
```

## Initial Stops

```ts
export const memoryStops = [
  {
    id: "pet-cafe",
    title: "Pet Cafe 的日式午餐",
    body: "第一次去 pet cafe，妳吃麻婆豆腐饭，我吃拉面。那时候我还没有说出口，但已经觉得，和妳一起吃饭的感觉有点不一样。"
  },
  {
    id: "bukit-jalil-pavilion",
    title: "Bukit Jalil Pavilion",
    body: "只是逛街而已，但有些人一起走，就会让普通的地方变得特别一点。"
  },
  {
    id: "restobar",
    title: "Bukit Jalil Restobar",
    body: "有些地方本来只是路过，后来因为一起去过，就变成了记忆点。"
  },
  {
    id: "fun-fair",
    title: "Fun Fair 那一天",
    body: "这一天我记得很清楚。妳挽着我的手的时候，我其实有一点紧张。但我还是牵起了妳的手。因为那一刻，我真的很想更靠近妳一点。"
  },
  {
    id: "klcc",
    title: "双峰塔那一晚",
    body: "双峰塔很亮，但我后来记得比较清楚的，其实是和妳一起在那里的感觉。"
  },
  {
    id: "pj-dessert",
    title: "PJ 的甜点",
    body: "甜点本来就甜，但和妳一起吃的时候，好像又多了一点。"
  },
  {
    id: "puchong-dessert",
    title: "Puchong 的甜点",
    body: "有些甜不是来自 dessert，是来自旁边坐着的人。"
  },
  {
    id: "sri-petaling-panmee",
    title: "Sri Petaling 辣椒板面",
    body: "辣椒板面很辣，但那天的记忆，是暖的。"
  },
  {
    id: "watson",
    title: "Watson 的小插曲",
    body: "一起进 Watson 买补品这件事，明明很生活化，却让我觉得有一点点像“我们”。"
  }
];
```

## Behavior

- Reveal each stop on scroll.
- Optional expand/collapse for body.

---

# 4. `EvidenceCardsSection`

## Purpose

Show “暧昧证据”.

## Props

```ts
type EvidenceCard = {
  id: string;
  number: string;
  frontTitle: string;
  backBody: string;
};

type EvidenceCardsSectionProps = {
  cards: EvidenceCard[];
};
```

## Behavior

- User taps card to reveal.
- On desktop, hover can reveal but tap should still work.
- Track viewed cards.
- Enable next button after at least 3 cards viewed, or always enable but encourage viewing.

## Initial Cards

Use the 6 evidence cards from `02_USER_FLOW_AND_COPY.md`.

## Component Split

```txt
EvidenceCardsSection
  EvidenceCard
  CardProgressIndicator
```

---

# 5. `HerDetails`

## Purpose

Show remembered details.

## Props

```ts
type HerDetail = {
  id: string;
  label: string;
  body: string;
  color: "pink" | "blue";
};
```

## Behavior

- Default first tag selected.
- Click tag updates detail card.
- Small animation between details.

## Initial Details

- 喜欢蓝色
- 喜欢粉色
- 喜欢唱 K
- 喜欢娱乐多过食物
- 一直练 cheer
- 拍照会吐舌头
- 麻婆豆腐饭

---

# 6. `HeartProgress`

## Purpose

Final scan before confession.

## Props

```ts
type HeartProgressStep = {
  percentage: number;
  text: string;
};

type HeartProgressProps = {
  steps: HeartProgressStep[];
};
```

## Behavior

- Progress increments by step.
- Show current step text.
- At 100%, show result.
- Then show next button.

## Timing

- 500–800ms per step.
- Total 4–6 seconds.

## Final Result

```txt
不是错觉。
我喜欢妳。
```

---

# 7. `ConfessionSection`

## Purpose

Sincere confession.

## Props

```ts
type ConfessionSectionProps = {
  onAccept: () => Promise<void>;
  onAnswerInPerson: () => Promise<void>;
};
```

## Behavior

- On accept, save response and route to accepted page.
- On answer in person, save response and route to answer-in-person page.
- Show loading state on buttons.

## Error State

If save fails:

```txt
刚刚没有保存成功，但这句话还是算数。
可以再按一次。
```

---

# 8. `AcceptedUnlock`

## Purpose

Unlock couple space.

## Props

```ts
type AcceptedUnlockProps = {
  relationshipStartDate?: string;
};
```

## Behavior

- Show soft celebration.
- Show day 1.
- Link to `/space`.
- After this response is saved, future visits to `/love/[slug]` should show `UnlockedLanding`, not the original opening page.

---

# 9. `UnlockedLanding`

## Purpose

Shown when the same private love link is opened after acceptance.

It confirms that the site has transformed from confession journey into couple app.

## Trigger

```txt
couples.status = active
```

## Props

```ts
type UnlockedLandingProps = {
  couple: {
    coupleName: string;
    relationshipStartDate?: string | null;
    confessionDate?: string | null;
  };
  slug: string;
};
```

## Copy

```txt
欢迎回来。

这里已经不是单纯的告白网站了，
它已经变成我们的小空间。

以前这里是我偷偷准备的告白。
现在，它是我们一起记录小事的地方。
```

## Buttons

Primary:

```txt
进入我们的小空间
```

Route:

```txt
/space
```

Secondary:

```txt
重看那天的小网站
```

Route:

```txt
/love/[slug]/replay
```

## Behavior

- Do not auto-restart the confession journey.
- Do not immediately redirect by default.
- Let the returning love link feel meaningful.

---

# 10. `AnswerInPersonReturningLanding`

## Purpose

Shown when she previously clicked `我想当面回答你`.

Keeps the tone gentle and avoids pressure.

## Trigger

```txt
couples.status = pending
latest confession_response = answer_in_person
```

## Copy

```txt
这个小网站还在这里。

不用急，
也不用马上回答。

等妳准备好了，
再当面告诉我就好。
```

## Buttons

- `重看网站`
- `继续看最后一页`

## Behavior

- `重看网站` returns to the start of the confession journey or replay-style page.
- `继续看最后一页` routes to `/love/[slug]/confession`.
- Do not unlock `/space`.

---

# 11. `ConfessionReplayPage`

## Purpose

Allows both people to rewatch the original confession journey after acceptance.

Replay mode should feel like revisiting a memory, not asking again.

## Route

```txt
/love/[slug]/replay
```

## Behavior

- Reuse the original confession content.
- Add a small label:

```txt
这是那一天的小网站。
```

- The final page should not show:
  - `我愿意 ❤️`
  - `我想当面回答你`
- Instead show:

```txt
回到我们的小空间
```

Optional:

```txt
那一天，我就是在这里认真问妳的。
```

## Suggested Structure

```txt
ConfessionReplayPage
  ReplayIntro
  OpeningSection
  SignalCheck
  MemoryMap
  EvidenceCardsSection
  HerDetails
  HeartProgress
  ReplayFinalPage
```

Implementation can either be one long scroll page or route-based replay steps.

---

# 12. `PausedLanding`

## Purpose

Soft inactive state if the couple space is temporarily paused.

## Trigger

```txt
couples.status = paused
```

## Copy

```txt
这里暂时被收起来了。

有些小空间，
也需要一点安静的时间。
```

## Behavior

- Do not show couple app content.
- Do not restart the confession flow.
- Keep the page quiet and respectful.

---

# Couple App Pages

# `/space` — Today With You

## Sections

1. Header
2. Day counter
3. Latest memory
4. Next wishlist item
5. Latest note
6. Quick actions

## Components

```txt
SpaceHomePage
  SpaceHeader
  DayCounterCard
  LatestMemoryPreview
  NextWishPreview
  LatestNotePreview
  QuickActionGrid
```

## Quick Actions

- 新增一段小回忆
- 留一句话
- 加一件想一起做的事

---

# `/space/memories`

## Purpose

Shared memory timeline.

## Components

```txt
MemoriesPage
  MemoryFilterBar
  MemoryTimeline
  MemoryCard
  EmptyState
  FloatingAddButton
```

## Memory Card Fields

- Title
- Date
- Location
- Content
- Image preview
- Created by
- Actions:
  - 修改一下
  - 先藏起来
  - 收藏

## Form Fields

```ts
title: string;
content?: string;
memoryDate: string;
location?: string;
mood?: string;
images?: File[];
```

## Empty State

还没有新的甜蜜证据。  
等我们下一次见面，再一起补上。

---

# `/space/wishlist`

## Purpose

Things to do together.

## Components

```txt
WishlistPage
  WishlistTabs
  WishlistItemCard
  WishlistFormDialog
  CompleteWishDialog
```

## Tabs

- 想做
- 完成了
- 藏起来

## Item Actions

- 完成这件小事
- 修改一下
- 先藏起来
- 变成甜蜜证据

## Convert to Memory Flow

When marking completed:

1. Ask optional memory content.
2. Create memory with source_type = wishlist.
3. Update wishlist item completed_memory_id.
4. Show success toast:

```txt
这件小事已经变成甜蜜证据了。
```

---

# `/space/notes`

## Purpose

Small notes.

## Components

```txt
NotesPage
  NoteComposer
  NoteGrid
  NoteCard
```

## Note Actions

- Pin
- Hide
- Convert to memory

## Empty State

这里还没有小纸条。  
可以偷偷留一句给对方。

---

# `/space/dates`

## Purpose

Important days.

## Components

```txt
DatesPage
  ImportantDateCard
  AddDateDialog
  UpcomingDatesList
```

## Fields

- Title
- Date
- Repeat yearly
- Type

## Examples

- 第一次聊到很夜
- 告白日
- 在一起第一天
- 第一次 pet cafe
- Fun Fair 那一天

---

# `/space/gallery`

## Purpose

Photo view.

## Can be V2 if time is tight.

## Components

```txt
GalleryPage
  GalleryGrid
  GalleryImageCard
  ImageLightbox
```

---

# Shared UI Components

## `SoftBackground`

Applies the pink/blue/warm gradient.

## `PageContainer`

Mobile-centered wrapper.

```tsx
export function PageContainer({ children }: { children: React.ReactNode }) {
  return (
    <main className="min-h-screen px-5 py-8">
      <div className="mx-auto w-full max-w-[430px]">
        {children}
      </div>
    </main>
  );
}
```

## `RomanticButton`

Variants:

- primary
- secondary
- ghost

## `SoftCard`

Reusable card wrapper.

## `EmptyState`

Props:

```ts
type EmptyStateProps = {
  title: string;
  description?: string;
  actionLabel?: string;
  onAction?: () => void;
};
```

## `ConfirmHideDialog`

Use instead of delete confirmation.

Copy:

Title:

先把它藏起来吗？

Body:

它不会真的消失，  
只是先不出现在我们的小空间里。

Buttons:

- 先藏起来
- 取消

---

# Data Constants

Create:

```txt
src/features/confession/confession-content.ts
```

Export:

```ts
export const openingCopy = {};
export const signalCheckCopy = {};
export const memoryStops = [];
export const evidenceCards = [];
export const herDetails = [];
export const progressSteps = [];
export const confessionCopy = {};
export const unlockedLandingCopy = {};
export const answerInPersonReturningCopy = {};
export const replayIntroCopy = {};
export const replayFinalCopy = {};
export const pausedLandingCopy = {};
```

This makes the UI easy to edit without touching component logic.

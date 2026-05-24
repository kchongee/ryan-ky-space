# Design System and UI Direction

## Design Keywords

- 私人日记
- 小地图
- 心动检测系统
- 柔和
- 温柔
- 低调
- 一点点俏皮
- 蓝粉点缀
- Mobile-first

## Visual Mood

The UI should feel like:

> A private diary mixed with a cute system dashboard, but softened for romance.

Not:

> Enterprise admin dashboard.

Not:

> Overly pink Valentine's template.

Not:

> Proposal website with huge hearts everywhere.

## Color Direction

Because she likes blue and pink, use them as the emotional identity.

### Recommended Palette

```css
:root {
  --background: #fffaf7;
  --foreground: #3b3330;

  --card: #ffffffcc;
  --card-foreground: #3b3330;

  --primary: #ef7da6;
  --primary-foreground: #ffffff;

  --secondary: #91c9f7;
  --secondary-foreground: #263544;

  --muted: #f6ebe6;
  --muted-foreground: #7a6d68;

  --accent: #ffe4ef;
  --accent-foreground: #4b343d;

  --border: #f1d9d0;
  --ring: #ef7da6;
}
```

### Color Usage

Pink:

- Primary button.
- Heart accents.
- Active states.
- Important emotional highlights.

Blue:

- System scan.
- Soft secondary cards.
- “Her detail” tags.
- Timeline map pins.

Warm white:

- Main background.
- Diary feeling.

Dark gray/brown:

- Text.
- More gentle than pure black.

## Typography

Recommended:

- Use a clean sans-serif Chinese-compatible font stack.
- Do not use overly cute fonts everywhere.

CSS:

```css
font-family:
  ui-sans-serif,
  system-ui,
  -apple-system,
  BlinkMacSystemFont,
  "Segoe UI",
  "Noto Sans SC",
  "PingFang SC",
  "Microsoft YaHei",
  sans-serif;
```

## Text Rules

- Keep line length short.
- Use line breaks intentionally.
- Use cards for emotional sections.
- Avoid huge paragraphs on mobile.

Example paragraph style:

```txt
其实我不是突然想说这些。

从第一天聊到很夜开始，
我就已经有一点点心动了。
```

## Layout Principles

### Mobile-first

The confession experience should be optimized for phone.

Primary width:

```css
max-width: 430px;
```

Use full page sections:

```txt
min-h-screen
flex
items-center
justify-center
px-5
py-8
```

### Card Style

Use:

- Rounded corners: `rounded-3xl`
- Soft shadow: `shadow-sm` or `shadow-lg` but subtle.
- Border: light warm color.
- Background: white with slight transparency.

Example Tailwind:

```tsx
<div className="rounded-3xl border border-[#f1d9d0] bg-white/80 p-6 shadow-sm backdrop-blur">
```

## Motion Direction

Use Framer Motion.

### Good animations

- Fade in.
- Slide up.
- Gentle scale.
- Progress bar fill.
- Flip card.
- Small sparkle floating.
- Timeline item reveal.

### Avoid

- Aggressive bouncing.
- Too many hearts exploding.
- Confetti on every page.
- Fast motion that feels childish.

## Motion Presets

### Page Enter

```ts
const pageMotion = {
  initial: { opacity: 0, y: 16 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -16 },
  transition: { duration: 0.45, ease: "easeOut" },
};
```

### Card Reveal

```ts
const cardMotion = {
  initial: { opacity: 0, y: 12, scale: 0.98 },
  whileInView: { opacity: 1, y: 0, scale: 1 },
  transition: { duration: 0.35 },
  viewport: { once: true, amount: 0.3 },
};
```

### Progress Bar

```tsx
<motion.div
  initial={{ width: "0%" }}
  animate={{ width: `${progress}%` }}
  transition={{ duration: 0.6 }}
/>
```

## Component Visual Style

## Opening

Visual:

- Small floating dots.
- One centered card.
- Soft background gradient.

Background idea:

```css
background:
  radial-gradient(circle at top left, rgba(239, 125, 166, 0.18), transparent 30%),
  radial-gradient(circle at bottom right, rgba(145, 201, 247, 0.2), transparent 35%),
  #fffaf7;
```

## Signal Check

Visual:

- Small “system” card.
- Fake terminal/status style but cute.
- Blue accent.

Example status label:

```txt
SYSTEM STATUS: HEART SIGNAL DETECTED
```

But since language is Chinese-only, use:

```txt
系统状态：检测到心动讯号
```

## Memory Map

Visual:

- Vertical timeline.
- Map pin icon.
- Cards connected by dotted line.
- Each place is one stop.

## Evidence Cards

Visual:

- Flip cards or tap-to-reveal.
- Front: short title.
- Back: emotional text.
- Use card count `01/06`.

## Her Details

Visual:

- Tag chips.
- Pink/blue alternating.
- On click, bottom detail card changes.

## Heart Progress

Visual:

- Progress bar.
- Lines appear one by one.
- At 100%, show final result with a pause.

## Confession

Visual:

- Minimal.
- No playful system chrome.
- Clear emotional focus.
- Button spacing large enough for mobile.

## Accepted

Visual:

- Soft celebration.
- A few small sparkles.
- Maybe one simple confetti effect, not too much.
- Transition language should imply unlock, not completion.

## Returning Unlocked Landing

Visual:

- Same soft world as the confession site, but calmer and more settled.
- Use a “welcome back” feeling instead of the mystery/opening feeling.
- Primary button should clearly lead to `我们的小空间`.
- Secondary button should allow `重看那天的小网站`.
- Do not immediately redirect visually; the page should let the user feel that the private link has transformed.

Recommended icons:

- Heart
- Sparkles
- CalendarHeart
- ArrowRight

## Answer In Person Returning

Visual:

- Quiet, respectful, low-pressure.
- Use more blue/secondary accents than pink.
- No countdown, no warning, no urgency.
- Buttons should feel like choices for reading, not pressure to answer.

Recommended icons:

- MessageCircleHeart
- Clock
- Heart

## Replay Mode

Visual:

- Add a small memory label:

```txt
这是那一天的小网站。
```

- The flow can reuse original confession pages.
- The final page must look like a preserved memory, not a live decision.
- Replace answer buttons with `回到我们的小空间`.
- Optional subtle “archive/replay” styling: softer border, small date label, calmer motion.

## Paused Landing

Visual:

- Very quiet page.
- No playful system scan.
- No dramatic sadness.
- Use muted colors and gentle text.

## Couple App UI

Should feel like the same world, but more practical.

### Navigation

Mobile bottom tabs:

- 今日
- 证据
- 想做
- 小纸条
- 小日子

Desktop can use sidebar.

### Cards

Memory cards can look like evidence cards.

Wishlist items can look like sticky notes.

Notes can look like small paper slips.

## Icons

Use lucide-react.

Recommended icons:

- Heart
- MapPin
- Sparkles
- CalendarHeart
- MessageCircleHeart
- Gift
- Music
- Star
- Camera
- CheckCircle
- EyeOff
- Pencil
- Plus

## Image Style

For future photo uploads:

- Rounded corners.
- Soft frame.
- Optional date overlay.
- Avoid showing images huge by default.

## Accessibility

- Buttons must be readable.
- Minimum font size: 15–16px.
- Tap target height: at least 44px.
- Contrast should be sufficient.
- Motion should not be too intense.
- Add `aria-label` for icon-only buttons.
- Provide keyboard focus ring.

## Responsive Layout

### Mobile

- Single column.
- Full-screen section-by-section.
- Bottom nav for couple app.

### Tablet/Desktop

- Centered phone-like frame for confession journey.
- Couple app can expand to 2-column dashboard.

## UI Copy Consistency

Use this vocabulary:

| Technical Concept | User-facing Copy |
|---|---|
| Memory | 小回忆 / 甜蜜证据 |
| Wishlist | 想和妳一起做的事 |
| Note | 小纸条 / 偷偷留给妳的话 |
| Delete | 先藏起来 |
| Create | 新增 |
| Edit | 修改一下 |
| Complete | 完成这件小事 |
| Dashboard | 今日小空间 |
| Archive | 藏起来 |
| Status | 状态 |

## Design Anti-patterns

Avoid:

- Too many gradients.
- Too many emoji.
- Red Valentine overload.
- Meme-style typography.
- Overly dramatic full-screen love quotes.
- Long walls of text without sectioning.
- Buttons that manipulate her choice.

# Engineering Team Plan

## Mission

Build `从好像，到我们` from an empty workspace to a private, polished, production-ready website:

1. A mobile-first confession journey.
2. An accepted-state unlock.
3. A shared couple space with memories, wishlist, notes, dates, auth, upload, privacy, QA, and deployment.

The team should protect two things equally:

- The emotional experience: gentle, sincere, low-pressure, Chinese-only.
- The engineering quality: stable, private, mobile-ready, maintainable.

---

# Core Team

## 1. Engineering Lead / Architect

## Owner

Codex

## Responsibilities

- Turn the plan into technical milestones.
- Keep scope realistic.
- Choose final implementation patterns.
- Review PR-level changes.
- Maintain architecture consistency.
- Decide when a stage is ready to move forward.
- Protect the product principle: romantic, not pressuring.

## Owns

- Repo structure.
- Next.js App Router architecture.
- Shared coding conventions.
- Final integration.
- Release readiness.

## Key Deliverables

- Working app foundation.
- Stage-by-stage implementation plan.
- Final build and deployment checklist.

---

## 2. Product and Copy Lead

## Owner

You

## Responsibilities

- Confirm personal details and dates.
- Review all Chinese copy.
- Make sure each line sounds like you.
- Confirm whether to use `妳` or `你`.
- Confirm whether the confession will be viewed alone or beside you.
- Approve the final private slug and launch moment.

## Owns

- Final wording.
- Real memory accuracy.
- Confession tone.
- Emotional safety.

## Key Deliverables

- Final approved copy.
- Confirmed memory details.
- Launch-day backup text.

## Decisions Needed From You

- Final first-chat date.
- Confession date.
- Whether to use passcode protection in V1.
- Whether to include photos before launch.
- Whether couple app editing requires login immediately or after preview.

---

## 3. UX and Visual Designer

## Responsibilities

- Convert the design plan into screen-level UI.
- Keep the experience mobile-first.
- Make the blue/pink identity feel soft, not childish.
- Design all empty states, loading states, and soft error states.
- Ensure the confession journey feels like a private diary plus a gentle system scan.

## Owns

- Visual hierarchy.
- Mobile layout.
- Motion direction.
- Component states.
- Couple app navigation.

## Key Deliverables

- Confession page designs.
- Couple app shell design.
- Button, card, tag, timeline, form, and bottom nav styles.

## Quality Bar

- No Valentine-template overload.
- No enterprise dashboard feeling.
- No huge walls of text.
- No manipulative answer UI.

---

## 4. Frontend Engineer

## Responsibilities

- Build all public confession routes.
- Build shared UI components.
- Implement Framer Motion interactions.
- Build the couple app shell and feature pages.
- Make every screen responsive.

## Owns

- `src/app`
- `src/components/confession`
- `src/components/space`
- `src/components/ui`
- `src/features/confession/confession-content.ts`

## Key Deliverables

- Static confession journey.
- Animated interactions.
- Couple app screens.
- Forms and client-side states.

## Main Build Order

1. Shared design system.
2. Confession journey.
3. Animation polish.
4. Couple app shell.
5. Memories, wishlist, notes, dates, gallery UI.

---

## 5. Backend / Supabase Engineer

## Responsibilities

- Create Supabase schema.
- Add RLS policies.
- Create query and mutation helpers.
- Implement confession response persistence.
- Implement couple app data operations.
- Ensure no service role key reaches the browser.

## Owns

- Supabase SQL migrations.
- `src/lib/supabase`
- `src/features/*/*-actions.ts`
- `src/features/*/*-queries.ts`
- Storage bucket policies.

## Key Deliverables

- Tables and policies.
- Confession response save flow.
- Memories CRUD with hide instead of delete.
- Wishlist complete and convert-to-memory flow.
- Notes pin/hide/convert flow.
- Important dates queries.
- Image upload support.

## Main Tables

- `profiles`
- `couples`
- `couple_members`
- `confession_journeys`
- `confession_responses`
- `memories`
- `memory_images`
- `wishlist_items`
- `love_notes`
- `important_dates`
- `activity_events`

---

## 6. Auth and Privacy Engineer

## Responsibilities

- Keep the confession route private by design.
- Add noindex metadata.
- Protect couple app routes.
- Build invite and magic-link login flow.
- Review environment variable safety.

## Owns

- Private slug strategy.
- `/auth/login`
- `/auth/callback`
- `/space/join`
- Middleware protection.
- Auth copy and error states.

## Key Deliverables

- Public confession without login friction.
- Accepted preview.
- Login required for editing.
- Partner invite flow.
- Non-member access blocked.

## Privacy Rules

- Do not use her full name in URL.
- Do not expose raw database IDs.
- Do not index the site.
- Do not store private secrets client-side.
- Avoid public repositories if real copy/photos are included.

---

## 7. QA and Mobile Test Engineer

## Responsibilities

- Test the full journey end to end.
- Test on mobile-first viewports.
- Verify copy, route behavior, forms, auth, upload, and deployment.
- Find anything that could break the confession moment.

## Owns

- Functional checklist.
- Mobile QA.
- Copy QA.
- Regression testing.
- Launch readiness score.

## Key Deliverables

- Route test report.
- Mobile screenshot pass.
- Production smoke test.
- Backup plan confirmation.

## Required Test Passes

- Confession journey twice without issues.
- Accepted button works.
- Answer-in-person button works.
- Couple app protected routes work.
- Database writes work.
- Image upload works if enabled.
- No console errors.
- No placeholder text.

---

## 8. DevOps / Release Engineer

## Responsibilities

- Initialize Git.
- Prepare environment files.
- Connect GitHub and Vercel.
- Manage staging and production deployments.
- Verify production env vars.
- Keep a rollback path.

## Owns

- Git repository setup.
- Vercel project setup.
- Deployment settings.
- Env var checklist.
- Release notes.

## Key Deliverables

- Local development server.
- Staging preview.
- Production deployment.
- Final production URL.
- Backup screenshots.

## Release Path

```txt
Local
↓
GitHub
↓
Vercel Preview
↓
Production
↓
Phone smoke test
↓
Private launch
```

---

# Extended Team

## Content Producer

Prepares photos, verifies memory details, trims copy, and creates backup screenshots/text.

## Security Reviewer

Reviews Supabase RLS, env vars, storage rules, auth middleware, and private route behavior before launch.

## Maintenance Owner

After launch, keeps the couple app alive: memories, wishlist, dates, notes, small bug fixes, and future enhancements.

---

# Delivery Pods

## Pod A: Confession Experience

## Members

- Engineering Lead
- Product and Copy Lead
- UX and Visual Designer
- Frontend Engineer
- QA Engineer

## Scope

- Opening
- Signal Check
- Memory Map
- Evidence Cards
- Her Details
- Heart Progress
- Confession
- Accepted
- Answer In Person
- Unlocked Landing
- Answer In Person Returning
- Replay mode
- Paused Landing

## Done When

- Full journey is clickable.
- Copy is approved.
- Mobile layout is polished.
- Buttons route correctly.
- Returning state pages route correctly.
- Replay final page does not ask for a first-time answer again.
- Emotional safety review passes.

---

## Pod B: Couple App Product

## Members

- Engineering Lead
- UX and Visual Designer
- Frontend Engineer
- Backend Engineer
- Auth and Privacy Engineer
- QA Engineer

## Scope

- Today With You dashboard.
- Memories.
- Wishlist.
- Notes.
- Important dates.
- Gallery.
- Shared navigation.

## Done When

- Core modules are usable.
- Data persists.
- Hide behavior replaces delete.
- Forms are soft and fast.
- Mobile bottom nav works.

---

## Pod C: Launch and Safety

## Members

- Engineering Lead
- Auth and Privacy Engineer
- QA Engineer
- DevOps / Release Engineer
- Product and Copy Lead

## Scope

- Supabase production settings.
- Vercel deployment.
- Noindex and private slug.
- Mobile production smoke test.
- Backup screenshots and offline confession text.

## Done When

- Production link works on phone.
- Private access is verified.
- Launch checklist scores at least 4/5 in every area.
- Backup plan is ready.

---

# Build Milestones

## Milestone 0: Decisions and Setup

## Owners

- Engineering Lead
- Product and Copy Lead
- DevOps / Release Engineer

## Output

- Next.js app scaffolded.
- Git initialized.
- Project name and copy conventions confirmed.
- Private slug chosen.
- Supabase and Vercel projects prepared.

## Gate

- App runs locally.
- Noindex baseline exists.

---

## Milestone 1: Static Confession Journey

## Owners

- Frontend Engineer
- UX and Visual Designer
- Product and Copy Lead

## Output

- Hardcoded journey routes.
- Replay route shell.
- Returning state page shells.
- All copy in `confession-content.ts`.
- Basic mobile design system.

## Gate

- Journey can be clicked from opening to confession result.
- `/love/[slug]/replay` exists visually.
- Unlocked/waiting/paused landing copy exists.

---

## Milestone 2: Motion and Emotional Polish

## Owners

- Frontend Engineer
- UX and Visual Designer
- QA Engineer

## Output

- Signal scan animation.
- Timeline reveals.
- Tap-to-reveal evidence cards.
- Detail tags.
- Heart progress animation.
- Accepted celebration.

## Gate

- Motion feels soft and never blocks understanding.

---

## Milestone 3: Data Layer

## Owners

- Backend / Supabase Engineer
- Auth and Privacy Engineer
- Engineering Lead

## Output

- SQL schema.
- RLS policies.
- Supabase clients.
- Query/action helpers.
- Status-driven `/love/[slug]` routing helpers.
- Latest confession response query.

## Gate

- Confession response can be saved.
- Couple data can be read and written locally.
- `accepted` sets `couples.status = active`.
- `answer_in_person` keeps `couples.status = pending`.
- Reopening `/love/[slug]` renders the correct state page.

---

## Milestone 4: Couple App Core

## Owners

- Frontend Engineer
- Backend / Supabase Engineer
- QA Engineer

## Output

- Dashboard.
- Memories.
- Wishlist.
- Notes.
- Important dates.

## Gate

- A real couple can add, edit, hide, complete, and convert content.

---

## Milestone 5: Auth, Invite, Upload

## Owners

- Auth and Privacy Engineer
- Backend / Supabase Engineer
- Frontend Engineer

## Output

- Magic-link login.
- Invite join flow.
- Protected `/space`.
- Memory image upload and gallery.

## Gate

- Owner and partner access works.
- Non-members cannot access couple data.

---

## Milestone 6: Production Launch

## Owners

- DevOps / Release Engineer
- QA Engineer
- Engineering Lead
- Product and Copy Lead

## Output

- Vercel preview.
- Production deployment.
- Phone smoke test.
- Backup screenshots.
- Offline confession text.

## Gate

- Production launch checklist passes.

---

# Recommended Working Rhythm

## Daily Build Loop

1. Pick one stage from `07_BUILD_ROADMAP.md`.
2. Build the smallest complete slice.
3. Run local checks.
4. Test on mobile width.
5. Review copy and emotional tone.
6. Commit.

## Review Gates

Each stage needs three approvals:

- Product: does it feel right?
- Engineering: does it work?
- Privacy: is it safe enough to show?

## Definition of Done

A feature is done only when:

- It works on mobile.
- It has soft empty/error states.
- It uses Chinese-only user-facing copy.
- It avoids hard delete unless explicitly required.
- It has no obvious console/runtime errors.
- It matches the emotional tone of the plan.

---

# Immediate First Sprint

## Sprint Goal

Create the actual app foundation and a full static confession journey.

## Sprint Scope

1. Scaffold Next.js + TypeScript + Tailwind.
2. Add core dependencies.
3. Add global colors and typography.
4. Create shared UI wrappers.
5. Create `confession-content.ts`.
6. Build all `/love/[slug]` confession routes.
7. Add basic mobile polish.
8. Run local build.

## Not In Sprint

- Supabase persistence.
- Auth.
- Image upload.
- Full couple app editing.

## Why

The confession journey is the heart of the product. Once it feels right, the app can grow safely around it.

---

# Team Command Center

Use these files as the source of truth:

- `00_README.md`: product overview.
- `01_PRODUCT_SPEC.md`: product requirements.
- `02_USER_FLOW_AND_COPY.md`: copy and flow.
- `03_DESIGN_SYSTEM_AND_UI.md`: visual system.
- `04_TECH_ARCHITECTURE.md`: implementation structure.
- `05_DATABASE_AND_AUTH.md`: Supabase and auth.
- `06_COMPONENT_AND_PAGE_BREAKDOWN.md`: component ownership.
- `07_BUILD_ROADMAP.md`: stage-by-stage roadmap.
- `08_TESTING_DEPLOYMENT_AND_SAFETY.md`: QA and launch.
- `09_BACKLOG_AND_FUTURE_IDEAS.md`: future scope.
- `10_ENGINEERING_TEAM.md`: team ownership and delivery model.

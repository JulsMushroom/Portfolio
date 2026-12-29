# TribelaScreen

Status: draft

<!-- facts:begin (generated from code; never edit by hand) -->
- **View:** TribelaScreen (`src/flows/work/TribelaScreen.tsx`)
- **Kind:** page
- **Route:** `/work/tribela`
- **Flow:** Work
- **Role:** visitor
- **Opened from:** nothing links here yet (reachable by its address and the DevBar)
- **Exits:** none
- **States:** no stories yet
- **Data:** `content?: CaseStudy`
- **Custom components:** none
<!-- facts:end -->

## Purpose
The Tribela case study. A hiring manager or design leader reads how the safety-first teen app was designed, what was traded off and what shipped, then opens the App Store or the agency's write-up.

## Behaviour for developers
- "Back to work" goes to `/#work`. The two final buttons open external sites in a new tab.
- The page opens at the top and sets its own tab title.
- An image that fails to load is replaced by a box of the same proportions showing its file name.
- Light only: it looks the same whatever the app theme is.

## Why this shape
- One column for text, cards, figures and tables, so they share a left edge. The hero shares that edge, in two columns on desktop: all the text on the left, the whole artwork on the right, running a little past the column. Only the flow-status figure runs edge to edge.
- Every screen sits on the same very light blue panel over a white page, so it does not get lost. The solution section is white for the same reason.
- Decisions sit straight on the page with a separator between them, not in cards.
- One type scale: 48 title, 30 section, 24 decision, 18 card title, 16 body and labels, 14 captions and hero project details. One spacing rhythm: 16 within a group, 32 between blocks, 64 between decisions and above and below each section.
- The Face ID and old-palette figures are kept small so they don't dominate the page.
- The client's colours apply to this page only, an exception to R2 agreed on 2026-12-29.
- Every decision is open on the page, with no accordion or tabs, so it can be skimmed.
- A "Back to work" link instead of the site header, so the page keeps one look.
- The hero lead and the turning-point band use the foreground colour, because muted text there is below AA.

## Dropped alternatives
- The shared site header: its mobile menu opens outside the page theme.

## Open questions
- Images in `public/` open by direct address without the password.

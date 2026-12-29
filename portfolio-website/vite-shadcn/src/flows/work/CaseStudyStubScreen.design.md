# CaseStudyStubScreen

Status: approved 2026-12-29 · 54ded9556596

<!-- facts:begin (generated from code; never edit by hand) -->
- **View:** CaseStudyStubScreen (`src/flows/work/CaseStudyStubScreen.tsx`)
- **Kind:** page
- **Route:** `/work/:id` (sample `/work/wellness`)
- **Flow:** Work
- **Role:** visitor
- **Opened from:** nothing links here yet (reachable by its address and the DevBar)
- **Exits:** HomeScreen (link to `/`)
- **States:** no stories yet
- **Data:** `projects?: Project[]`
- **Custom components:** none
<!-- facts:end -->

## Purpose
A placeholder for each case study page, so "View Case Study" on the home grid is not a dead end. A visitor sees which project they opened and can go back to the work.

## Behaviour for developers
- The route is `/work/:id`. A known id shows the project title; any other shows "Case study".
- "Back to work" goes to `/#work`. "Home" goes to `/`.
- Delete this screen as real case study pages are built.

## Why this shape
- The same shadcn Empty state as the other stub page, so it is clearly unfinished.

## Dropped alternatives
- A dialog with a short summary: case studies are planned as pages.

## Open questions
- "This case study is not published yet." is placeholder copy.

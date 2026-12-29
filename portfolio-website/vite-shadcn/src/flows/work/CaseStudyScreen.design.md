# CaseStudyScreen

Status: draft

<!-- facts:begin (generated from code; never edit by hand) -->
- **View:** CaseStudyScreen (`src/flows/work/CaseStudyScreen.tsx`)
- **Kind:** page
- **Route:** `/work/:id` (sample `/work/design-system`)
- **Flow:** Work
- **Role:** visitor
- **Opened from:** nothing links here yet (reachable by its address and the DevBar)
- **Exits:** HomeScreen (link to `/`); a computed address (link)
- **States:** no stories yet
- **Data:** `cases?: typeof editorialCases`; `projects?: typeof mockProjects`; `work?: typeof allWork`
- **Custom components:** none
<!-- facts:end -->

## Purpose
An editorial case study page. A hiring manager or design leader reads it, or skims only the headlines and captions, and understands what was designed, traded off and shipped.

## Behaviour for developers
- `/work/<slug>` shows the case with that slug from `src/data/cases`. Any other id shows the "in progress" stub.
- "Back to all work" goes to `/#work`. "Next case" goes to the following editorial case, or to Tribela when there is none.
- The link icon beside a headline puts that section's address in the bar; opening it lands on the section.
- An illustration without `src` shows its brief in a dashed box. With `src` it shows only the image or video and the caption. Video pauses and shows controls when reduced motion is on.
- The body is behind the site password. The build writes only the head tags to static HTML.
- Under the case, "Other cases" shows three more pieces as the home screen's cards, full case studies first, never the one being read.

## Why this shape
- The same column, type scale, section badge and trade-off block as the Tribela case, so the two read as one site. Geist throughout (R3).
- The hero is the Tribela one: a tinted band with the title on the left and artwork on the right. Role and Scope sit under the band, not in it. The band is neutral grey (R2).
- Figures run wider than the text, up to 1100px. Images sit on a panel that stays white in the dark theme; the hero artwork is transparent and has none.
- Contrast results are an icon plus words, never colour alone.
- The page is white in the light theme. Screenshot comparisons sit on the hero's dotted grey.

- The hero ends with "Get in touch" and "Download CV", so a reader can act without scrolling to the end.

- "Get in touch" is the primary button in every hero. It opens a dialog with Telegram, WhatsApp, "Copy email" and a short form (name, email, what the person does, how to help; email and the last are required); the form opens the visitor's email app, so nothing is sent from the site itself.

## Dropped alternatives
- MDX: the project keeps content in typed data files.

## Open questions
- Cover image and the illustrations.
- The shipped green (4.24:1) is below 4.5:1, while the outcomes say every button state was validated against AA.

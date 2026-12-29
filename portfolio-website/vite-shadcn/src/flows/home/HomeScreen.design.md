# HomeScreen

Status: approved 2026-12-29 · a3548a888046

<!-- facts:begin (generated from code; never edit by hand) -->
- **View:** HomeScreen (`src/flows/home/HomeScreen.tsx`)
- **Kind:** page
- **Route:** `/`
- **Flow:** Home
- **Role:** visitor
- **Opened from:** CaseStudyScreen (link); PageStubScreen (link)
- **Exits:** a computed address (link)
- **States:** no stories yet
- **Data:** `navItems?: NavItem[]`; `profile?: Profile`; `projects?: Project[]`; `cases?: typeof editorialCases`
- **Custom components:** none
<!-- facts:end -->

## Purpose
The first screen a hiring manager, design leader, recruiter or peer sees. In a few seconds it should say who Yuliya is (Senior Product Designer), what she does (untangling UX debt in complex products), how credible that is (7+ years, a Swiss B2B platform, a 0→1 product and its design system), and where to go next (view the work or get in touch). It must read as confident and calm, about ownership and outcomes rather than craft alone.

## Behaviour for developers
- Nav: "Work" scrolls to the case-study card on this page (`#work`). "About", "CV ↗" and "Contact" are routes (`/about`, `/cv`, `/contact`) that currently open a stub screen. "CV ↗" is meant to open the CV, so decide whether it is a file or a page.
- "Yuliya Babkina" (wordmark) goes to `/`.
- "Get in touch" opens the contact dialog; the form opens a `mailto:` draft. Sending from the site itself needs a form service, not wired yet. The round double-arrow cue above the work list (named "View my work" for screen readers) scrolls to `#work`; it stays still when reduced motion is on.
- Below `lg` the nav links collapse into a "Menu" button that opens a right-hand sheet with the same four links. Choosing a link closes the sheet.
- All text, links and the next-work label come in through the `profile` and `navItems` props, so they can come from a CMS later.
- Selected work shows the `projects` prop as a masonry grid: one column, two from `md`, three from `xl`. Order runs down each column.
- Editorial case studies from `src/data/cases` come first in the grid, in the same project card as the rest. A protected one has a blurred image and "NDA · request access"; no request flow exists yet.
- Filter tabs: All (default), Design Systems, Branding, Web Design, Mobile Apps. A project can be in several categories. Switching tabs replays the entry animation.
- Each card fades and rises in the first time it scrolls into view. With reduced motion turned on, cards are simply visible.
- "View Case Study" appears on hover or keyboard focus and goes to `/work/:id` (a stub for now). On touch screens it is always visible.

## Why this shape
- One accent colour, highlighter yellow, used in only two places: the mark behind "UX debt" and the primary button. Everything else is black, white and grey (rule R2).
- The headline is two lines at 1728px wide and set at 64px in Geist SemiBold with tight tracking. It scales down with the viewport until `lg`, then wraps naturally.
- On large screens the hero is two columns: text on the left (52%), portrait on the right (48%). The headline wraps inside its column; the portrait is 15% wider than its column and reaches into the text one, under the text. The top of the head sits 60px above the role line.
- The portrait is about 48% of the screen width, black and white, and bleeds off the bottom of the first viewport. It is smaller than before so the Selected work heading and filters can peek in under it and signal that work follows.
- One left edge (96px on large screens, 24px on small) is shared by the nav, text and buttons. Spacing follows an 8px scale: eyebrow to headline 16, headline to summary 32, summary to buttons 40.
- Primary is a filled yellow pill, secondary is an outlined pill. Both are 48px high.
- On small screens the role, headline, summary and both buttons come first, and the portrait sits below them (designer's choice). It takes the height that is left, at least 320px, with no fade (designer's choice). The two buttons share one row; on very narrow screens the second moves to its own line.

- In the dark theme the hero and nav sit on the same grey as the project cards, and the work list stays darker (designer's choice).
- In the light theme the work list is a white block with light grey cards, set apart from the grey hero. It overlaps the hero like a large card, with rounded top corners and a faint shadow.

- The hero also offers "Download CV" (the PDF), so a recruiter does not have to open the CV page.

- "Get in touch" is the primary button in every hero. It opens a dialog with Telegram, WhatsApp, "Copy email" and a short form (name, email, what the person does, how to help; email and the last are required); the form opens the visitor's email app, so nothing is sent from the site itself.

- Viewing the work is a scroll cue, not a button, so "Get in touch" and "Download CV" are the only buttons.

## Dropped alternatives
- A wide split card with a serif title for the design system case: it looked unlike the other cards.
- A highlighter built into the Heading component: the mark is inline in this screen because it is used once. Move it to `shared/ui` when a second screen needs it.
- A text-only secondary button with an arrow: the outlined pill keeps the copy exactly as written.

## Open questions
- The portrait (`public/images/portrait.webp`, 0.5 MB) is a transparent cut-out, so it sits on either theme. Both shoulders, cut off in the photo, were extended with fabric from the robe.
- "Menu" on small screens is new copy that is not in the original content.
- Only Tribela has a real thumbnail. The other five are abstract placeholder artwork in `public/images/work/`.
- Impact statements come from the CV and describe scope, not measured results. Replace with real metrics where they exist and can be shared.
- "All" was added to the three requested categories so visitors can see everything at once.
- Client work has descriptive titles, as on the CV. Confirm that each project may be shown.
- The page title in `index.html` is still "scaffold". It sits outside the designer's folders, so a developer should change it.

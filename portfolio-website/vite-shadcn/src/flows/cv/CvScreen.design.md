# CvScreen

Status: draft

<!-- facts:begin (generated from code; never edit by hand) -->
- **View:** CvScreen (`src/flows/cv/CvScreen.tsx`)
- **Kind:** page
- **Route:** `/cv`
- **Flow:** CV
- **Role:** visitor
- **Opened from:** nothing links here yet (reachable by its address and the DevBar)
- **Exits:** a computed address (link)
- **States:** no stories yet
- **Data:** `cv?: Cv`; `navItems?: NavItem[]`
- **Custom components:** none
<!-- facts:end -->

## Purpose

The public CV at /cv. Recruiters, hiring managers, ATS tools and AI agents read it, and download the PDF or DOCX. It stays outside the site password wall because most of those readers cannot log in.

## Behaviour for developers

- Content comes only from `src/data/cv.ts`; nothing is hard-coded in components.
- `/cv` and `/cv/*` bypass the site password gate (`src/app/site-gate.tsx`, `PUBLIC_PATHS`).
- The phone number is not part of the web data (`cvPrivate`); it exists only in the downloadable files.
- Download links are real `<a href download>` elements. A slim sticky bar with both downloads appears after the header scrolls out of view.
- `npm run build` also generates `public/cv/*.md` and `public/llms.txt`, and prerenders `dist/cv/index.html` with the content, head tags and JSON-LD.
- Printing (Cmd/Ctrl+P) hides nav, buttons, sticky bar and footer and prints black on white.

## Why this shape

One narrow column (`max-w-3xl`) with standard section names (Summary, Skills, Experience, Certifications, Languages) because parsers key off them. Dates use `<time>`, contacts use `<address>`, and projects sit under a subtle left border so they visibly belong to their job (R1 minimal, R4 type carries the design).

## Dropped alternatives

- Skill bars or ratings: unreadable to parsers and meaningless to recruiters.
- Tabs or accordions: they hide content from the DOM.
- Phone number on the page: privacy.

## Open questions

- Production domain for canonical and Open Graph URLs (`src/data/site.ts`).

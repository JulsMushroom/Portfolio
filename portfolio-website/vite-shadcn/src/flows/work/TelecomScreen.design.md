# TelecomScreen

Status: draft

<!-- facts:begin (generated from code; never edit by hand) -->
- **View:** TelecomScreen (`src/flows/work/TelecomScreen.tsx`)
- **Kind:** page
- **Route:** `/work/telecom`
- **Flow:** Work
- **Role:** visitor
- **Opened from:** nothing links here yet (reachable by its address and the DevBar)
- **Exits:** a computed address (link)
- **States:** no stories yet
- **Data:** `content?: typeof telecom`; `work?: typeof allWork`
- **Custom components:** none
<!-- facts:end -->

## Purpose
The telecom customer service case study. A hiring manager or design leader reads how the designer's team untangled a legacy payment tool without access to it, and what the result was.

## Behaviour for developers
- "Back to work" goes to `/#work`. The page opens at the top and sets its own tab title.
- The hero image loads at once; the others start loading about 1500px before they are scrolled to.
- An image without a pixel size in the data is not rendered; one that fails to load is hidden.
- Light only.

## Why this shape
- Same layout as the Tribela case: tinted hero, highlight cards, numbered sections.
- The hero is #D3E3EB, chosen by the designer: an exception to R2 for this page.
- Section labels are numbers only, so no words are added to the agreed copy.
- Each text block is 300–600 characters, set by the designer.
- The copy states only what the designer confirmed. "We" is used where her own part is not specified.
- The two highlight cards carry one large emoji each (⚡ for speed, 🗿 for legacy), chosen by the designer: an exception to R6 for this page.
- "30%" is a large number, styled like the ratios on the design system case.
- The two screens run wider than the text column, so their detail is readable. They carry their own backdrop, so they sit on no panel.
- No client name, country or city anywhere on the page. In the Unbilled Usage picture, locations, two phone numbers and a regulator's acronym are covered with grey bars.

## Dropped alternatives
- Two "Decision" sections with trade-offs, and "What I'd do differently": the designer did not make those decisions.

## Open questions
- Representatives: in stores, on the phone, or both? The page names no place.
- Images in `public/` open by direct address without the password.

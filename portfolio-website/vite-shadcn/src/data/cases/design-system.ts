// The design system case study: every word on the page and on its home card.
// Imported directly by scripts/prerender-cases.mjs, so keep imports type-only.

import type { EditorialCase } from "./types";

export const designSystemCase: EditorialCase = {
  slug: "design-system",
  title: "The design system the team asked for and the business didn't fund",
  subtitle: "Colour tokenisation and design foundations for a white-label B2B case-management platform",
  role: "Lead designer on the initiative: UX audit, colour architecture, foundations proposal, stakeholder negotiation. I directed a mid-level designer who helped map legacy colours. The Head of Delivery acted as product owner.",
  scope: ["Design tokens", "White-label theming", "Accessibility", "Design system"],
  scopeDetail: "Colour tokens (primitives → semantic → component), white-label brand rules, typography, iconography and spacing proposals",
  categories: ["Design Systems"],
  card: {
    industry: "Insurance",
    impact: "Merged 40 code colours and 53 Figma styles into one token system for a white-label B2B platform.",
    thumbnail: { src: "/cases/design-system/ill-01.svg", alt: "", width: 958, height: 764, board: true },
  },
  protected: false,
  featured: true,
  order: 1,
  // TODO: add the image, then uncomment.
  // cover: "/cases/design-system/cover.png",
  outcomes: [
    "Merged 40 colours in code and 53 styles in Figma into one token system, with every button state validated against WCAG AA for our brand and 5 client brands",
    "Shipped: our primary brand colour moved from 2.54:1 to 4.24:1 contrast, and tertiary buttons gained a readable hierarchy",
    "Built so the next accessibility step is one alias change, ready for whenever leadership approves it",
    "Backed by developers and the PO, but not funded. This case is also about why.",
  ],
  hero: {
    id: "ILL-01",
    title: "Hero",
    brief: "Same screen in 3 brands side by side + thin 3-tier token diagram underneath",
    caption: "One platform, many brands. Brand colours change, meaning doesn't.",
    src: "/cases/design-system/ill-01.svg",
    alt: "Retro board on where design and front end lose time: spacing and icon sizing, missing states, no shared quality standard and no design system.",
    transparent: true,
    width: 958,
    height: 764,
  },
  sections: [
    {
      title: "A platform that grew for years without a single source of truth",
      blocks: [
        { type: "paragraph", text: "The platform connects insurance companies with external experts (doctors, property assessors, repair specialists) who handle insurance cases. It's white-label: each client sees it in its own brand colours. Experts spend 4–8 hours a day in it." },
        { type: "paragraph", text: "Design and code had drifted into two separate vocabularies, with different names for the same colours and sometimes different values. Some colours existed only in code, with no clear origin." },
      ],
    },
    {
      title: "Doctors were fighting the UI, and even the quick wins were blocked",
      blocks: [
        { type: "paragraph", text: "In January 2026 the business owner for the medical segment asked me to audit the doctor report flow. It's the platform's most demanding workflow: seven steps, long free-text answers, conditional questions and a legally binding signature." },
        { type: "paragraph", text: "I did an expert walkthrough on test data, using concerns doctors had already reported as entry points. The findings kept leading back to the same foundations:" },
        {
          type: "list",
          items: [
            "Light-grey labels on white, below the WCAG 1.4.3 minimum of 4.5:1, in a flow often completed after a full day of appointments.",
            "Errors explained only on hover. That breaks NN/g's \"visibility of system status\" and doesn't work for keyboard users.",
            "A payment-related note styled as helper text, easy to miss.",
          ],
        },
        { type: "paragraph", text: "The audit proposed quick wins for 1–2 sprints. None shipped. Colours were hardcoded under names like `lightGray80` and `Additional Colors / Flamingo / 120`, so even \"fix the label colour\" meant hunting down every instance by hand." },
        { type: "callout", label: "Limitation", text: "The findings come from an expert evaluation and haven't yet been validated in sessions with doctors." },
        {
          type: "figure",
          figure: {
            id: "ILL-02",
            title: "Doctor flow: before",
            brief: "Doctor report form fragment (dummy data) with 2–3 callouts: low-contrast label, hover-only error, critical note styled as helper text",
            caption: "Required field, label below AA, error explained only on hover: in a flow with legal consequences.",
            src: "/cases/design-system/ill-02.webp",
            board: true,
          },
        },
      ],
    },
    {
      title: "I filed 30 bugs per QA round, and the same ones kept coming back",
      blocks: [
        { type: "paragraph", text: "When I joined the project I held a hard line on implementation quality. Every visual QA round produced around 30 tickets: spacing, colours, icon sizes, missing states. Developers fixed them, and the same issues came back in the next feature. Working became almost impossible, for developers as much as for me." },
        { type: "paragraph", text: "I was policing symptoms. Developers had no reliable source to build from, so each one guessed." },
        {
          type: "figure",
          figure: {
            id: "ILL-03",
            title: "Visual QA bugs (optional)",
            brief: "Collage of 4–6 typical bugs: spacing, wrong grey, icon sizes, missing disabled state",
            caption: "Different tickets, same root cause: no shared foundation.",
            src: "/cases/design-system/ill-03.webp",
            board: true,
          },
        },
      ],
    },
    {
      title: "The team named the same problems I'd been filing",
      blocks: [
        { type: "paragraph", text: "In February 2026 design, frontend and the PO held a retro on how we worked together. The most-voted pain points were the ones I'd been filing bugs about: spacing and icon sizing, missing disabled, empty and loading states, no shared quality standard." },
        { type: "paragraph", text: "In the \"start doing\" column the team wrote: \"Start collaboration on a design system that moves us forward.\" The design system stopped being a designer's complaint and became a team request." },
        {
          type: "figure",
          figure: {
            id: "ILL-04",
            title: "Retro workshop",
            brief: "Anonymised retro board grouped into 3–4 themes with vote counts; highlight \"Start collaboration on a design system\"",
            caption: "Developers, PO and design: the most-voted problems were all foundation problems.",
            src: "/cases/design-system/ill-04.svg",
            board: true,
          },
        },
      ],
    },
    {
      title: "Five foundations, one pattern: tokens existed, nobody used them",
      blocks: [
        { type: "paragraph", text: "I audited colour, typography, iconography, spacing and elevation, each in the same frame: situation → strategy → expected result. Every area showed the same pattern: partial tokens, local overrides, design and code drifting apart." },
        { type: "paragraph", text: "I started with colour. It blocked the audit's accessibility fixes, it was the most tangled between Figma and code, and a white-label product needs rules for client colours anyway." },
        {
          type: "figure",
          figure: {
            id: "ILL-05",
            title: "Foundations map",
            brief: "5 cards (Colour, Typography, Icons, Spacing, Elevation), one-line problem → strategy each, colour marked as priority 1",
            caption: "Five foundations, one shared problem. Colour went first because it blocked accessibility.",
          },
        },
      ],
    },
    {
      title: "Decision 1: Map what exists before designing what's ideal",
      decision: {
        number: 1,
        context: "40 colours in code and 53 styles in Figma, named differently and sometimes different values.",
        options: "design a clean new palette from scratch, or map every existing colour first and consolidate.",
        choice: "Together with a mid-level designer I mapped both sets by hand, swatch by swatch, and merged them into one primitives collection with full numeric scales. The overlapping greys collapsed into one `neutral-0` to `neutral-950` scale, and each step got a job: disabled text, table header, input border, strong divider.",
        why: "Developers could swap values one to one during normal work, with no translation layer.",
        tradeOff: "The new scale inherited some legacy quirks. I kept it deliberately minimal; one step is still marked \"add later if necessary.\"",
      },
      blocks: [
        {
          type: "figure",
          figure: {
            id: "ILL-06",
            title: "Mapping",
            brief: "Legacy names from code and Figma on the left → new neutral scale on the right, connector lines, role per step",
            caption: "Two vocabularies, one scale. Every neutral now has a name and a job.",
            src: "/cases/design-system/ill-06.webp",
          },
        },
      ],
    },
    {
      title: "Decision 2: Three tiers, so one change cascades",
      decision: {
        number: 2,
        choice: "primitives (`neutral-400`) → semantic tokens (`color-border-default`) → component tokens (`input-border-default`).",
        why: "Components reference meaning, not values, so fixing every input border becomes one change.",
        tradeOff: "More tokens to govern. I fully defined the semantic layer and left component tokens as an optional later stage, to be introduced during refactoring only where they proved useful.",
      },
      blocks: [
        {
          type: "figure",
          figure: {
            id: "ILL-07",
            title: "Token hierarchy",
            brief: "Chain: #CED1D5 → neutral-200 → color-border-default → input-border-default → live input; second chain for button",
            caption: "Components ask for meaning, not colours, so one change reaches everywhere.",
          },
        },
      ],
    },
    {
      title: "Decision 3: Brands flex, meaning stays fixed",
      decision: {
        number: 3,
        context: "Client brands range from deep blue to bright yellow. If brand colour leaks into text or status, an error can look like a brand accent.",
        choice: "Interaction tokens (primary, hover, active, focus) follow the client brand. Surface, text, border and status tokens never change between brands, because success, error and warning are universal signals.",
        tradeOff: "Clients give up control over neutrals and status colours. In return, the product reads the same way for every client.",
      },
      blocks: [
        {
          type: "figure",
          figure: {
            id: "ILL-08",
            title: "Component with new tokens",
            brief: "One form/card (input with error, primary/secondary/tertiary buttons, status badge) in 3 brands: only buttons/focus change",
            caption: "Brand colour moves. Errors, statuses and text stay where users expect them.",
            src: "/cases/design-system/ill-08.webp",
          },
        },
      ],
    },
    {
      title: "Decision 4: Every client brand passes AA. Our own was a negotiation.",
      decision: {
        number: 4,
        context: "Our primary colour was a bright lime green at 2.54:1 against white, failing contrast on every primary button and link. It was also the CEO's colour, and he was attached to it, which is fair: brand identity matters.",
        options: "replace it with a fully accessible shade, leave it as it was, or darken it as far as leadership would accept.",
        choice: "I proposed a shade at 6.11:1. We met in the middle: two tones darker, at 4.24:1.",
        tradeOff: "It's still short of 4.5:1 for body text, but it passes 3:1, the AA threshold for large text and UI components (WCAG 1.4.11). I chose a partial improvement that shipped over a full fix that wouldn't.",
      },
      blocks: [
        {
          type: "contrast",
          items: [
            { label: "Our primary colour", from: { ratio: "2.54:1", verdict: "fail" }, to: { ratio: "4.24:1", verdict: "large" } },
            { label: "Yellow client brand", from: { ratio: "1.46:1", verdict: "fail" }, to: { ratio: "10.44:1", verdict: "pass" } },
          ],
        },
        { type: "paragraph", text: "Client brands follow a stricter rule. Each gets a 50–900 scale. Hover and pressed states are derived by formula (lightness −20% / −25%), and hover surfaces use the brand at 10% opacity, so a new brand needs one input colour, not a designer. Where a brand can't carry white text, the system switches to dark text. For the yellow client that took contrast from 1.46:1 to 10.44:1. I also proposed an automatic check: when an admin sets a brand colour, the platform tests contrast and suggests the nearest accessible shade." },
        {
          type: "figure",
          figure: {
            id: "ILL-09",
            title: "Brand palettes",
            brief: "Brand table: initial colour → scale → primary/hover/pressed → row hover, contrast ratio on each; yellow client before/after enlarged",
            caption: "One input colour per brand; every state derived by rule and checked against AA.",
            src: "/cases/design-system/ill-09.webp",
          },
        },
        {
          type: "figure",
          figure: {
            id: "ILL-10",
            title: "Green negotiation",
            brief: "3 buttons: original lime (2.54:1 ✗), shipped (4.24:1), proposed (6.11:1 ✓)",
            caption: "Original, shipped, proposed. We met in the middle, and the system is ready for the last step.",
          },
        },
      ],
    },
    {
      title: "Decision 5: Make the next step cost nothing",
      decision: {
        number: 5,
        context: "I couldn't get the darker shade approved, and every manual colour change so far had needed its own negotiation and rollout.",
        choice: "The shipped colour lives in the scale as `brand-500`, and the primary role points to a semantic token, `color-brand-primary`. The proposed darker shade already sits in the scale as `brand-600`.",
        why: "When leadership is ready, going one step darker is a single alias change, not another product-wide update.",
        tradeOff: "One extra layer of indirection to explain to anyone new to the system.",
      },
      blocks: [
        {
          type: "figure",
          figure: {
            id: "ILL-11",
            title: "Alias switch",
            brief: "Short video/2 frames: color-brand-primary switches brand-500 → brand-600, all buttons update",
            caption: "The decision I couldn't win yet, built in as a one-click change.",
          },
        },
      ],
    },
    {
      title: "Decision 6: Phase it, so the platform never stops shipping",
      decision: {
        number: 6,
        context: "Developers estimated the full technical debt at around six months.",
        options: "a dedicated refactor with a feature freeze, or a layered migration inside regular feature work.",
        choice: "Three stages (neutral primitives → semantic colours → semantic token layer), applied alongside component refactoring. When even that looked too big, I proposed single-component pilots, starting with inputs.",
        tradeOff: "Slow, uneven adoption, with old and new styles coexisting for a long time.",
      },
      blocks: [
        {
          type: "figure",
          figure: {
            id: "ILL-12",
            title: "Migration roadmap",
            brief: "3–4 stages \"inside feature work\" + small \"Pilot: inputs only\" block",
            caption: "Small, reversible steps instead of a six-month freeze.",
          },
        },
      ],
    },
    {
      title: "Same method, next foundations",
      blocks: [
        {
          type: "list",
          items: [
            "Typography: several font stacks, headings in pt and tokens in px, text as small as 9px with 9px line height. I proposed replacing Intelo with Inter and a strict type scale.",
            "Iconography: no standard sizes and uneven stroke weights. I proposed one icon set with fixed containers.",
            "Spacing: undocumented variables. I proposed an xs–xl scale, which the team had asked for in the retro.",
          ],
        },
        {
          type: "figure",
          figure: {
            id: "ILL-13",
            title: "Next foundations",
            brief: "3 mini before/afters: icons → 24×24 grid; 9px text → type scale; random spacing → xs–xl",
            caption: "Same diagnosis, same structure, ready for the next phase.",
          },
        },
      ],
    },
    {
      title: "I lost on evidence, not on merit",
      blocks: [
        { type: "paragraph", text: "I argued that every feature cost us several times more to build than it should, and the team agreed. Leadership compared that with a concrete six-month estimate and declined to sponsor the work. The answer was to work with what we had." },
        { type: "paragraph", text: "I kept trying to plan the path into code with developers: how tokens would reach the codebase and how old and new styles would coexist. Without allocated capacity those conversations couldn't happen, and developers had no mandate to spend time on them." },
        { type: "paragraph", text: "There was a deeper trap too. Tokens in a Figma table are abstract. Their value shows when a component changes brand, passes contrast and stays consistent on its own, and showing that needed the engineering time I was asking for." },
      ],
    },
    {
      title: "Two changes shipped, and they prove the point",
      blocks: [
        { type: "contrast", items: [{ label: "Primary brand colour", from: { ratio: "2.54:1", verdict: "fail" }, to: { ratio: "4.24:1", verdict: "large" } }] },
        {
          type: "list",
          items: [
            "Primary brand colour: 2.54:1 → 4.24:1. Every primary button and link became noticeably more legible. It was the hardest change to negotiate and the smallest one technically: one value.",
            "Tertiary buttons: the black outline became a light one. Before, tertiary actions competed with primary ones; now the hierarchy reads at a glance.",
          ],
        },
        { type: "paragraph", text: "Both show what the system would make routine: change one value and the whole product improves. Without tokens, each took its own negotiation and its own manual rollout. The rest of the work is documented in the UI Library as a ready handover for when the platform is refactored." },
        {
          type: "figure",
          figure: {
            id: "ILL-14",
            title: "What shipped",
            brief: "Before/after: primary button old vs new green with ratios; button row with tertiary black vs light outline",
            caption: "Two small changes, both one value each. Exactly what tokens would make routine.",
          },
        },
      ],
    },
    {
      title: "What I'd do differently",
      blocks: [
        { type: "paragraph", text: "I made the ask as small as I could: phases, then single-component pilots. The team backed it. It still lost to a six-month estimate because I had no number of my own." },
        { type: "paragraph", text: "I now measure the problem from day one as part of the design work: tagging every visual QA bug, tracking rework, recording contrast failures. Filing 30 bugs a round raised the bar but didn't change the cause; quality only started to move when I worked on why the inconsistencies happened." },
        { type: "paragraph", text: "I also learned to count partial wins as real wins. Our brand colour still doesn't fully pass, but it moved further than anyone expected, because I came with options rather than a demand." },
      ],
    },
    {
      title: "Bonus: 30-second version (for recruiter calls and LinkedIn)",
      blocks: [
        { type: "callout", label: "30-second summary", text: "\"On a white-label B2B platform, I found that accessibility fixes and visual quality were blocked by years of colour debt: 40 colours in code, 53 in Figma, none aligned. I mapped them into a three-tier token system with brand rules that keep every client accessible, and got the dev team and the PO behind it. Leadership didn't fund the refactor, so I shipped what I could (our primary colour from 2.54:1 to 4.24:1 contrast) and built the system so the next step is a one-line change.\"" },
      ],
    },
  ],
};

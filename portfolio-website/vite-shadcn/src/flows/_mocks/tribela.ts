// Tribela case study copy. Used verbatim: do not shorten or rewrite here
// without the designer.

import type { CaseImage, CaseStudy } from "@/features/case-study/ui/types";

const image = (file: string, width: number, height: number, alt: string): CaseImage => ({
  file,
  width,
  height,
  alt,
});

export const tribela: CaseStudy = {
  documentTitle: "Tribela case study — Yuliya Babkina",
  imageBase: "/images/case-studies/tribela",
  back: { label: "Back to work", href: "/#work" },
  hero: {
    eyebrow: "Case study · iOS · Social networking",
    title: "Social media teens don't have to brace for",
    lead: "A safety-first social app for teens aged 13 to 16, designed and shipped on about 5% of the build budget while the brand was replaced mid-development.",
    meta: [
      { term: "Role", description: "Sole Product Designer, end to end" },
      { term: "Timeline", description: "Feb 2025 to beta; App Store Dec 2025" },
      { term: "Team", description: "The only full-time person on the product side, in a largely part-time team" },
    ],
    image: image("hero.webp", 800, 964, "Tribela profile, discussion thread and post cards in the new brand"),
  },
  impactStrip: [
    { icon: "launch", title: "Beta in 6 months.", text: "The beta I designed became the App Store release." },
    { icon: "tokens", title: "58 → 52 tokens.", text: "A two-layer colour system let a new brand land without redesigning screens." },
    { icon: "safety", title: "\"A sense of safety\".", text: "From an App Store review, January 2026." },
  ],
  showcase: {
    type: "figure",
    wide: true,
    image: image("app-mosaic.webp", 2000, 1143, "A mosaic of app screens: comments, profile, the \"Keep it real\" onboarding step, feed and personalisation"),
  },
  context: {
    id: "context",
    badge: "01 Context",
    title: "Teens told the founder social media makes them feel unsafe",
    intro: "Tribela started from a founder's frustration with bullying and toxic interactions online. The research behind the pitch was blunt:",
    quotes: [
      "\"We get creepy DMs, and there's no control.\"",
      "\"Instagram makes us feel bad about ourselves.\"",
      "\"We want to turn off triggering content but can't.\"",
    ],
    outro: "The product had to work for teens and their parents across five markets (UK, EU, US, Canada, Australia), each with its own rules on age verification and parental consent. Every post, image, video and voice note would pass through AI moderation before going live.",
  },
  problem: {
    id: "problem",
    badge: "02 Problem",
    title: "Safety couldn't be a settings page",
    text: "Existing platforms put safety in user-side tools: filters, block buttons, privacy toggles buried three levels deep. They don't change what the product rewards. Tribela needed safety built into the default path, without feeling like a supervised playground teens would delete on day one.",
  },
  role: {
    id: "role",
    badge: "03 My role",
    title: "One designer, ~5% of the budget, and a direct line to the founder",
    paragraphs: [
      [
        "The estimate gave UI/UX ",
        { strong: "214 of 3,965 hours" },
        ". Many user stories carried zero design hours. Most of the team was part-time, so I was the only full-time person on the product side.",
      ],
      ["I designed every flow and the design system, and I owned design communication with the founder. After every meeting I sent a written follow-up, so each agreement was documented and the whole team worked from the same decisions."],
      ["My closest daily loop was design, iOS and QA. Our QA engineer worked far beyond her allocation, and the review ran both ways: I checked the build against the designs, and she caught the edge cases I'd missed. A lot of the precision in the final specs is hers too."],
    ],
    media: {
      type: "figure",
      size: "medium",
      image: image("faceid-annotated.webp", 1216, 1654, "Face ID and passcode setup screens with handoff annotations"),
      caption: {
        strong: "Specs written for a team that wasn't always in the room.",
        text: "Annotations cover the failure states and tell QA which system screens need no testing effort.",
      },
    },
  },
  turningPoint: {
    id: "turning-point",
    badge: "04 Turning point",
    title: "In social media, yesterday's luxury is today's baseline.",
    text: "Teens compare every app to the ones they use for hours a day. An MVP that feels \"minimum\" gets deleted in the first minute. So the job wasn't to cut scope. It was to decide where we could not afford to be minimal, and to stay deliberately plain everywhere else.",
  },
  method: {
    id: "how-i-decided",
    badge: "05 How I decided",
    title: "Meet the expectation, be a little kinder, stay inside the budget",
    intro: "Every screen, flow and feature started with a quick review of direct competitors. Then it went through the same three questions:",
    questions: [
      { icon: "bar", strong: "Does it meet the bar?", text: "If teens would notice it missing, it's parity, and parity isn't optional." },
      { icon: "twist", strong: "What's our one kind twist?", text: "Keep the expected behaviour, remove the mechanic that makes it compulsive or unsafe." },
      { icon: "budget", strong: "Does it fit budget and timeline?", text: "Development was cut as hard as design, so \"fits\" meant cheap to build, too. When something didn't fit, we simplified the twist, never the baseline." },
    ],
    patternIntro: "Applied across the product, the filter produced a consistent pattern:",
    columns: ["Feature", "The bar teens expect", "Our kind twist"],
    rows: [
      ["Feed", "Personalised, endless, algorithmic", "\"Your feed, your rules\": pick themes and content types; no ads, no random content"],
      ["Profile", "Follower and friend counts", "No counts anywhere"],
      ["Notifications", "Badges that pile up", "Notifications expire after action or after a month"],
      ["Posting", "Multi-photo, audio, visibility control", "Same, but affirmations default to \"Only me\""],
      ["Moderation", "Silent removal", "Visible status: reviewing, live, or needs revision with a way to fix"],
      ["Video", "Autoplay", "No autoplay"],
    ],
  },
  decisions: {
    id: "key-decisions",
    badge: "06 Key decisions",
    title: "Five decisions that shaped the product",
    items: [
      {
        tag: "Stakeholders",
        title: "Argue for scope by retention risk, not by polish",
        terms: [
          { term: "Context", description: "The default answer to anything new was \"it's an MVP.\" Several features users take for granted weren't in the estimate." },
          { term: "Options", description: "Ship the estimate as is and accept a bare feel · add polish everywhere and break the budget · sort features by how users would judge their absence." },
          { term: "Choice", description: "I brought change requests to the founder framed as \"without this, teens leave,\" backed by the competitor review." },
          { term: "Trade-off we accepted", emphasis: true, description: "Consciously plain where users don't look: chat on a third-party SDK, video posted as-is without an editor, tablets functional but not tailored." },
          { term: "Outcome", description: "A scope that held its shape: all epics designed by May, and the MVP delivered \"on time and within budget,\" in the founder's words." },
        ],
        after: [],
      },
      {
        tag: "Design system",
        title: "Map the new brand onto the tokens already in code",
        terms: [
          { term: "Context", description: "When I joined, developers had already coded colour tokens for the old style. Then the client replaced its brand mid-development, and final colours stayed unknown until the last moment." },
          { term: "Options", description: "A new token set and a refactor · reskin screen by screen · map new values onto existing semantic roles." },
          { term: "Choice", description: "A two-layer system: 58 primitives feed 52 semantic tokens across 7 roles, plus radius and spacing scales. Components reference roles, never raw colours. Every mismatch between old and new was flagged and decided one by one." },
          { term: "Trade-off we accepted", emphasis: true, description: "Some brand shades had no slot. Where possible I replaced them with neutrals instead of growing the system." },
          { term: "Outcome", description: "The rebrand was budgeted at 16 design hours. By May, restyling was 95% done in design while development continued in parallel." },
        ],
        after: [
          {
            type: "pair",
            images: [
              image("brand-old.webp", 1330, 1042, "Old colour palette compared with the client's new brand colours"),
              image("screens-old.webp", 1700, 1332, "Old colors on initial mocks: selfie capture, a profile and a chat"),
            ],
            caption: {
              strong: "The brand we had vs. the brand we got.",
              text: "Blue primary became teal; purple-tinted neutrals had no counterpart. This wasn't a tweak, it was a different colour model.",
            },
          },
          {
            type: "diagram",
            label: "How a brand change travels through the token layers",
            steps: [
              "Client brand (changed)",
              "58 primitives (values swapped)",
              "52 semantic tokens (unchanged)",
              "Components (unchanged)",
              "Screens (unchanged)",
            ],
          },
          {
            type: "pair",
            images: [
              image("token-collections.webp", 1444, 1078, "Figma variables: 52 colour tokens, 58 primitives, radius and number collections"),
              image("token-mapping.webp", 1147, 856, "Semantic token overview: surface, text, border and icon colours"),
            ],
            caption: {
              strong: "The rebrand touched one layer.",
              text: "Everything downstream knew roles, not colours. Unmatched tokens surfaced as a list to decide, not as bugs in QA.",
            },
          },
          {
            type: "paragraph",
            text: ["Two sources of truth caused the next problem. Our iOS developer checked a hand-drawn palette board and asked why \"there is no accent-700 in red.\" The answer lived in Figma Variables. From then on, variables were the single source and the boards became documentation."],
          },
          {
            type: "paragraph",
            text: [
              "I rolled the new brand out flow by flow. Each flow carried a status, ",
              { em: "verified restyling" },
              " and then ",
              { em: "ready for dev" },
              ", so restyling never blocked feature work. In the same pass I moved iconography from Material to native iOS.",
            ],
          },
          {
            type: "figure",
            size: "full",
            image: image("restyling-status.webp", 3528, 1100, "Onboarding flow marked Verified Restyling and Ready for Dev"),
            caption: {
              strong: "Every flow carried a status.",
              text: "The rebrand shipped flow by flow, verified before it reached developers.",
            },
          },
        ],
      },
      {
        tag: "Product",
        title: "Moderation status should read at a glance and never feel like punishment",
        terms: [
          { term: "Context", description: "Every post goes through AI moderation before it's live. For a 13-year-old, the status banner is the only window into that process. A tense one makes posting feel like being judged." },
          { term: "Options", description: "A dark banner: high contrast, but heavy in a calm feed, and all states look alike · a neutral surface: calm, but still indistinguishable · a surface tinted by state, built from semantic tokens." },
          { term: "Choice", description: "Tint by meaning. \"Needs revision\" uses a warm neutral instead of red, and the copy says \"needs revision,\" not \"rejected,\" with a direct Edit Post action." },
          { term: "Trade-off we accepted", emphasis: true, description: "Extra surface tokens in the system, and a softer warning state than a classic red error." },
          { term: "Outcome", description: "One pattern reused wherever users create content: posts, profile photos during onboarding, and chat messages." },
        ],
        after: [
          {
            type: "figure",
            image: image("moderation-banner.webp", 1800, 1160, "Three versions of the post moderation banner: dark and neutral crossed out, tinted chosen"),
            caption: {
              strong: "Dark shouted, neutral whispered.",
              text: "Tinting by meaning lets the state speak before the words do.",
            },
          },
        ],
      },
      {
        tag: "Trust",
        title: "Age verification where every dead end still leaves a way back",
        terms: [
          { term: "Context", description: "Age checks run through K-ID, a third-party service, with a face scan and parental approval where the law requires it. Handoffs between two systems are where users get lost." },
          { term: "Choice", description: "I designed the full journey across both sides, including the unhappy paths: a mismatch between stated age and scan leads to an appeal through support; parents approve by QR code or email; a child under 13 is told \"Come back when you're 13, we'll be excited to welcome you!\"" },
          { term: "Trade-off we accepted", emphasis: true, description: "More screens in onboarding, the place where every extra step costs sign-ups." },
          { term: "Outcome", description: "K-ID verification shipped in v1.8." },
        ],
        after: [
          {
            type: "figure",
            image: image("kid-flow.webp", 1735, 1268, "Age verification flow: date of birth, K-ID face scan, parent approval, mismatch and under-age screens"),
            caption: {
              strong: "Even \"no\" is an invitation.",
              text: "Each outcome of the age check has a next step: continue, ask a parent, appeal, or come back later.",
            },
          },
        ],
      },
      {
        tag: "Safety by design",
        title: "Deliberate friction and private defaults",
        terms: [
          { term: "Context", description: "One-tap follows and public-by-default posting are what make other platforms grow fast, and what make strangers' DMs possible." },
          { term: "Choice", description: "Connecting asks \"How do you know each other?\" and offers an icebreaker. Affirmations default to \"Only me.\" Notifications expire instead of piling up. Feed settings can't be emptied: at least one content type stays on." },
          { term: "Trade-off we accepted", emphasis: true, description: "Slower network growth. We chose to make connecting slower in exchange for knowing who you're talking to." },
          { term: "Outcome", description: "The product later went further in the same direction: private accounts by default for under-16s (v1.7)." },
        ],
        after: [
          {
            type: "pair",
            images: [
              image("connect.webp", 1175, 815, "Connect flow asking how two users know each other, then an icebreaker question"),
              image("notifications.webp", 1800, 1248, "Notifications screen annotated with how long each notification stays"),
            ],
            caption: {
              strong: "Friction where it protects, calm where it doesn't.",
              text: "First: a connection needs context before it happens. Second: every notification type has a lifespan, so nothing nags forever.",
            },
          },
        ],
      },
    ],
  },
  solution: {
    id: "solution",
    badge: "07 Solution",
    title: "From sign-up to first post, every step answers \"am I safe here?\"",
    intro: "The final product covers onboarding with verification, a personalised feed, posts with text, photo carousels, audio and affirmations, chat, profiles and notifications. All of it was built on one token system and one set of patterns.",
    gallery: [
      {
        type: "figure",
        wide: true,
        image: image("app-overview.webp", 2000, 1286, "Welcome screen, feed, messages and own profile side by side"),
      },
      {
        type: "figure",
        wide: true,
        image: image("feed-personalisation.webp", 2000, 1286, "App screens around the \"Your feed, your rules\" intro: posting, comments, messages and feed personalisation"),
        caption: { strong: "Your feed, your rules.", text: "Themes and content types replace an opaque algorithm. The store listing later used this as its headline." },
      },
      {
        type: "figure",
        wide: true,
        image: image("audio.webp", 2000, 1286, "Recording a voice post, the post under review in the feed, and feed personalisation"),
        caption: { strong: "Voice notes as posts.", text: "Recorded live, previewed before posting, moderated like everything else." },
      },
      {
        type: "figure",
        wide: true,
        image: image("affirmation.webp", 2000, 1286, "Daily affirmation reminders, choosing how to create one, writing it with its visibility options, and a generated affirmation"),
        caption: { strong: "Different defaults for different vulnerability.", text: "Affirmations start as \"Only me\"; sharing is a choice." },
      },
    ],
    closing: {
      type: "pair",
      images: [
        image("icons.webp", 1314, 1140, "Illustrative icon set in semantic tints"),
        image("profile.webp", 1584, 1374, "Another user's profile, own profile, and an empty profile prompting bio and interests"),
      ],
      caption: {
        strong: "One visual language.",
        text: "Illustrative icons use the same semantic tints as the banners. Profiles show interests, never follower counts, and an empty profile guides you to fill it in.",
      },
    },
  },
  reality: {
    id: "reality-check",
    badge: "08 Reality check",
    title: "My budget ended at beta, and the beta became the release",
    paragraphs: [
      "Development was cut as hard as design, and the build drifted from the designs in places. My contract ended at beta, while implementation was still catching up. After that, the only voice design had was what I'd left behind: the token system, verified flows and annotated edge cases.",
      "The chat shows the cost. The third-party SDK saved weeks of development, but it broke parity exactly where teens notice: a single emoji rendered small, and a photo couldn't carry a caption. The founder caught both in beta. An SDK is a design decision too, and its limits belong on the parity checklist before it's chosen.",
    ],
  },
  impact: {
    id: "impact",
    badge: "09 Impact",
    title: "Shipped, and it feels the way we meant it to",
    image: image("appstore-review.webp", 1206, 1200, "App Store rating and a review praising the app's sense of safety"),
    quote: "\"I really like the sense of safety this app gives me. It feels like a cozy and comfortable space to chat with friends.\"",
    source: "App Store review, January 2026",
    points: [
      "Idea to beta in 6 months, every epic designed, brand replaced mid-build.",
      "The beta I designed shipped as the public release on 1 December 2025, and the product has since reached v1.12.",
      "Features from the original scope kept shipping after launch: sharing, age verification, the Mentor badge.",
      "The store tagline is built around the feed I designed: \"Choose what you want to see, not what an algorithm decides.\"",
    ],
    links: [
      { label: "See Tribela on the App Store", href: "https://apps.apple.com/ge/app/tribela-social-reimagined/id6743228772" },
      { label: "Read the agency's case study", href: "https://emerline.com/portfolio/mobile-social-platform-with-ai-assisted-moderation" },
    ],
  },
  reflection: {
    id: "reflection",
    badge: "10 Reflection",
    title: "Design has to survive without its designer",
    text: "A tiny design budget stayed honest because of one rule: parity first, kindness second, polish last. The part I'd change is the end. Design and development were budgeted separately and both were cut, so nobody owned the gap between them. Next time I'd put design QA into the estimate through release, not just through handoff. A cheap design built wrong costs more than an expensive one built right.",
  },
  footer: {
    thanks: "Thanks to the founder of Tribela for the trust, and to our iOS developer and QA engineer, who carried this with me.",
    signature: "Tribela · 2025 · Product design by Yuliya Babkina",
  },
};

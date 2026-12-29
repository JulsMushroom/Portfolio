// Telecom case study copy. Used verbatim: do not shorten or rewrite here
// without the designer. No client name, country or city anywhere.

import type { CaseImage, CaseStudy } from "@/features/case-study/ui/types";

/** Without a pixel size the file has not been delivered yet: nothing is rendered. */
const image = (file: string, alt: string, size?: readonly [width: number, height: number]): CaseImage | undefined =>
  size && { file, alt, width: size[0], height: size[1] };

export const telecom = {
  documentTitle: "Telecom customer service suite — Yuliya Babkina",
  imageBase: "/case-studies/telecom",
  back: { label: "Back to work", href: "/#work" },
  hero: {
    eyebrow: "Case study · B2B · Telecom",
    title: "A payment tool reps could finally understand",
    lead: "Redesigning the legacy tools of a telecom customer service suite, one application at a time, so representatives can work faster and with less effort",
    meta: [
      { term: "Role", description: "UI/UX Designer, part of a design team" },
      { term: "Timeline", description: "Mar 2021 – Jan 2022" },
      { term: "Platform", description: "Internal web apps" },
    ],
    image: image("hero.webp", "Payment arrangement screen shown in a primary brand and a sub-brand", [1978, 2000]),
  },
  highlights: [
    { icon: "speed", figure: "30%", text: "faster setup of payment arrangements, as reported by the product owner after comparing call length with the old and new solution" },
    { icon: "replaced", figure: "2 legacy apps", text: "fully replaced with new ones\nNo Windows 98 UX in these flows anymore, which helped speed up operations and onboarding" },
  ] satisfies CaseStudy["impactStrip"],
  context: {
    id: "context",
    badge: "01",
    title: "Context",
    paragraphs: [
      "A large telecom company with several brands ran its customer service on a huge enterprise platform: many standalone applications, a lot of them legacy tools that looked like Windows 98. Representatives worked in them with customers.",
      "Our outsourced team of 10 designers renewed the platform one app at a time, in parallel, with several product owners. Technical legacy and tangled connections between applications limited what design could change.",
    ],
  },
  problem: {
    id: "old-tool",
    badge: "02",
    title: "An old tool became critical",
    paragraphs: [
      "Promise to Pay lets a customer pay later. It used to be a moderately used service. During COVID many people were in financial trouble, and requests rose sharply.",
      "The tool behind it was a window the size of a modal, packed with cryptic abbreviations. Reps had to learn how to use it, it took a lot of mental effort, and setting up one payment arrangement over the phone took far too long.",
    ],
  },
  discovery: {
    id: "understanding",
    badge: "03",
    title: "Understanding it without access",
    paragraphs: [
      "I took on this task. It started with video calls with the product owner and the head of one of the departments that handle deferred payments.",
      "We couldn't open the real application: we only saw it on calls and in separate screenshots. Three or four of us pieced together its flows and logic, decoded what was on screen, role-played the scenarios and worked out what a rep needs to see first.",
    ],
  },
  redesign: {
    id: "redesign",
    badge: "04",
    title: "Redesign and testing",
    paragraphs: [
      "We redesigned the tool from the ground up, around what reps need to see and in what order, and reviewed the first mockups.",
      "Then we ran a small usability test over video with 3–5 representatives. They completed tasks, such as setting up installments for a given period, and described what they saw on screen. The new design was mostly clear to them, and we made a couple of small iterations.",
    ],
    image: image("promise-to-pay.webp", "Promise to Pay page with account details, payment history and an installment plan", [2000, 1104]),
    caption: "The redesigned Promise to Pay page.",
  },
  designSystem: {
    id: "design-system",
    badge: "05",
    title: "Working within a strict design system",
    paragraphs: [
      "A separate team of 10 owned the design system. It was tightly regulated: we couldn't add custom pieces, and a new component needed a very strong case.",
      "The platform served three brands, and I worked with two. We drew every screen in both, mostly by hand, in Sketch and Abstract. One brand's typography differed and could take more space, so we checked that content which fit in one also fit in the other.",
    ],
    image: image("unbilled-usage.webp", "Unbilled Usage screens in two brands with the same structure", [2000, 1250]),
    caption: "The same screens in two brands.",
  },
  results: {
    id: "results",
    badge: "06",
    title: "Results",
    paragraphs: [
      "Setting up a payment arrangement became 30% faster. The product owner reported this figure, based on the client's statistics on call length for this task.",
      "Promise to Pay and a second app, Unbilled Usage, fully replaced their legacy versions and are closely integrated into the new system. Reps spend less time switching between applications. The client gave the team positive feedback.",
    ],
  },
};

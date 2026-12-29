// Portfolio pieces shared by the home grid and the case-study screen.
// Facts come from the CV (src/data/cv.ts) and the Tribela case study. Titles for
// client work are descriptive, as in the CV.

import { editorialCases } from "@/data/cases";

export type ProjectCategory = "Design Systems" | "Branding" | "Web Design" | "Mobile Apps";

export const projectCategories: ProjectCategory[] = ["Design Systems", "Branding", "Web Design", "Mobile Apps"];

export type Project = {
  id: string;
  title: string;
  industry: string;
  impact: string;
  categories: ProjectCategory[];
  thumbnail: { src: string; alt: string; width: number; height: number; board?: boolean };
  /** Under NDA. */
  locked?: boolean;
};

export const projects: Project[] = [
  {
    id: "supplier-onboarding",
    title: "Supplier onboarding platform",
    industry: "B2B SaaS",
    impact: "A web app for inviting suppliers, tracking their documents and contracts, and flagging what needs action.",
    categories: ["Web Design"],
    thumbnail: {
      src: "/images/work/supplier-onboarding.webp",
      alt: "Supplier onboarding table with statuses, and an action-required panel for expiring documents",
      width: 2000,
      height: 1661,
    },
  },
  {
    id: "tribela",
    title: "Social network for youth",
    industry: "Social media",
    impact: "Took a safety-first teen app from first flow to the App Store as its sole designer.",
    categories: ["Mobile Apps", "Branding"],
    thumbnail: {
      src: "/images/work/tribela.webp",
      alt: "Tribela profile, discussion thread and post cards",
      width: 4,
      height: 3,
    },
  },
  {
    id: "wellness",
    title: "Wellness & nutrition app",
    industry: "Health & retail",
    impact: "Rebranded and re-platformed an app that personalises supplements and wellness products.",
    categories: ["Mobile Apps", "Branding"],
    thumbnail: {
      src: "/images/work/wellness.webp",
      alt: "Wellness app home screen with a biological age score, habit goals and wellness scores",
      width: 1491,
      height: 2000,
    },
  },
  {
    id: "password-manager",
    title: "Password manager website",
    industry: "Cybersecurity",
    impact: "Refreshed the brand on the web, with a focus on conversion and fewer drop-offs.",
    categories: ["Web Design", "Branding"],
    thumbnail: {
      src: "/images/work/password.webp",
      alt: "Password manager website on a laptop, below icons for the vault and sign-in methods",
      width: 1956,
      height: 2000,
    },
  },
  {
    id: "telecom",
    title: "Telecom customer service suite",
    industry: "Telecom",
    impact: "Restructured and visually renewed the legacy tools customer service agents work in.",
    categories: ["Web Design"],
    thumbnail: {
      src: "/images/work/telecom.webp",
      alt: "The same payment arrangement screen in a primary brand and a sub-brand, with installment cards",
      width: 1978,
      height: 2000,
    },
  },
  {
    id: "supply-chain",
    title: "Supply chain risk control tower",
    industry: "Food supply chain",
    impact: "A web platform for tracking supply risks across ingredients, suppliers and locations.",
    categories: ["Web Design"],
    thumbnail: {
      src: "/images/work/supply-chain.webp",
      alt: "Risk dashboards with alert timelines, ingredient and supplier maps, and risk counts by product",
      width: 1984,
      height: 2000,
    },
  },
  {
    id: "insurance-app",
    title: "Insurance mobile app",
    industry: "Insurance",
    impact: "Redesigned the iOS and Android app to new brand guidelines.",
    categories: ["Mobile Apps", "Branding"],
    thumbnail: {
      src: "/images/work/insurance.webp",
      alt: "Insurance app home screen with cover types, and a policy screen with support options",
      width: 1911,
      height: 2000,
    },
  },
  {
    id: "aibolit",
    title: "Aibolit",
    industry: "Healthcare",
    impact: "A mobile app for finding doctors, booking clinic visits and keeping a patient card.",
    categories: ["Mobile Apps"],
    thumbnail: {
      src: "/images/work/aibolit.webp",
      alt: "Aibolit home screen with upcoming visits, and a doctor profile with visit history",
      width: 1409,
      height: 2000,
    },
  },
];

/** An editorial case study as a project card, so it looks like every other one. */
export const toProject = (study: (typeof editorialCases)[number]): Project => ({
  id: study.slug,
  title: study.title,
  categories: [...study.categories],
  locked: study.protected,
  ...study.card,
});

/** Everything in the portfolio, full case studies first. */
export const allWork: Project[] = [...editorialCases.map(toProject), ...projects];

/** What to offer under a case study. */
export const otherWork = (current: string, work: Project[] = allWork) => work.filter((p) => p.id !== current).slice(0, 3);

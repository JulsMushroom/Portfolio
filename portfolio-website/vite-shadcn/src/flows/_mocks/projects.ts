// Portfolio pieces shared by the home grid and the case-study screen.
// Facts come from the CV (src/data/cv.ts) and the Tribela case study. Titles for
// client work are descriptive, as in the CV.

export type ProjectCategory = "Branding" | "Web Design" | "Mobile Apps";

export const projectCategories: ProjectCategory[] = ["Branding", "Web Design", "Mobile Apps"];

export type Project = {
  id: string;
  title: string;
  industry: string;
  impact: string;
  categories: ProjectCategory[];
  thumbnail: { src: string; alt: string; width: number; height: number };
};

export const projects: Project[] = [
  {
    id: "tribela",
    title: "Tribela",
    industry: "Social networking",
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
    thumbnail: { src: "/images/work/wellness.svg", alt: "", width: 800, height: 1000 },
  },
  {
    id: "password-manager",
    title: "Password manager website",
    industry: "Cybersecurity",
    impact: "Refreshed the brand on the web, with a focus on conversion and fewer drop-offs.",
    categories: ["Web Design", "Branding"],
    thumbnail: { src: "/images/work/password.svg", alt: "", width: 800, height: 600 },
  },
  {
    id: "cloud-website",
    title: "Cloud software website",
    industry: "Cloud services",
    impact: "Led design of a B2B site migration, delivered within fixed time and budget.",
    categories: ["Web Design"],
    thumbnail: { src: "/images/work/cloud.svg", alt: "", width: 800, height: 800 },
  },
  {
    id: "insurance-app",
    title: "Insurance mobile app",
    industry: "Insurance",
    impact: "Redesigned the iOS and Android app to new brand guidelines.",
    categories: ["Mobile Apps", "Branding"],
    thumbnail: { src: "/images/work/insurance.svg", alt: "", width: 800, height: 600 },
  },
  {
    id: "virtual-kitchen",
    title: "Virtual kitchen ordering",
    industry: "Food service",
    impact: "Designed and built a B2B website with online ordering in Webflow.",
    categories: ["Web Design"],
    thumbnail: { src: "/images/work/kitchen.svg", alt: "", width: 800, height: 1000 },
  },
];

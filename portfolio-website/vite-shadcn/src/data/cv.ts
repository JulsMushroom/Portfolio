// src/data/cv.ts
//
// The ONLY source of CV content for the /cv page, its JSON-LD, cv.md and
// llms.txt. Never hard-code CV text in components.
//
// `cvPrivate` is a separate export on purpose: nothing on the web imports it,
// so it is tree-shaken out of the bundle. The phone number lives only in the
// downloadable PDF/DOCX.

import type { Cv, CvPrivate } from "./cv.types.ts";

export const cv: Cv = {
  name: "Yuliya Babkina",
  title: "Product Designer (UX/UI)",
  location: { city: "Tbilisi", country: "Georgia", countryCode: "GE", note: "Remote" },
  email: "yuliya.babkina.UXD@gmail.com",
  linkedin: "https://www.linkedin.com/in/yuliya-babkina",
  updated: "2026-11",
  summary:
    "Product Designer with 7+ years of experience designing B2B SaaS platforms, enterprise systems, mobile apps and marketing websites across InsurTech, FinTech, healthcare, telecom, cybersecurity and cloud services. Owns the design process end to end, from research and information architecture to prototyping, design systems and delivery QA. Brings design into roadmap planning and product decisions, and turns complex role-based workflows into clear, consistent experiences.",
  files: {
    pdf: { href: "/cv/Yuliya_Babkina_Product_Designer_CV.pdf", pages: 2 },
    docx: { href: "/cv/Yuliya_Babkina_Product_Designer_CV.docx" },
  },
  skills: [
    {
      label: "Product & UX",
      items: [
        "Product Design", "UX Design", "UI Design", "Interaction Design", "Information Architecture",
        "User Flows", "Wireframing", "Prototyping", "Journey Mapping", "Content Design",
        "Accessibility", "Design Thinking", "UX Audits", "Heuristic Evaluation",
      ],
    },
    {
      label: "Research",
      items: [
        "User Interviews", "Moderated & Unmoderated Usability Testing", "Field Research",
        "Guerrilla Testing", "Desk Research", "Competitor Analysis", "Product Analytics",
      ],
    },
    {
      label: "Systems & Delivery",
      items: [
        "Design Systems", "Component Libraries", "Design Tokens", "Enterprise UX", "Role-Based Access",
        "DesignOps", "Design QA", "Stakeholder Management", "Agile / Scrum",
      ],
    },
    {
      label: "Tools",
      items: [
        "Figma", "FigJam", "Miro", "Sketch", "Abstract", "InVision", "Webflow",
        "Adobe Experience Manager (AEM)", "UserTesting", "Firebase Analytics", "Jira", "Confluence",
        "Monday.com",
      ],
    },
    {
      label: "AI",
      items: [
        "Claude Code (coded prototypes, data analysis)",
        "ChatGPT (UX copy, transcription, visual assets)",
      ],
    },
  ],
  experience: [
    {
      role: "UX/UI Designer",
      company: "LeverX (Emerline)",
      location: "Remote",
      period: { start: "2025-02", end: null },
      projects: [
        {
          name: "Swiss InsurTech & FinTech B2B SaaS platform",
          period: { start: "2025-09", end: null },
          context:
            "Platform that digitises end-to-end claim and service-order processes for insurance, property management and healthcare, connecting institutional clients with external service providers through a configurable, role-based system.",
          bullets: [
            "Own the design process and design vision for core work order management areas, resolving complexity caused by multiple roles, third-party involvement and market-specific configurations.",
            "Established design as a strategic function: design now takes part in roadmap planning and product decisions, and user research feeds directly into prioritisation.",
            "Led an MVP feature that introduced a new user role, from research and requirements analysis to wireframes, prototypes and early usability testing.",
            "Simplified complex multi-step flows for different user roles, translating technical requirements into consistent, pattern-based solutions with accessibility improvements.",
            "Evolve and maintain the design system, facilitate design critique sessions and direct the work of another product designer.",
            "Own design quality and stakeholder communication, reducing the Product Owner's design-related operational load.",
          ],
        },
        {
          name: "iOS social media app for teens (startup MVP)",
          period: { start: "2025-02", end: null },
          context:
            "Next-generation social platform focused on well-being, authenticity, safety and user control.",
          bullets: [
            "Led UX/UI end to end through the MVP phase, from refining requirements with the founder to user flows, wireframes, interactive prototypes and high-fidelity UI.",
            "Presented design options and trade-offs based on value and feasibility; validated scope and effort with developers to fit MVP time and budget constraints.",
            "Redesigned the app's visual language with a brand designer during the startup's rebrand, following Apple Human Interface Guidelines.",
          ],
        },
      ],
    },
    {
      role: "UI/UX Designer",
      company: "EPAM Systems",
      period: { start: "2019-05", end: "2025-02" },
      projects: [
        {
          name: "Personalised wellness & nutrition mobile app (retail)",
          period: { start: "2024-01", end: "2024-12" },
          context:
            "Rebranding and re-platforming of a wellness app on Dacadoo and Shopify, letting customers personalise supplements and wellness products.",
          bullets: [
            "Translated complex business requirements into user-friendly flows, wireframes, interactive prototypes and UI.",
            "Iterated with stakeholders and developers to balance usability, feasibility and integration with existing systems.",
          ],
        },
        {
          name: "B2B marketing website for a global cloud software company",
          period: { start: "2024-06", end: "2024-09" },
          context: "Migration to Adobe Experience Manager (AEM) Cloud within fixed time and budget.",
          bullets: [
            "Led the end-to-end design process; ran a heuristic usability evaluation and delivered a findings report, using cost-effective research methods under strict time and budget.",
            "Redesigned key user flows to reduce drop-off and improve conversion; built a component library and style guide.",
          ],
        },
        {
          name: "Marketing website for a password management service (cybersecurity)",
          period: { start: "2023-08", end: "2024-01" },
          context: "Brand refresh focused on conversion, drop-off reduction and usability.",
          bullets: [
            "Partnered with an external brand agency; designed mockups, interactive prototypes, icons, illustrations and animations.",
            "Ran unmoderated usability testing on UserTesting; set up design guidelines and documentation and performed visual QA.",
          ],
        },
        {
          name: "Enterprise customer service suite for a major Canadian telecom provider",
          period: { start: "2021-03", end: "2022-01" },
          context:
            "Visual renovation and UX restructuring of legacy internal applications used by customer service agents.",
          bullets: [
            "Decomposed complex legacy interfaces and flows and redesigned them application by application to reduce agent workload.",
            "Gathered requirements and presented solutions to multiple product owners; produced wireframes, concepts and prototypes.",
          ],
        },
        {
          name: "Medical information system for clinics (web app)",
          period: { start: "2020-03", end: "2021-03" },
          bullets: [
            "Conducted field studies at medical centres, interviews and usability testing to accelerate MVP coverage and retire a costly legacy version.",
            "Designed core features and integrations with external services, from wireframes to high-fidelity mockups.",
          ],
        },
        {
          name: "Health insurance mobile app for patients",
          period: { start: "2019-05", end: "2020-03" },
          bullets: [
            "Developed hypotheses and ran user interviews plus moderated, guerrilla and hallway testing to adapt the app for users without corporate insurance.",
            "Used Firebase Analytics to inform concepts, wireframes and prototypes.",
          ],
        },
      ],
      otherProjects: [
        {
          name: "Logistics platform",
          period: { start: "2022-11", end: "2023-06" },
          description: "End-to-end design; migrated the team from Sketch and Abstract to Figma.",
        },
        {
          name: "Pro bono EdTech platform for children with special needs",
          period: { start: "2023-06", end: "2023-08" },
          description: "Redesign for teachers, students, parents.",
        },
        {
          name: "Virtual kitchen platform",
          period: { start: "2022-06", end: "2022-09" },
          description: "B2B website and online ordering, designed and built in Webflow.",
        },
        {
          name: "Insurance mobile app",
          period: { start: "2022-03", end: "2022-06" },
          description: "iOS and Android redesign to new brand guidelines, visual QA.",
        },
      ],
    },
  ],
  certifications: [
    { name: "Innovate with Design Thinking: Your Shortcut to Results" },
    { name: "UX Research" },
  ],
  languages: [{ name: "English", level: "Advanced" }],
};

export const cvPrivate: CvPrivate = { phone: "+995 599 686 111" };

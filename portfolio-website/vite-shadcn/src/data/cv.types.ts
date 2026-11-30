// src/data/cv.types.ts
//
// Shape of the CV content in cv.ts. Kept in plain, erasable TypeScript (no
// enums, no path aliases) so Node can import cv.ts directly in the build
// scripts that generate cv.md and llms.txt.

/** "YYYY" or "YYYY-MM". Used verbatim in <time dateTime>. */
export type CvDate = string;

/** `end: null` means "Present". */
export type CvPeriod = { start: CvDate; end: CvDate | null };

export type CvProject = {
  name: string;
  period?: CvPeriod;
  /** One line of context shown in muted italics under the name. */
  context?: string;
  bullets: string[];
};

export type CvOtherProject = {
  name: string;
  period?: CvPeriod;
  description: string;
};

export type CvJob = {
  role: string;
  company: string;
  location?: string;
  period: CvPeriod;
  projects: CvProject[];
  otherProjects?: CvOtherProject[];
};

export type CvFile = {
  /** Public URL, e.g. /cv/Yuliya_Babkina_Product_Designer_CV.pdf */
  href: string;
  pages?: number;
};

export type Cv = {
  name: string;
  title: string;
  location: { city: string; country: string; countryCode: string; note?: string };
  email: string;
  linkedin: string;
  /** "YYYY-MM" — shown as "Updated Nov 2026". */
  updated: CvDate;
  summary: string;
  files: { pdf: CvFile; docx: CvFile };
  skills: { label: string; items: string[] }[];
  experience: CvJob[];
  /** Optional. Rendered as an "Education" section only when present. */
  education?: { institution: string; degree?: string; period?: CvPeriod }[];
  certifications: { name: string; issuer?: string; date?: CvDate }[];
  languages: { name: string; level: string }[];
};

/**
 * Contact details that must reach the downloadable files only — never the web
 * page, the JSON-LD or the Markdown export. cv.ts exports this separately from
 * `cv` so the production bundle can tree-shake it away.
 */
export type CvPrivate = { phone: string };

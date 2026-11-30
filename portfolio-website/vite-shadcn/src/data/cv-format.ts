// src/data/cv-format.ts
//
// Pure helpers shared by the page, the head/JSON-LD builder and the Node
// scripts (cv.md, llms.txt). No imports from the app, no path aliases.

import type { CvDate, CvPeriod } from "./cv.types.ts";

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

/** "2025-02" -> "Feb 2025"; "2025" -> "2025". Deterministic (no Intl/timezone). */
export function formatDate(d: CvDate): string {
  const [year, month] = d.split("-");
  const m = month ? MONTHS[Number(month) - 1] : undefined;
  return m ? `${m} ${year}` : year;
}

/** "Feb 2025 – Present" as plain text (for Markdown / meta). */
export function formatPeriod(p: CvPeriod): string {
  return `${formatDate(p.start)} – ${p.end ? formatDate(p.end) : "Present"}`;
}

/** "/cv/Name.pdf" -> "Name.pdf" (the `download` attribute value). */
export function fileNameFromHref(href: string): string {
  return href.split("/").pop() ?? href;
}

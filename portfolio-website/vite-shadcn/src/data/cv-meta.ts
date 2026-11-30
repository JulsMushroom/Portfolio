// src/data/cv-meta.ts
//
// Everything machine-readable about the CV page, built from cv.ts only:
// <title>, description, canonical, Open Graph and the schema.org JSON-LD.
// Used by the React page (client) and by the prerender (static HTML head).

import type { Cv } from "./cv.types.ts";
import { CV_PATH, SITE_URL } from "./site.ts";

export type CvMeta = {
  title: string;
  description: string;
  canonical: string;
  siteName: string;
  jsonLd: Record<string, unknown>;
};

/** First ~155 chars of the summary, cut at a word boundary. */
function toDescription(summary: string, max = 155): string {
  if (summary.length <= max) return summary;
  const cut = summary.slice(0, max).replace(/\s+\S*$/, "");
  return `${cut}…`;
}

export function buildCvMeta(cv: Cv, siteUrl: string = SITE_URL): CvMeta {
  const canonical = `${siteUrl}${CV_PATH}`;
  const current = cv.experience.find((j) => j.period.end === null) ?? cv.experience[0];

  const person: Record<string, unknown> = {
    "@type": "Person",
    name: cv.name,
    jobTitle: cv.title,
    email: cv.email,
    url: siteUrl,
    sameAs: [cv.linkedin],
    address: {
      "@type": "PostalAddress",
      addressLocality: cv.location.city,
      addressCountry: cv.location.countryCode,
    },
    knowsAbout: cv.skills.flatMap((g) => g.items),
    hasOccupation: { "@type": "Occupation", name: cv.title },
  };
  if (current) person.worksFor = { "@type": "Organization", name: current.company };
  if (cv.education?.length) {
    person.alumniOf = cv.education.map((e) => ({
      "@type": "EducationalOrganization",
      name: e.institution,
    }));
  }

  return {
    title: `${cv.name} – ${cv.title} – CV`,
    description: toDescription(cv.summary),
    canonical,
    siteName: cv.name,
    jsonLd: {
      "@context": "https://schema.org",
      "@type": "ProfilePage",
      url: canonical,
      name: `${cv.name} – CV`,
      dateModified: cv.updated,
      mainEntity: person,
    },
  };
}

/** JSON for a <script type="application/ld+json">; "<" escaped so it cannot close the tag. */
export function serializeJsonLd(jsonLd: Record<string, unknown>): string {
  return JSON.stringify(jsonLd).replace(/</g, "\\u003c");
}

const esc = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

/** The same tags as an HTML string, for the prerendered <head>. Each carries
 *  data-prerender so the live React page can swap them for its own (see
 *  useAdoptPrerenderedHead), instead of leaving duplicates. */
export function renderCvHeadHtml(m: CvMeta): string {
  return [
    `<title data-prerender>${esc(m.title)}</title>`,
    `<meta data-prerender name="description" content="${esc(m.description)}" />`,
    `<link data-prerender rel="canonical" href="${esc(m.canonical)}" />`,
    `<meta data-prerender property="og:type" content="profile" />`,
    `<meta data-prerender property="og:title" content="${esc(m.title)}" />`,
    `<meta data-prerender property="og:description" content="${esc(m.description)}" />`,
    `<meta data-prerender property="og:url" content="${esc(m.canonical)}" />`,
    `<meta data-prerender property="og:site_name" content="${esc(m.siteName)}" />`,
    `<meta data-prerender name="twitter:card" content="summary" />`,
    `<script data-prerender type="application/ld+json">${serializeJsonLd(m.jsonLd)}</script>`,
  ].join("\n    ");
}

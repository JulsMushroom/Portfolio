// scripts/generate-cv-md.mjs
//
// Generates the plain-Markdown export of the CV and llms.txt from
// src/data/cv.ts (Node strips the types natively). The phone number
// (`cvPrivate`) is never imported here.
//   public/cv/<name>.md   – the CV
//   public/llms.txt       – index for AI agents linking the CV files
import { writeFileSync, mkdirSync } from "node:fs";
import path from "node:path";
import { cv } from "../src/data/cv.ts";
import { fileNameFromHref, formatDate, formatPeriod } from "../src/data/cv-format.ts";
import { CV_PATH, SITE_URL } from "../src/data/site.ts";

const L = [];
const period = (p) => (p ? formatPeriod(p) : "");

L.push(`# ${cv.name}`, "", cv.title, "");
L.push(
  `- Location: ${cv.location.city}, ${cv.location.country}${cv.location.note ? ` (${cv.location.note})` : ""}`,
  `- Email: ${cv.email}`,
  `- LinkedIn: ${cv.linkedin}`,
  `- Updated: ${formatDate(cv.updated)}`,
  ""
);
L.push("## Summary", "", cv.summary, "");
L.push("## Skills", "");
for (const g of cv.skills) L.push(`- **${g.label}:** ${g.items.join(", ")}`);
L.push("", "## Experience", "");
for (const job of cv.experience) {
  L.push(`### ${job.role}, ${job.company}`, "", `${period(job.period)}${job.location ? ` | ${job.location}` : ""}`, "");
  for (const p of job.projects) {
    L.push(`#### ${p.name}${p.period ? ` (${period(p.period)})` : ""}`, "");
    if (p.context) L.push(`*${p.context}*`, "");
    for (const b of p.bullets) L.push(`- ${b}`);
    L.push("");
  }
  if (job.otherProjects?.length) {
    L.push("#### Other projects", "");
    for (const o of job.otherProjects) {
      L.push(`- **${o.name}**${o.period ? ` (${period(o.period)})` : ""}: ${o.description}`);
    }
    L.push("");
  }
}
if (cv.education?.length) {
  L.push("## Education", "");
  for (const e of cv.education) {
    L.push(`- ${[e.degree, e.institution].filter(Boolean).join(", ")}${e.period ? ` (${period(e.period)})` : ""}`);
  }
  L.push("");
}
L.push("## Certifications", "");
for (const c of cv.certifications) L.push(`- ${c.name}${c.issuer ? `, ${c.issuer}` : ""}${c.date ? ` (${formatDate(c.date)})` : ""}`);
L.push("", "## Languages", "");
for (const l of cv.languages) L.push(`- ${l.name} – ${l.level}`);
L.push("");

const mdName = fileNameFromHref(cv.files.pdf.href).replace(/\.pdf$/i, ".md");
const dir = path.resolve("public/cv");
mkdirSync(dir, { recursive: true });
writeFileSync(path.join(dir, mdName), L.join("\n"));

const base = `${SITE_URL}${CV_PATH}`;
const llms = [
  `# ${cv.name}`,
  "",
  `> ${cv.title}. ${cv.summary}`,
  "",
  "## CV",
  "",
  `- [CV (web page)](${base}): the full CV as semantic HTML`,
  `- [CV (Markdown)](${SITE_URL}/cv/${mdName}): plain-text export, best for AI agents`,
  `- [CV (PDF)](${SITE_URL}${cv.files.pdf.href}): printable, ${cv.files.pdf.pages ?? ""} pages`.replace(",  pages", ""),
  `- [CV (DOCX)](${SITE_URL}${cv.files.docx.href}): editable Word version`,
  "",
].join("\n");
writeFileSync(path.resolve("public/llms.txt"), llms);

console.log(`generate-cv-md: wrote public/cv/${mdName} and public/llms.txt`);

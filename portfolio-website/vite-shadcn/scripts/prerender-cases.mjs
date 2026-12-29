// Runs after `vite build`. Writes dist/work/<slug>/index.html for each editorial
// case study: the SPA shell with that case's <head> (title, description,
// canonical, Open Graph). Only the head: the body stays behind the password
// gate and is rendered by the app.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import { designSystemCase } from "../src/data/cases/design-system.ts";
import { SITE_URL } from "../src/data/site.ts";

const root = process.cwd();
const template = readFileSync(path.join(root, "dist/index.html"), "utf8");
if (!/<title>[\s\S]*?<\/title>/.test(template)) throw new Error("prerender-cases: dist/index.html has no <title>.");
const defaultTitle = template.match(/<title>([\s\S]*?)<\/title>/)[1];
const esc = (s) => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

for (const study of [designSystemCase]) {
  const url = `${SITE_URL}/work/${study.slug}`;
  const title = `${study.title} — Yuliya Babkina`;
  const tags = [
    `<title data-prerender>${esc(title)}</title>`,
    `<meta data-prerender name="description" content="${esc(study.subtitle)}" />`,
    `<link data-prerender rel="canonical" href="${url}" />`,
    `<meta data-prerender property="og:type" content="article" />`,
    `<meta data-prerender property="og:title" content="${esc(study.title)}" />`,
    `<meta data-prerender property="og:description" content="${esc(study.subtitle)}" />`,
    `<meta data-prerender property="og:url" content="${url}" />`,
    study.cover && `<meta data-prerender property="og:image" content="${SITE_URL}${study.cover}" />`,
  ].filter(Boolean);

  const page = template
    .replace("<html ", `<html data-default-title="${esc(defaultTitle)}" `)
    .replace(/<title>[\s\S]*?<\/title>/, () => tags.join("\n    "));

  const dir = path.join(root, "dist/work", study.slug);
  mkdirSync(dir, { recursive: true });
  writeFileSync(path.join(dir, "index.html"), page);
  console.log(`prerender-cases: wrote dist/work/${study.slug}/index.html`);
}

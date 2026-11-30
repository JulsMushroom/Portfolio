// scripts/prerender-cv.mjs
//
// Runs after `vite build` and `vite build --ssr src/prerender/cv-entry.tsx
// --outDir dist-ssr`. Writes dist/cv/index.html: the built SPA shell with the
// CV rendered into #root and the CV <head> tags (title, description, canonical,
// Open Graph, JSON-LD) in place of the generic title. The browser then
// replaces it with the live React app.
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { pathToFileURL } from "node:url";
import path from "node:path";

const root = process.cwd();
const template = readFileSync(path.join(root, "dist/index.html"), "utf8");
const { renderCv } = await import(pathToFileURL(path.join(root, "dist-ssr/cv-entry.js")).href);
const { html, head } = renderCv();

if (!/<title>[\s\S]*?<\/title>/.test(template) || !template.includes('<div id="root"></div>')) {
  throw new Error("prerender-cv: dist/index.html no longer has the <title> / empty #root this script expects.");
}

// The SPA shell's own <title> is remembered on <html> so the app can restore it
// when the visitor navigates away from the CV.
const defaultTitle = template.match(/<title>([\s\S]*?)<\/title>/)[1];
const page = template
  .replace("<html ", `<html data-default-title="${defaultTitle.replace(/"/g, "&quot;")}" `)
  .replace(/<title>[\s\S]*?<\/title>/, head)
  .replace('<div id="root"></div>', `<div id="root">${html}</div>`);

mkdirSync(path.join(root, "dist/cv"), { recursive: true });
writeFileSync(path.join(root, "dist/cv/index.html"), page);

const { SITE_URL } = await import(pathToFileURL(path.join(root, "src/data/site.ts")).href);
if (SITE_URL.includes("REPLACE")) {
  console.warn(`\n⚠ prerender-cv: SITE_URL in src/data/site.ts is still a placeholder (${SITE_URL}). Canonical/OG/JSON-LD URLs are wrong until you set it.\n`);
}
console.log("prerender-cv: wrote dist/cv/index.html");

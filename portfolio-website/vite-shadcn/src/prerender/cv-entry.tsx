// src/prerender/cv-entry.tsx
//
// Build-time entry (vite build --ssr). Renders the CV to static HTML so
// crawlers and AI tools that do not run JavaScript still get the full content,
// the <head> tags and the JSON-LD. scripts/prerender-cv.mjs injects the result
// into dist/cv/index.html. Not part of the browser bundle.

import { renderToString } from "react-dom/server";
import { cv } from "@/data/cv";
import { buildCvMeta, renderCvHeadHtml } from "@/data/cv-meta";
import { CvDocument } from "@/shared/ui/cv-document";

export function renderCv() {
  return {
    html: renderToString(<CvDocument cv={cv} withHead={false} />),
    head: renderCvHeadHtml(buildCvMeta(cv)),
  };
}

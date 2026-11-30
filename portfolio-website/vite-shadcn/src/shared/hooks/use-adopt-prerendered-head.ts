// src/shared/hooks/use-adopt-prerendered-head.ts
//
// The prerendered /cv ships its <head> tags in static HTML (marked
// data-prerender) so crawlers see them without JavaScript. Once React takes
// over it renders the same tags itself, so this removes the static copies to
// avoid duplicates, and restores the site's default <title> when the visitor
// leaves the page. No-op when the page was not prerendered.

import { useEffect } from "react";

export function useAdoptPrerenderedHead() {
  useEffect(() => {
    document.head.querySelectorAll("[data-prerender]").forEach((node) => node.remove());
    return () => {
      const fallback = document.documentElement.dataset.defaultTitle;
      // Run after React has removed its own <title>.
      if (fallback) queueMicrotask(() => (document.title = fallback));
    };
  }, []);
}

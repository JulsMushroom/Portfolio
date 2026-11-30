// src/shared/hooks/use-scrolled-past.ts
//
// Presentational behaviour: tells you when the element behind `ref` has scrolled
// out of the top of the viewport (used to reveal the CV's slim sticky bar).
// Local UI state only. Does nothing during server rendering or without
// IntersectionObserver.

import { useEffect, useRef, useState } from "react";

export function useScrolledPast<T extends Element>() {
  const ref = useRef<T>(null);
  const [past, setPast] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(([entry]) => {
      setPast(!entry.isIntersecting && entry.boundingClientRect.bottom < 0);
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return [ref, past] as const;
}

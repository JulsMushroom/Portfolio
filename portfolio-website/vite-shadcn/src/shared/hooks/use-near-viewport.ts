// True once the element comes within `margin` of the viewport, and from then on.
// Lets an image start loading long before it is scrolled to.

import { useCallback, useRef, useState } from "react";

export function useNearViewport(margin = "1500px 0px") {
  const [near, setNear] = useState(() => typeof IntersectionObserver === "undefined");
  const observer = useRef<IntersectionObserver | null>(null);

  const ref = useCallback(
    (node: Element | null) => {
      observer.current?.disconnect();
      if (!node || typeof IntersectionObserver === "undefined") return;
      observer.current = new IntersectionObserver(
        ([entry]) => {
          if (!entry?.isIntersecting) return;
          setNear(true);
          observer.current?.disconnect();
        },
        { rootMargin: margin }
      );
      observer.current.observe(node);
    },
    [margin]
  );

  return [ref, near] as const;
}

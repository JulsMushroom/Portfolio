// Sets the tab title while a page is mounted and opens it at the top (the
// router keeps the previous page's scroll position).

import { useEffect } from "react";

export function usePageEntry(title: string) {
  useEffect(() => {
    const previous = document.title;
    document.title = title;
    window.scrollTo(0, 0);
    return () => {
      document.title = previous;
    };
  }, [title]);
}

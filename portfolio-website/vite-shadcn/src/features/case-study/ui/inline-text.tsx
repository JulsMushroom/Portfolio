// Renders `backticked` runs as inline code.

import { Fragment } from "react";
import { Badge } from "@/components/ui/badge";

export function inlineText(text: string) {
  return text.split("`").map((part, i) =>
    i % 2 ? (
      <Badge
        key={i}
        asChild
        variant="secondary"
        className="inline h-auto rounded-sm bg-card px-1 py-0.5 font-mono text-[0.9em] font-normal break-words whitespace-normal"
      >
        <code>{part}</code>
      </Badge>
    ) : (
      <Fragment key={i}>{part}</Fragment>
    )
  );
}

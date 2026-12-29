// An assertion headline (h2) with a link to itself.

import { LinkIcon } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Heading } from "@/shared/ui/typography";

type Props = { id: string; title: string; eyebrow?: string };

export function SectionHeading({ id, title, eyebrow }: Props) {
  return (
    <div className="flex flex-col items-start gap-4">
      {eyebrow && <Badge variant="secondary" aria-hidden>{eyebrow}</Badge>}
      <Heading level="articleSection" id={id} className="group/heading scroll-mt-[calc(var(--devbar-height)+2rem)]">
        {eyebrow && <span className="sr-only">{eyebrow}: </span>}
        {title}
        <Button asChild variant="ghost" size="icon-sm" className="ml-1 align-middle text-muted-foreground">
          <a href={`#${id}`} aria-label={`Link to section: ${title}`}>
            <LinkIcon aria-hidden />
          </a>
        </Button>
      </Heading>
    </div>
  );
}

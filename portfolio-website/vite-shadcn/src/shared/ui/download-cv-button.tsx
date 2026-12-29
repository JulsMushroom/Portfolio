// The hero "Download CV" button: a real <a download> styled as an outline Button.

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { cv } from "@/data/cv";

type Props = { href?: string; className?: string };

export function DownloadCvButton({ href = cv.files.pdf.href, className }: Props) {
  return (
    <Button
      asChild
      variant="outline"
      size="xl"
      className={cn("border-[1.5px] border-foreground bg-transparent", className)}
    >
      <a href={href} download>
        Download CV
      </a>
    </Button>
  );
}

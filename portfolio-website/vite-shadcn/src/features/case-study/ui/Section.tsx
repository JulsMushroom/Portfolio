// Page rhythm shared by every case study section: a full-width band holding one
// column, so text, cards, figures and tables share a left edge.

import type { LucideIcon } from "lucide-react";
import type { ReactNode } from "react";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { Heading, Text } from "@/shared/ui/typography";
import type { RichText, SectionMeta } from "./types";

export function Reading({ className, children }: { className?: string; children: ReactNode }) {
  return <div className={cn("mx-auto w-full max-w-3xl", className)}>{children}</div>;
}

/** Decorative icon in a tinted circle; the text next to it carries the meaning. */
export function IconCircle({ icon: Icon }: { icon: LucideIcon }) {
  return (
    <span className="flex size-12 shrink-0 items-center justify-center rounded-full bg-secondary text-secondary-foreground">
      <Icon className="size-6" aria-hidden />
    </span>
  );
}

type SectionProps = SectionMeta & {
  className?: string;
  badgeVariant?: "secondary" | "outline";
  children: ReactNode;
};

export function Section({ id, badge, title, className, badgeVariant = "secondary", children }: SectionProps) {
  return (
    <section aria-labelledby={id} className={cn("flex flex-col gap-8 px-6 py-12 lg:py-16", className)}>
      <Reading className="flex flex-col items-start gap-4">
        <Badge variant={badgeVariant}>{badge}</Badge>
        <Heading id={id} level="articleSection">
          {title}
        </Heading>
      </Reading>
      {children}
    </section>
  );
}

export function Rich({ text }: { text: RichText }) {
  return text.map((part, i) => {
    if (typeof part === "string") return part;
    if ("strong" in part) return <strong key={i}>{part.strong}</strong>;
    return <em key={i}>{part.em}</em>;
  });
}

export function Prose({ paragraphs }: { paragraphs: readonly (string | RichText)[] }) {
  return (
    <Reading>
      {paragraphs.map((paragraph, i) => (
        <Text key={i} variant="articleP">
          {typeof paragraph === "string" ? paragraph : <Rich text={paragraph} />}
        </Text>
      ))}
    </Reading>
  );
}

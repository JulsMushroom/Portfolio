// Section 06: one entry per decision, each followed by its evidence.

import { ArrowRightIcon, HeartHandshakeIcon } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { cn } from "@/lib/utils";
import { Heading, Text } from "@/shared/ui/typography";
import { CaseFigure } from "./CaseMedia";
import { Prose, Reading, Section } from "./Section";
import type { Block, CaseStudy, Decision, Term } from "./types";

function DecisionBlock({ base, block }: { base: string; block: Block }) {
  if (block.type === "paragraph") return <Prose paragraphs={[block.text]} />;

  if (block.type === "diagram") {
    return (
      <Reading>
        <ol aria-label={block.label} className="flex flex-wrap items-center gap-2">
          {block.steps.map((step, i) => (
            <li key={step} className="flex items-center gap-2">
              {i > 0 && <ArrowRightIcon className="size-4" aria-hidden />}
              <Badge variant="secondary">{step}</Badge>
            </li>
          ))}
        </ol>
      </Reading>
    );
  }

  // Cancels the section's side padding, so the figure reaches both edges.
  if (block.type === "figure" && block.size === "full") {
    return (
      <div className="-mx-6">
        <CaseFigure base={base} media={block} />
      </div>
    );
  }

  return (
    <Reading>
      <CaseFigure base={base} media={block} />
    </Reading>
  );
}

/** Term and description pairs; the emphasised one is the trade-off. */
export function TermList({
  terms,
  emphasisClassName = "bg-accent text-accent-foreground",
}: {
  terms: readonly Term[];
  /** Surface of the emphasised term; change it where the accent matches the page. */
  emphasisClassName?: string;
}) {
  return (
    <dl className="flex w-full flex-col gap-6">
      {terms.map((item) => (
        <div
          key={item.term}
          className={cn(
            "flex flex-col gap-1",
            item.emphasis && cn("rounded-lg p-4", emphasisClassName)
          )}
        >
          <dt className={cn(item.emphasis && "flex items-center gap-2")}>
            {item.emphasis && <HeartHandshakeIcon className="size-5 shrink-0" aria-hidden />}
            <Text variant="articleLabel" as="span">
              {item.term}
            </Text>
          </dt>
          <dd>
            <Text variant="articleP">{item.description}</Text>
          </dd>
        </div>
      ))}
    </dl>
  );
}

function DecisionEntry({ decision }: { decision: Decision }) {
  return (
    <article className="flex flex-col items-start gap-6">
      <div className="flex flex-col items-start gap-3">
        <Badge variant="secondary">{decision.tag}</Badge>
        <Heading level="articleSub">{decision.title}</Heading>
      </div>
      <TermList terms={decision.terms} />
    </article>
  );
}

export function Decisions({ base, decisions }: { base: string; decisions: CaseStudy["decisions"] }) {
  return (
    <Section {...decisions}>
      {/* 64px between decisions, 32px between a decision and its evidence. */}
      <div className="flex flex-col gap-16">
        {decisions.items.map((decision, index) => (
          <div key={decision.title} className="flex flex-col gap-8">
            <Reading className="flex flex-col gap-16">
              {index > 0 && <Separator />}
              <DecisionEntry decision={decision} />
            </Reading>
            {decision.after.map((block, i) => (
              <DecisionBlock key={i} base={base} block={block} />
            ))}
          </div>
        ))}
      </div>
    </Section>
  );
}

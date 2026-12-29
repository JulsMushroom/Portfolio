// Sections 01–04: context, problem, role and the turning point.

import { Card, CardContent } from "@/components/ui/card";
import { Text } from "@/shared/ui/typography";
import { CaseFigure } from "./CaseMedia";
import { Prose, Reading, Section } from "./Section";
import type { CaseStudy } from "./types";

export function Context({ context }: { context: CaseStudy["context"] }) {
  return (
    <Section {...context}>
      <Prose paragraphs={[context.intro]} />
      <Reading className="grid gap-4 md:grid-cols-3">
        {context.quotes.map((quote) => (
          <Card key={quote} className="bg-primary text-primary-foreground ring-0">
            <CardContent>
              <blockquote className="text-base leading-7 italic">{quote}</blockquote>
            </CardContent>
          </Card>
        ))}
      </Reading>
      <Prose paragraphs={[context.outro]} />
    </Section>
  );
}

export function Problem({ problem }: { problem: CaseStudy["problem"] }) {
  return (
    <Section {...problem}>
      <Prose paragraphs={[problem.text]} />
    </Section>
  );
}

export function Role({ base, role }: { base: string; role: CaseStudy["role"] }) {
  return (
    <Section {...role}>
      <Prose paragraphs={role.paragraphs} />
      <Reading>
        <CaseFigure base={base} media={role.media} />
      </Reading>
    </Section>
  );
}

export function TurningPoint({ turningPoint }: { turningPoint: CaseStudy["turningPoint"] }) {
  return (
    // The secondary badge would vanish on the light blue band, so this one is outlined.
    <Section {...turningPoint} badgeVariant="outline" className="bg-secondary text-secondary-foreground">
      <Reading>
        <Text variant="articleP">{turningPoint.text}</Text>
      </Reading>
    </Section>
  );
}

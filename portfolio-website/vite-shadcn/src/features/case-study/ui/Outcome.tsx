// Sections 07–10 and the footer: solution, reality check, impact, reflection.

import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Text } from "@/shared/ui/typography";
import { CaseFigure, CaseImageView } from "./CaseMedia";
import { Prose, Reading, Section } from "./Section";
import type { CaseStudy } from "./types";

export function Solution({ base, solution }: { base: string; solution: CaseStudy["solution"] }) {
  return (
    <Section {...solution}>
      <Prose paragraphs={[solution.intro]} />
      <Reading className="flex flex-col gap-8">
        <div className="grid items-start gap-8 md:grid-cols-2">
          {solution.gallery.map((media) => (
            <CaseFigure
              key={media.type === "figure" ? media.image.file : media.images[0].file}
              base={base}
              media={media}
            />
          ))}
        </div>
        <CaseFigure base={base} media={solution.closing} />
      </Reading>
    </Section>
  );
}

export function Reality({ reality }: { reality: CaseStudy["reality"] }) {
  return (
    <Section {...reality}>
      <Prose paragraphs={reality.paragraphs} />
    </Section>
  );
}

export function Impact({ base, impact }: { base: string; impact: CaseStudy["impact"] }) {
  return (
    <Section {...impact}>
      <Reading>
        {/* The panel spans the column; the dark screenshot stays small in the middle. */}
        <div className="rounded-xl bg-secondary px-3 py-6 md:py-10">
          <CaseImageView base={base} image={impact.image} className="mx-auto max-w-sm" />
        </div>
      </Reading>
      <Reading className="flex flex-col gap-6">
        <figure>
          <blockquote className="border-l-2 pl-6 italic">{impact.quote}</blockquote>
          <figcaption className="mt-2 pl-6">
            <Text variant="articleCaption" className="italic">{impact.source}</Text>
          </figcaption>
        </figure>
        <ul className="ml-6 list-disc leading-7 [&>li]:mt-2">
          {impact.points.map((point) => (
            <li key={point}>{point}</li>
          ))}
        </ul>
        <div className="flex flex-col items-start gap-3 sm:flex-row sm:flex-wrap">
          {impact.links.map((link, i) => (
            <Button key={link.href} asChild size="lg" variant={i === 0 ? "default" : "outline"}>
              <a href={link.href} target="_blank" rel="noreferrer">
                {link.label}
              </a>
            </Button>
          ))}
        </div>
      </Reading>
    </Section>
  );
}

export function Reflection({ reflection }: { reflection: CaseStudy["reflection"] }) {
  return (
    <Section {...reflection}>
      <Prose paragraphs={[reflection.text]} />
    </Section>
  );
}

export function CaseFooter({ footer }: { footer: CaseStudy["footer"] }) {
  return (
    <footer className="px-6 pb-12">
      <Reading className="flex flex-col gap-4">
        <Separator />
        <Text variant="articleCaption">{footer.thanks}</Text>
        <Text variant="articleCaption">{footer.signature}</Text>
      </Reading>
    </footer>
  );
}

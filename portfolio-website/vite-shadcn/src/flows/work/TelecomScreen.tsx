// The telecom case study, in the Tribela layout. Light-only tint, scoped to this page.

import type { CaseImage, SectionMeta } from "@/features/case-study/ui/types";
import { Hero, ImpactStrip } from "@/features/case-study/ui/Hero";
import { CaseFigure } from "@/features/case-study/ui/CaseMedia";
import { OtherCases } from "@/features/case-study/ui/OtherCases";
import { Prose, Section } from "@/features/case-study/ui/Section";
import { usePageEntry } from "@/shared/hooks/use-page-entry";
import { allWork, otherWork } from "../_mocks/projects";
import { telecom } from "../_mocks/telecom";

type Props = { content?: typeof telecom; work?: typeof allWork };

export default function TelecomScreen({ content = telecom, work = allWork }: Props) {
  const { context, problem, discovery, redesign, designSystem, results } = content;
  const sections: (SectionMeta & { paragraphs: string[]; image?: CaseImage; caption?: string })[] = [context, problem, discovery, redesign, designSystem, results];
  usePageEntry(content.documentTitle);

  return (
    <div className="theme-telecom min-h-svh bg-background text-foreground">
      <meta name="description" content={content.hero.lead} />
      <Hero base={content.imageBase} hero={content.hero} back={content.back} />
      <main>
        <ImpactStrip items={content.highlights} />
        {sections.map((section, index) => (
          <Section key={section.id} id={section.id} badge={section.badge} title={section.title} className={index === 0 ? "pt-12 pb-6 lg:pt-16 lg:pb-8" : "py-6 lg:py-8"}>
            <Prose paragraphs={section.paragraphs} />
            {section.image && section.caption && (
              // Wider than the text column, as on the design system page.
              <div className="mx-auto mt-4 w-full max-w-[1100px] lg:mt-8">
                <CaseFigure
                  base={content.imageBase}
                  media={{ type: "figure", image: section.image, caption: { text: section.caption }, wide: true }}
                  preload
                />
              </div>
            )}
          </Section>
        ))}
      </main>
      <OtherCases cases={otherWork("telecom", work)} />
    </div>
  );
}

// The Tribela case study. Light-only client theme, scoped to this page.

import { Context, Problem, Role, TurningPoint } from "@/features/case-study/ui/Story";
import { Decisions } from "@/features/case-study/ui/Decisions";
import { Hero, ImpactStrip } from "@/features/case-study/ui/Hero";
import { Method } from "@/features/case-study/ui/Method";
import { CaseFigure } from "@/features/case-study/ui/CaseMedia";
import { OtherCases } from "@/features/case-study/ui/OtherCases";
import { Reading } from "@/features/case-study/ui/Section";
import { CaseFooter, Impact, Reality, Reflection, Solution } from "@/features/case-study/ui/Outcome";
import type { CaseStudy } from "@/features/case-study/ui/types";
import { usePageEntry } from "@/shared/hooks/use-page-entry";
import { allWork, otherWork } from "../_mocks/projects";
import { tribela } from "../_mocks/tribela";

type Props = { content?: CaseStudy; work?: typeof allWork };

export default function TribelaScreen({ content = tribela, work = allWork }: Props) {
  const base = content.imageBase;
  usePageEntry(content.documentTitle);

  return (
    <div className="theme-tribela min-h-svh bg-background text-foreground">
      <Hero base={base} hero={content.hero} back={content.back} />
      <main>
        <ImpactStrip items={content.impactStrip} />
        {content.showcase && (
          <div className="px-6 pt-8">
            <Reading>
              <CaseFigure base={base} media={content.showcase} />
            </Reading>
          </div>
        )}
        <Context context={content.context} />
        <Problem problem={content.problem} />
        <Role base={base} role={content.role} />
        <TurningPoint turningPoint={content.turningPoint} />
        <Method method={content.method} />
        <Decisions base={base} decisions={content.decisions} />
        <Solution base={base} solution={content.solution} />
        <Reality reality={content.reality} />
        <Impact base={base} impact={content.impact} />
        <Reflection reflection={content.reflection} />
      </main>
      <CaseFooter footer={content.footer} />
      <OtherCases cases={otherWork("tribela", work)} />
    </div>
  );
}

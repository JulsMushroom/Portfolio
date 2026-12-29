// The Tribela case study. Light-only client theme, scoped to this page.

import { Context, Problem, Role, TurningPoint } from "@/features/case-study/ui/Story";
import { Decisions } from "@/features/case-study/ui/Decisions";
import { Hero, ImpactStrip } from "@/features/case-study/ui/Hero";
import { Method } from "@/features/case-study/ui/Method";
import { CaseFooter, Impact, Reality, Reflection, Solution } from "@/features/case-study/ui/Outcome";
import type { CaseStudy } from "@/features/case-study/ui/types";
import { usePageEntry } from "@/shared/hooks/use-page-entry";
import { tribela } from "../_mocks/tribela";

type Props = { content?: CaseStudy };

export default function TribelaScreen({ content = tribela }: Props) {
  const base = content.imageBase;
  usePageEntry(content.documentTitle);

  return (
    <div className="theme-tribela min-h-svh bg-background text-foreground">
      <Hero base={base} hero={content.hero} back={content.back} />
      <main>
        <ImpactStrip items={content.impactStrip} />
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
    </div>
  );
}

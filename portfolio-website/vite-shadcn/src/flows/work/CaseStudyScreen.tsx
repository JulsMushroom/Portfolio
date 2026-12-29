// An editorial case study at /work/<slug>. A slug without content falls back to
// the "in progress" stub.

import { useParams } from "@tanstack/react-router";
import { useEffect } from "react";
import { editorialCases } from "@/data/cases";
import { CaseHero } from "@/features/case-study/ui/CaseHero";
import { CaseNav, type NextCase } from "@/features/case-study/ui/CaseNav";
import { CaseSections } from "@/features/case-study/ui/CaseSections";
import { OtherCases, type OtherCase } from "@/features/case-study/ui/OtherCases";
import { useAdoptPrerenderedHead } from "@/shared/hooks/use-adopt-prerendered-head";
import { usePageEntry } from "@/shared/hooks/use-page-entry";
import { allWork, otherWork, projects as mockProjects } from "../_mocks/projects";
import CaseStudyStubScreen from "./CaseStudyStubScreen";

type Props = { cases?: typeof editorialCases; projects?: typeof mockProjects; work?: typeof allWork };

function Study({ study, next, others }: { study: (typeof editorialCases)[number]; next?: NextCase; others: OtherCase[] }) {
  useAdoptPrerenderedHead();
  usePageEntry(`${study.title} — Yuliya Babkina`);

  // A shared section link opens at its section.
  useEffect(() => {
    const anchor = window.location.hash.slice(1);
    if (anchor) document.getElementById(anchor)?.scrollIntoView();
  }, []);

  return (
    <main className="theme-case-page min-h-svh bg-background text-foreground">
      <meta name="description" content={study.subtitle} />
      <article className="flex flex-col gap-20">
        <CaseHero study={study} />
        <div className="flex flex-col gap-20 px-6">
          <CaseSections sections={study.sections} />
        </div>
      </article>
      <div className="mt-20 px-6">
        <CaseNav next={next} />
      </div>
      <OtherCases cases={others} />
    </main>
  );
}

export default function CaseStudyScreen({ cases = editorialCases, projects = mockProjects, work = allWork }: Props) {
  const { id } = useParams({ strict: false }) as { id?: string };
  const index = cases.findIndex((c) => c.slug === id);
  const study = cases[index];
  if (!study) return <CaseStudyStubScreen />;

  const following = cases[index + 1];
  const project = projects.find((p) => p.id === "tribela");
  const next: NextCase | undefined = following
    ? { title: following.title, href: `/work/${following.slug}` }
    : project && { title: project.title, href: `/work/${project.id}` };

  return <Study key={study.slug} study={study} next={next} others={otherWork(study.slug, work)} />;
}

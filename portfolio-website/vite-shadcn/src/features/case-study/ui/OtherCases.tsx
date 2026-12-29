// The row under a case study: more work, as the same cards the home screen uses.

import { cn } from "@/lib/utils";
import { ProjectCard } from "@/shared/ui/project-card";
import { Heading } from "@/shared/ui/typography";

export type OtherCase = {
  id: string;
  title: string;
  industry: string;
  impact: string;
  thumbnail: { src: string; alt: string; width: number; height: number; board?: boolean };
  locked?: boolean;
};

export function OtherCases({ cases }: { cases: OtherCase[] }) {
  return (
    <section aria-labelledby="other-cases" className="theme-more-cases bg-background px-6 pt-8 pb-16 text-foreground lg:px-24">
      <div className="mx-auto flex max-w-6xl flex-col gap-8">
        <Heading level={2} id="other-cases">
          Other cases
        </Heading>
        <div className="grid gap-x-6 md:grid-cols-3">
          {cases.map((item) => (
            <ProjectCard
              key={item.id}
              title={item.title}
              industry={item.industry}
              impact={item.impact}
              thumbnail={item.thumbnail}
              locked={item.locked}
              href={`/work/${item.id}`}
              className={cn("h-full [&_img]:aspect-4/3 [&>div]:h-full", !item.thumbnail.board && "[&_img]:object-cover")}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

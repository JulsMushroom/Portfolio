// The same hero as the Tribela case: a tinted band with the title on the left and
// the artwork on the right. Facts and outcomes follow under the band.

import type { EditorialCase } from "@/data/cases/types";
import { Separator } from "@/components/ui/separator";
import { Text } from "@/shared/ui/typography";
import { Hero } from "./Hero";

export function CaseHero({ study }: { study: EditorialCase }) {
  const { src, id, alt, caption, width = 3, height = 2 } = study.hero;

  const facts = [
    ["Role", study.role],
    ["Scope", study.scopeDetail],
  ] as const;

  return (
    <div className="flex flex-col gap-12">
      <div className="theme-case-hero">
        <Hero
          base=""
          smallTitle
          back={{ label: "Back to work", href: "/#work" }}
          hero={{
            eyebrow: `Case study · Design system · ${study.card.industry}`,
            title: study.title,
            lead: study.subtitle,
            meta: [],
            // Without a file the box shows the illustration's id.
            image: { file: src?.slice(1) ?? id, alt: alt ?? caption, width, height },
          }}
        />
      </div>
      <div className="px-6">
        <div className="mx-auto flex w-full max-w-3xl flex-col gap-8">
          <dl className="grid gap-6 md:grid-cols-2">
            {facts.map(([term, value]) => (
              <div key={term} className="flex flex-col gap-2">
                <dt>
                  <Text variant="articleSmall" as="span" className="font-semibold">
                    {term}
                  </Text>
                </dt>
                <dd>
                  <Text className="leading-6">{value}</Text>
                </dd>
              </div>
            ))}
          </dl>
          <Separator />
          <div className="flex flex-col gap-3">
            <Text variant="articleLabel">Outcome</Text>
            <ul className="flex list-disc flex-col gap-2 pl-5 text-base leading-7">
              {study.outcomes.map((outcome) => (
                <li key={outcome}>{outcome}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

import { ArrowLeftIcon, PaletteIcon, RocketIcon, ShieldCheckIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Heading, Text } from "@/shared/ui/typography";
import { CaseImageView } from "./CaseMedia";
import { IconCircle, Reading } from "./Section";
import type { CaseStudy } from "./types";

type HeroProps = { base: string; hero: CaseStudy["hero"]; back: CaseStudy["back"] };

export function Hero({ base, hero, back }: HeroProps) {
  return (
    <header className="bg-primary px-6 pt-6 pb-12 text-primary-foreground lg:pb-16">
      <Reading className="grid items-center gap-8 lg:grid-cols-2">
        <div className="flex flex-col items-start gap-8">
          <Button
            asChild
            variant="link"
            className="px-0 text-primary-foreground has-data-[icon=inline-start]:pl-0"
          >
            <a href={back.href}>
              <ArrowLeftIcon data-icon="inline-start" aria-hidden />
              {back.label}
            </a>
          </Button>
          <div className="flex flex-col gap-4">
            <Text variant="articleSmall">{hero.eyebrow}</Text>
            <Heading level="articleTitle" className="text-primary-foreground">
              {hero.title}
            </Heading>
            {/* Muted text on the blue surface is below AA, so the lead uses the foreground. */}
            <Text variant="articleLead" className="text-primary-foreground">
              {hero.lead}
            </Text>
          </div>
          <dl className="grid gap-4 sm:grid-cols-2">
            {hero.meta.map((item) => (
              <div key={item.term} className="flex flex-col gap-1">
                <dt>
                  <Text variant="articleSmall" as="span" className="font-semibold">
                    {item.term}
                  </Text>
                </dt>
                <dd>
                  <Text className="leading-6">{item.description}</Text>
                </dd>
              </div>
            ))}
          </dl>
        </div>
        {/* Runs a little past the column's right edge, so the artwork reads large. */}
        <div className="lg:-mr-24">
          <CaseImageView base={base} image={hero.image} eager />
        </div>
      </Reading>
    </header>
  );
}

const impactIcons = { launch: RocketIcon, tokens: PaletteIcon, safety: ShieldCheckIcon } as const;

export function ImpactStrip({ items }: { items: CaseStudy["impactStrip"] }) {
  return (
    <div className="px-6 pt-12 lg:pt-16">
      <Reading className="grid gap-4 md:grid-cols-3">
        {items.map((item) => (
          <Card key={item.title}>
            <CardHeader className="gap-2">
              <IconCircle icon={impactIcons[item.icon]} />
              <CardTitle>
                <Text variant="articleLarge">{item.title}</Text>
              </CardTitle>
              <CardDescription className="text-base leading-7">{item.text}</CardDescription>
            </CardHeader>
          </Card>
        ))}
      </Reading>
    </div>
  );
}

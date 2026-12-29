import { ArrowLeftIcon, PaletteIcon, RocketIcon, ShieldCheckIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { ContactDialog } from "@/shared/ui/contact-dialog";
import { DownloadCvButton } from "@/shared/ui/download-cv-button";
import { Heading, Text } from "@/shared/ui/typography";
import { CaseImageView } from "./CaseMedia";
import { IconCircle, Reading } from "./Section";
import type { CaseStudy } from "./types";

type HeroProps = {
  base: string;
  hero: CaseStudy["hero"];
  back: CaseStudy["back"];
  /** One step down the type scale, for a long title. */
  smallTitle?: boolean;
};

export function Hero({ base, hero, back, smallTitle = false }: HeroProps) {
  return (
    <header className="bg-primary px-6 pt-6 pb-12 text-primary-foreground lg:pb-16">
      <Reading className={cn("grid max-w-6xl items-center gap-8", hero.image && "lg:grid-cols-[11fr_9fr]")}>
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
            <Heading
              level="articleTitle"
              className={cn("text-primary-foreground", smallTitle && "text-3xl lg:text-4xl")}
            >
              {hero.title}
            </Heading>
            {/* Muted text on the blue surface is below AA, so the lead uses the foreground. */}
            <Text variant="articleLead" className="text-primary-foreground">
              {hero.lead}
            </Text>
          </div>
          {hero.meta.length > 0 && (
            <dl className="grid gap-4 sm:grid-cols-2">
              {hero.meta.map((item) => (
                <div key={item.term} className="flex flex-col gap-1 sm:last:odd:col-span-2">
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
          )}
          <div className="flex w-full flex-wrap gap-3 sm:w-auto sm:gap-4">
            <ContactDialog className="flex-1 sm:flex-none" />
            <DownloadCvButton className="flex-1 text-primary-foreground sm:flex-none" />
          </div>
        </div>
        {hero.image && <CaseImageView base={base} image={hero.image} eager />}
      </Reading>
    </header>
  );
}

const impactIcons = { launch: RocketIcon, tokens: PaletteIcon, safety: ShieldCheckIcon } as const;

/** One large emoji as the card's illustration; the text below carries the meaning. */
const impactScenes = { speed: "⚡", replaced: "🗿" } as const;

function ImpactScene({ scene }: { scene: keyof typeof impactScenes }) {
  return (
    <div aria-hidden className="flex size-20 items-center justify-center rounded-lg bg-primary text-5xl">
      {impactScenes[scene]}
    </div>
  );
}

export function ImpactStrip({ items }: { items: CaseStudy["impactStrip"] }) {
  return (
    <div className="px-6 pt-12 lg:pt-16">
      <Reading className={items.length === 2 ? "grid gap-4 md:grid-cols-2" : "grid gap-4 md:grid-cols-3"}>
        {items.map((item) => (
          <Card key={item.figure ?? item.title}>
            <CardHeader className="gap-2">
              {item.icon === "speed" || item.icon === "replaced" ? (
                <ImpactScene scene={item.icon} />
              ) : (
                item.icon && <IconCircle icon={impactIcons[item.icon]} />
              )}
              {/* The large number of a contrast ratio, one step up. */}
              {item.figure && <span className="text-5xl font-semibold tracking-tight">{item.figure}</span>}
              {item.title && (
                <CardTitle>
                  <Text variant="articleLarge">{item.title}</Text>
                </CardTitle>
              )}
              {item.text && <CardDescription className="text-base leading-7 whitespace-pre-line">{item.text}</CardDescription>}
            </CardHeader>
          </Card>
        ))}
      </Reading>
    </div>
  );
}

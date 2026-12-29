// src/flows/home/HomeScreen.tsx
//
// The portfolio home: the Hero v2 design from Figma, built in code.
// Data arrives as props with mock defaults (P4); the screen stays "dumb".
//
// Layout in one breath: nav on top, then two columns on large screens: the text
// block on the left and a black-and-white portrait on the right, their top edges
// aligned and the portrait cut off at the bottom of the first viewport, and the "Selected work" heading peeking in at the bottom
// of the viewport to signal that work follows. Below `lg` the page
// stacks: portrait (head and shoulders) first, then text, then full-width CTAs.

import { ChevronsDownIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { editorialCases } from "@/data/cases";
import { ContactDialog } from "@/shared/ui/contact-dialog";
import { DownloadCvButton } from "@/shared/ui/download-cv-button";
import { ProjectCard } from "@/shared/ui/project-card";
import { SiteHeader, type NavItem } from "@/shared/ui/site-header";
import { Heading, Text } from "@/shared/ui/typography";
import { siteNav } from "../_mocks/nav";
import { projectCategories, projects as mockProjects, toProject, type Project } from "../_mocks/projects";

type Profile = {
  name: string;
  role: string;
  /** Headline split around the highlighted words. */
  headline: { before: string; highlight: string; after: string };
  summary: string;
  workCta: NavItem;
  portrait: { src: string; alt: string };
  workTitle: string;
};

const defaultProfile: Profile = {
  name: "Yuliya Babkina",
  role: "Senior Product Designer",
  headline: {
    before: "I gently untangle years of ",
    highlight: "UX debt",
    after: " in complex products.",
  },
  summary:
    "7+ years across enterprise, healthcare and consumer apps. Currently core designer on a Swiss B2B platform, leading a 0→1 product and its design system.",
  workCta: { label: "View my work", href: "#work" },
  portrait: { src: "/images/portrait.webp", alt: "Portrait of Yuliya Babkina" },
  workTitle: "Selected work",
};

type Props = {
  /** Mock default so the screen renders standalone. Dev overrides it later. */
  navItems?: NavItem[];
  profile?: Profile;
  projects?: Project[];
  cases?: typeof editorialCases;
};

export default function HomeScreen({
  navItems = siteNav,
  profile = defaultProfile,
  projects = mockProjects,
  cases = editorialCases,
}: Props) {
  const { headline } = profile;
  const filters = ["All", ...projectCategories];

  return (
    <main className="relative isolate overflow-x-clip bg-background text-foreground">
      <SiteHeader name={profile.name} navItems={navItems} />

      {/* Two columns on large screens, both starting at the same top edge. */}
      <div className="relative flex min-h-[calc(100svh-var(--devbar-height)-4.125rem)] flex-col lg:grid lg:min-h-[calc(100svh-13rem)] lg:grid-cols-[52fr_48fr]">
        {/* Portrait — in flow and first on small screens; the right column on
            large ones, cut off by the bottom of the hero. */}
        <div className="relative mx-auto min-h-48 w-full max-w-xl flex-1 lg:pointer-events-none lg:order-2 lg:mx-0 lg:min-h-0 lg:w-auto lg:flex-none lg:mt-[calc(clamp(3rem,10svh,8rem)-60px)] lg:h-auto lg:max-w-none lg:overflow-x-visible lg:overflow-y-clip">
          <img
            src={profile.portrait.src}
            alt={profile.portrait.alt}
            width={1910}
            height={1979}
            className="absolute inset-0 h-full w-full max-w-none object-cover object-top lg:right-0 lg:left-auto lg:w-[115%] lg:object-top-left"
          />
          {/* Small screens: the photo dissolves into the page instead of being cut. */}
          <div
            aria-hidden="true"
            className="absolute inset-x-0 bottom-0 h-1/2 bg-linear-to-b from-transparent to-background lg:hidden"
          />
          {/* Wider than the photo: soften its straight right edge too. */}
          <div
            aria-hidden="true"
            className="absolute inset-y-0 right-0 hidden w-20 bg-linear-to-r from-transparent to-background sm:block lg:hidden"
          />
        </div>

        <section
          aria-label="Introduction"
          className="relative z-10 -mt-16 flex flex-col px-6 pt-8 pb-24 sm:-mt-24 lg:mt-0 lg:pb-20 lg:pt-[clamp(3rem,10svh,8rem)] lg:pr-6 lg:pl-24"
        >
          <div className="flex flex-col items-start">
            <div className="flex flex-col gap-4">
              <Text variant="eyebrow">{profile.role}</Text>
              <Heading level="display" className="isolate text-balance">
                {headline.before}
                <span className="relative whitespace-nowrap">
                  <span
                    aria-hidden="true"
                    className="absolute -inset-x-[0.11em] bottom-[0.04em] -z-10 h-[0.72em] rounded-[0.06em] bg-highlight"
                  />
                  {headline.highlight}
                </span>
                {headline.after}
              </Heading>
            </div>

            <Text variant="intro" className="mt-4 max-w-[35rem] text-base leading-6 sm:text-lg sm:leading-7 lg:mt-8">
              {profile.summary}
            </Text>

            <div className="mt-6 flex w-full flex-wrap gap-3 sm:w-auto sm:gap-4 lg:mt-10">
              <ContactDialog className="flex-1 sm:flex-none" />
              <DownloadCvButton className="flex-1 sm:flex-none" />
            </div>
          </div>
        </section>

        {/* Scroll cue: points at the work below, just above the sheet. */}
        <Button
          asChild
          variant="ghost"
          size="icon-lg"
          className="absolute bottom-9 left-1/2 z-20 size-11 -translate-x-1/2 rounded-full bg-background/80 lg:bottom-12"
        >
          <a href={profile.workCta.href} aria-label={profile.workCta.label}>
            <ChevronsDownIcon className="size-6 motion-safe:animate-scroll-cue" aria-hidden />
          </a>
        </Button>
      </div>

      {/* Selected work — its heading and filters peek into the first viewport. */}
      <section
        id="work"
        aria-labelledby="work-title"
        className="theme-work relative z-10 -mt-6 rounded-t-3xl bg-background px-6 pt-8 pb-24 lg:-mt-10 lg:px-24 lg:pt-10"
      >
        <Tabs defaultValue="All" className="gap-8">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <Heading level={1} as="h2" id="work-title">
              {profile.workTitle}
            </Heading>
            <TabsList
              aria-label="Filter projects by category"
              className="no-scrollbar max-w-full justify-start overflow-x-auto"
            >
              {filters.map((filter) => (
                <TabsTrigger key={filter} value={filter} className="px-2 sm:px-3">
                  {filter}
                </TabsTrigger>
              ))}
            </TabsList>
          </div>

          {filters.map((filter) => (
            <TabsContent key={filter} value={filter}>
              <div className="columns-1 gap-6 md:columns-2 xl:columns-3">
                {[...cases.map(toProject), ...projects]
                  .filter((p) => filter === "All" || p.categories.some((c) => c === filter))
                  .map((project) => (
                    <ProjectCard
                      key={project.id}
                      title={project.title}
                      industry={project.industry}
                      impact={project.impact}
                      thumbnail={project.thumbnail}
                      href={`/work/${project.id}`}
                      locked={project.locked}
                    />
                  ))}
              </div>
            </TabsContent>
          ))}
        </Tabs>
      </section>
    </main>
  );
}

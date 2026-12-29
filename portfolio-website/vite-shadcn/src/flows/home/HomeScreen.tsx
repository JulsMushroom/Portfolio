// src/flows/home/HomeScreen.tsx
//
// The portfolio home: the Hero v2 design from Figma, built in code.
// Data arrives as props with mock defaults (P4); the screen stays "dumb".
//
// Layout in one breath: nav on top, a black-and-white portrait bleeding off the
// bottom edge of the first viewport on the right, the text block vertically
// centred on the left, and the "Selected work" heading peeking in at the bottom
// of the viewport to signal that work follows. Below `lg` the page
// stacks: portrait (head and shoulders) first, then text, then full-width CTAs.

import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ProjectCard } from "@/shared/ui/project-card";
import { PageLink, SiteHeader, type NavItem } from "@/shared/ui/site-header";
import { Heading, Text } from "@/shared/ui/typography";
import { siteNav } from "../_mocks/nav";
import { projectCategories, projects as mockProjects, type Project } from "../_mocks/projects";

type Profile = {
  name: string;
  role: string;
  /** Headline split around the highlighted words. */
  headline: { before: string; highlight: string; after: string };
  summary: string;
  primaryCta: NavItem;
  secondaryCta: NavItem;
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
  primaryCta: { label: "View my work", href: "#work" },
  secondaryCta: { label: "Get in touch", href: "/contact" },
  portrait: { src: "/images/portrait.jpg", alt: "Portrait of Yuliya Babkina" },
  workTitle: "Selected work",
};

type Props = {
  /** Mock default so the screen renders standalone. Dev overrides it later. */
  navItems?: NavItem[];
  profile?: Profile;
  projects?: Project[];
};

export default function HomeScreen({
  navItems = siteNav,
  profile = defaultProfile,
  projects = mockProjects,
}: Props) {
  const { headline } = profile;
  const filters = ["All", ...projectCategories];

  return (
    <main className="relative isolate overflow-x-clip bg-background text-foreground">
      <SiteHeader name={profile.name} navItems={navItems} />

      {/* Portrait — in flow on small screens, a viewport-high clip box on large
          ones so the portrait bleeds off the bottom edge of the first screen. */}
      <div className="relative mx-auto h-[380px] max-w-md overflow-hidden lg:pointer-events-none lg:absolute lg:inset-x-0 lg:top-0 lg:z-0 lg:mx-0 lg:h-svh lg:max-w-none">
        <img
          src={profile.portrait.src}
          alt={profile.portrait.alt}
          width={1660}
          height={2206}
          className="absolute -top-[8%] -left-[18.5%] w-[133%] max-w-none lg:top-[16%] lg:right-0 lg:left-auto lg:w-[48%]"
        />
      </div>

      {/* Text block — vertically centred in the space between nav and peek. */}
      <section
        aria-label="Introduction"
        className="relative z-10 flex flex-col px-6 pt-8 pb-12 lg:min-h-[calc(100svh-13rem)] lg:justify-center lg:px-24 lg:py-0"
      >
        <div className="flex flex-col items-start">
          <div className="flex flex-col gap-4">
            <Text variant="eyebrow">{profile.role}</Text>
            <Heading level="display" className="isolate">
              {headline.before}
              <br className="hidden xl:block" />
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

          <Text variant="intro" className="mt-8 max-w-[35rem]">
            {profile.summary}
          </Text>

          <div className="mt-10 flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:gap-4">
            <Button
              asChild
              variant="highlight"
              size="xl"
              className="w-full sm:w-auto"
            >
              <PageLink href={profile.primaryCta.href}>{profile.primaryCta.label}</PageLink>
            </Button>
            <Button
              asChild
              variant="outline"
              size="xl"
              className="w-full border-[1.5px] border-foreground bg-transparent sm:w-auto"
            >
              <PageLink href={profile.secondaryCta.href}>{profile.secondaryCta.label}</PageLink>
            </Button>
          </div>
        </div>
      </section>

      {/* Selected work — its heading and filters peek into the first viewport. */}
      <section
        id="work"
        aria-labelledby="work-title"
        className="relative z-10 bg-background px-6 pt-6 pb-24 lg:px-24"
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
                {projects
                  .filter((p) => filter === "All" || p.categories.some((c) => c === filter))
                  .map((project) => (
                    <ProjectCard
                      key={project.id}
                      title={project.title}
                      industry={project.industry}
                      impact={project.impact}
                      thumbnail={project.thumbnail}
                      href={`/work/${project.id}`}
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

// src/shared/ui/cv-document.tsx
//
// DESIGNER-OWNED. The CV as one readable, semantic column: header with
// contacts and downloads, Summary, Skills, Experience, (Education),
// Certifications, Languages and a closing call to action. Everything is real
// text in the DOM on load — no tabs, accordions or text in images — because
// ATS parsers and AI agents read this markup.
//
// "Dumb": all content arrives through the `cv` prop. It uses no router APIs so
// it can also be rendered to static HTML at build time (see src/prerender).
// The phone number is deliberately not part of the web `Cv` data.

import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Heading, Text } from "@/shared/ui/typography";
import { useAdoptPrerenderedHead } from "@/shared/hooks/use-adopt-prerendered-head";
import { useScrolledPast } from "@/shared/hooks/use-scrolled-past";
import type { Cv, CvFile, CvPeriod } from "@/data/cv.types";
import { fileNameFromHref, formatDate } from "@/data/cv-format";
import { buildCvMeta, serializeJsonLd } from "@/data/cv-meta";

// Underlined text links with a focus ring that meets 3:1 on the page colour.
const linkClass =
  "underline underline-offset-4 decoration-foreground/40 hover:decoration-foreground rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground";

function Period({ period }: { period: CvPeriod }) {
  return (
    <>
      <time dateTime={period.start}>{formatDate(period.start)}</time>
      {" – "}
      {period.end ? <time dateTime={period.end}>{formatDate(period.end)}</time> : "Present"}
    </>
  );
}

type DownloadLinkProps = {
  file: CvFile;
  format: "PDF" | "DOCX";
  variant: "default" | "outline";
  size?: "default" | "sm";
  /** Hide the visible "CV as" and the page count (sticky bar). */
  compact?: boolean;
  className?: string;
};

/** A real <a href download> styled as a Button. Its accessible name says what it downloads. */
function DownloadLink({ file, format, variant, size, compact, className }: DownloadLinkProps) {
  const pages = file.pages ? ` · ${file.pages} ${file.pages === 1 ? "page" : "pages"}` : "";
  return (
    <Button asChild variant={variant} size={size} className={className}>
      <a href={file.href} download={fileNameFromHref(file.href)}>
        {compact ? (
          <>
            <span className="sr-only">Download CV as </span>
            {format}
          </>
        ) : (
          <>
            Download CV as {format}
            {pages && <span className="font-normal opacity-80">{pages}</span>}
          </>
        )}
      </a>
    </Button>
  );
}

function Section({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section aria-labelledby={id} className="mt-12 print:mt-8">
      <Heading level={2} id={id} className="mb-4 print:break-after-avoid">
        {title}
      </Heading>
      {children}
    </section>
  );
}

type CvDocumentProps = {
  cv: Cv;
  /** Render <title>, meta tags and JSON-LD (React hoists them into <head>). Off for the prerender. */
  withHead?: boolean;
};

export function CvDocument({ cv, withHead = true }: CvDocumentProps) {
  const [headerRef, pastHeader] = useScrolledPast<HTMLElement>();
  useAdoptPrerenderedHead();
  const meta = buildCvMeta(cv);
  const place = [cv.location.city, cv.location.country].join(", ");

  return (
    <main className="cv-print mx-auto w-full max-w-3xl px-6 pt-4 pb-20 lg:pt-8 print:max-w-none print:p-0">
      {withHead && (
        <>
          <title>{meta.title}</title>
          <meta name="description" content={meta.description} />
          <link rel="canonical" href={meta.canonical} />
          <meta property="og:type" content="profile" />
          <meta property="og:title" content={meta.title} />
          <meta property="og:description" content={meta.description} />
          <meta property="og:url" content={meta.canonical} />
          <meta property="og:site_name" content={meta.siteName} />
          <meta name="twitter:card" content="summary" />
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: serializeJsonLd(meta.jsonLd) }}
          />
        </>
      )}

      {pastHeader && (
        <div className="fixed inset-x-0 top-(--devbar-height) z-30 border-b bg-background print:hidden">
          <div className="mx-auto flex max-w-3xl items-center justify-between gap-3 px-6 py-2">
            <p className="truncate text-sm font-medium">{cv.name}</p>
            <div className="flex shrink-0 gap-2">
              <DownloadLink file={cv.files.pdf} format="PDF" variant="default" size="sm" compact />
              <DownloadLink file={cv.files.docx} format="DOCX" variant="outline" size="sm" compact />
            </div>
          </div>
        </div>
      )}

      <header
        ref={headerRef}
        className="flex flex-col gap-8 sm:flex-row sm:items-start sm:justify-between"
      >
        <div>
          <Heading level={1} className="lg:text-4xl">
            {cv.name}
          </Heading>
          <Text variant="lead" className="mt-1 text-foreground">
            {cv.title}
          </Text>
          <address className="mt-4 flex flex-col gap-1 text-sm not-italic">
            <span>
              {place}
              {cv.location.note ? ` (${cv.location.note})` : ""}
            </span>
            <a href={`mailto:${cv.email}`} className={cn(linkClass, "w-fit")}>
              {cv.email}
            </a>
            <a href={cv.linkedin} className={cn(linkClass, "w-fit")}>
              LinkedIn
            </a>
          </address>
        </div>

        <div className="flex flex-col gap-2 sm:items-end print:hidden">
          <DownloadLink file={cv.files.pdf} format="PDF" variant="default" />
          <DownloadLink file={cv.files.docx} format="DOCX" variant="outline" />
          <Text variant="small" className="mt-1">
            Updated <time dateTime={cv.updated}>{formatDate(cv.updated)}</time>
          </Text>
        </div>
      </header>

      <Section id="cv-summary" title="Summary">
        <p className="leading-7">{cv.summary}</p>
      </Section>

      <Section id="cv-skills" title="Skills">
        <dl className="flex flex-col gap-4">
          {cv.skills.map((group) => (
            <div key={group.label} className="flex flex-col gap-1 sm:flex-row sm:gap-6">
              <dt className="shrink-0 text-sm font-medium text-muted-foreground sm:w-44">
                {group.label}
              </dt>
              <dd className="text-sm leading-6">{group.items.join(", ")}</dd>
            </div>
          ))}
        </dl>
      </Section>

      <Section id="cv-experience" title="Experience">
        <div className="flex flex-col gap-12 print:gap-8">
          {cv.experience.map((job) => (
            <article key={`${job.company}-${job.period.start}`}>
              <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
                <Heading level={3} className="print:break-after-avoid">
                  {job.role}, {job.company}
                </Heading>
                <p className="shrink-0 text-sm text-muted-foreground">
                  <Period period={job.period} />
                  {job.location ? ` · ${job.location}` : ""}
                </p>
              </div>

              <div className="mt-6 flex flex-col gap-8 print:mt-4 print:gap-5">
                {job.projects.map((project) => (
                  <div
                    key={project.name}
                    className="border-l-2 border-muted-foreground/40 pl-5"
                  >
                    <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
                      <Heading level={4} className="print:break-after-avoid">
                        {project.name}
                      </Heading>
                      {project.period && (
                        <p className="shrink-0 text-sm text-muted-foreground">
                          <Period period={project.period} />
                        </p>
                      )}
                    </div>
                    {project.context && (
                      <p className="mt-1 text-sm text-muted-foreground italic print:break-after-avoid">
                        {project.context}
                      </p>
                    )}
                    <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-6 print:break-inside-avoid">
                      {project.bullets.map((b) => (
                        <li key={b}>{b}</li>
                      ))}
                    </ul>
                  </div>
                ))}

                {job.otherProjects && job.otherProjects.length > 0 && (
                  <div className="border-l-2 border-muted-foreground/40 pl-5">
                    <Heading level={4} className="print:break-after-avoid">
                      Other projects
                    </Heading>
                    <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm leading-6 print:break-inside-avoid">
                      {job.otherProjects.map((p) => (
                        <li key={p.name}>
                          <span className="font-medium">{p.name}</span>
                          {p.period && (
                            <>
                              {" ("}
                              <Period period={p.period} />
                              {")"}
                            </>
                          )}
                          : {p.description}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </article>
          ))}
        </div>
      </Section>

      {cv.education && cv.education.length > 0 && (
        <Section id="cv-education" title="Education">
          <ul className="list-disc space-y-1.5 pl-5 text-sm leading-6">
            {cv.education.map((e) => (
              <li key={e.institution}>
                {[e.degree, e.institution].filter(Boolean).join(", ")}
                {e.period && (
                  <>
                    {" ("}
                    <Period period={e.period} />
                    {")"}
                  </>
                )}
              </li>
            ))}
          </ul>
        </Section>
      )}

      <Section id="cv-certifications" title="Certifications">
        <ul className="list-disc space-y-1.5 pl-5 text-sm leading-6">
          {cv.certifications.map((c) => (
            <li key={c.name}>
              {c.name}
              {c.issuer ? `, ${c.issuer}` : ""}
              {c.date ? ` (${formatDate(c.date)})` : ""}
            </li>
          ))}
        </ul>
      </Section>

      <Section id="cv-languages" title="Languages">
        <ul className="list-disc space-y-1.5 pl-5 text-sm leading-6">
          {cv.languages.map((l) => (
            <li key={l.name}>
              {l.name} – {l.level}
            </li>
          ))}
        </ul>
      </Section>

      <footer className="mt-16 flex flex-col gap-3 border-t pt-8 sm:flex-row sm:flex-wrap print:hidden">
        <DownloadLink file={cv.files.pdf} format="PDF" variant="default" />
        <DownloadLink file={cv.files.docx} format="DOCX" variant="outline" />
        <Button asChild variant="secondary">
          <a href={`mailto:${cv.email}`}>Get in touch</a>
        </Button>
      </footer>
    </main>
  );
}

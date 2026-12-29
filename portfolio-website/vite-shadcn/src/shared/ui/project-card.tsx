// A portfolio piece in the masonry grid: thumbnail, industry, title, impact.
// "View Case Study" sits at the bottom of the thumbnail and appears on hover or
// keyboard focus, without dimming the cover; on touch screens, which
// have no hover, it is always visible.

import { Link } from "@tanstack/react-router";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { useReveal } from "@/shared/hooks/use-reveal";
import { Heading, Text } from "@/shared/ui/typography";

type ProjectCardProps = {
  title: string;
  industry: string;
  impact: string;
  thumbnail: { src: string; alt: string; width: number; height: number; board?: boolean };
  href: string;
  /** Under NDA: the image is blurred and labelled. */
  locked?: boolean;
  className?: string;
};

export function ProjectCard({ title, industry, impact, thumbnail, href, locked, className }: ProjectCardProps) {
  const { ref, shown } = useReveal();

  return (
    <article
      ref={ref}
      className={cn(
        "break-inside-avoid pb-6 motion-safe:transition-[opacity,translate] motion-safe:duration-700 motion-safe:ease-out",
        !shown && "motion-safe:translate-y-10 motion-safe:opacity-0",
        className
      )}
    >
      <Card className="group/project gap-0 rounded-3xl py-0 ring-0 [--card-spacing:--spacing(6)]">
        {/* `board` sets a transparent drawing on the dot grid the case hero uses. */}
        <div className={cn("relative overflow-hidden", thumbnail.board && "figure-board")}>
          <img
            src={thumbnail.src}
            alt={thumbnail.alt}
            width={thumbnail.width}
            height={thumbnail.height}
            className={cn(
              "block h-auto w-full",
              thumbnail.board && "aspect-4/3 object-contain p-6",
              "motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover/project:scale-105",
              locked && "blur-lg"
            )}
          />
          {locked && <Badge className="absolute top-4 left-4">NDA · request access</Badge>}
          <div className="absolute inset-0 flex items-end justify-center p-4 transition-opacity duration-300 group-focus-within/project:opacity-100 group-hover/project:opacity-100 [@media(hover:hover)]:opacity-0">
            <Button asChild variant="highlight" size="xl">
              <Link to={href} aria-label={`View Case Study: ${title}`}>
                View Case Study
              </Link>
            </Button>
          </div>
        </div>
        <CardContent className="flex flex-col items-start gap-3 py-6">
          <Badge variant="secondary">{industry}</Badge>
          <Heading level={3}>{title}</Heading>
          <Text variant="lead">{impact}</Text>
        </CardContent>
      </Card>
    </article>
  );
}

// Figures for the case study. A file that fails to load is replaced by a box of
// the same proportions showing its name.

import { useState } from "react";
import { AspectRatio } from "@/components/ui/aspect-ratio";
import { cn } from "@/lib/utils";
import { Text } from "@/shared/ui/typography";
import type { CaseImage, Media } from "./types";

type ImageProps = {
  base: string;
  image: CaseImage;
  eager?: boolean;
  /** Puts the image on a very light blue panel, so screens stand out from the page. */
  backed?: boolean;
  className?: string;
};

export function CaseImageView({ base, image, eager = false, backed = false, className }: ImageProps) {
  const [missing, setMissing] = useState(false);

  if (missing) {
    return (
      <AspectRatio
        ratio={image.width / image.height}
        role="img"
        aria-label={image.alt}
        className={cn("flex items-center justify-center rounded-lg border bg-muted p-4", className)}
      >
        <Text variant="muted">{image.file}</Text>
      </AspectRatio>
    );
  }

  const picture = (
    <img
      src={`${base}/${image.file}`}
      alt={image.alt}
      width={image.width}
      height={image.height}
      loading={eager ? "eager" : "lazy"}
      onError={() => setMissing(true)}
      className={cn("h-auto w-full rounded-lg", !backed && className)}
    />
  );

  if (!backed) return picture;

  return <div className={cn("rounded-xl bg-secondary p-3 md:p-6", className)}>{picture}</div>;
}

/** Narrower for tall or dense figures; "full" fills the box around it. */
const figureSizes = { full: "", medium: "max-w-md", small: "max-w-sm" } as const;

export function CaseFigure({ base, media, className }: { base: string; media: Media; className?: string }) {
  const single = media.type === "figure" ? media : undefined;
  const full = single?.size === "full";
  const wide = single?.wide;
  // Narrower than the column, so it sits in the middle with its caption.
  const narrow = single?.size === "medium" || single?.size === "small";

  return (
    <figure className={cn("flex flex-col gap-3", single?.size && figureSizes[single.size], wide && "md:col-span-2", narrow && "mx-auto w-full text-center", className)}>
      {media.type === "figure" ? (
        <CaseImageView
          base={base}
          image={media.image}
          backed={!wide}
          className={cn(full && "rounded-none")}
        />
      ) : (
        <div className="grid items-start gap-4 md:grid-cols-2">
          {media.images.map((image) => (
            <CaseImageView key={image.file} base={base} image={image} backed />
          ))}
        </div>
      )}
      {/* Under a full-width figure the caption stays on the column's left edge. */}
      {media.caption && (
        <figcaption className={cn(full && "px-6")}>
          <Text variant="articleCaption" className={cn("italic", full && "mx-auto max-w-3xl")}>
            <strong className="text-foreground">{media.caption.strong}</strong> {media.caption.text}
          </Text>
        </figcaption>
      )}
    </figure>
  );
}

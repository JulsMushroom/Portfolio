// An illustration with its caption. Without `src` it is a dashed box showing
// what to design; with `src` it is the image or video and the caption only.

import { useEffect, useRef } from "react";
import { AspectRatio } from "@/components/ui/aspect-ratio";
import type { Illustration } from "@/data/cases/types";
import { cn } from "@/lib/utils";
import { useReducedMotion } from "@/shared/hooks/use-reduced-motion";
import { Text } from "@/shared/ui/typography";

function Video({ src, label }: { src: string; label: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    if (reduced) ref.current?.pause();
    else void ref.current?.play().catch(() => {});
  }, [reduced]);

  return (
    <video
      ref={ref}
      src={src}
      aria-label={label}
      autoPlay={!reduced}
      controls={reduced}
      muted
      loop
      playsInline
      preload="metadata"
      className="h-auto w-full rounded-xl"
    />
  );
}

export function Figure({ figure, className }: { figure: Illustration; className?: string }) {
  const { id, title, brief, caption, src, compact, transparent, board, alt = caption } = figure;

  return (
    <figure id={id.toLowerCase()} className={cn("flex w-full flex-col gap-3", className)}>
      {!src ? (
        // Grows past 16:9 on narrow screens, so a long brief is never clipped.
        <AspectRatio
          ratio={16 / 9}
          className="flex flex-col items-center justify-center gap-3 rounded-xl border-2 border-dashed border-muted-foreground/40 p-6 text-center"
        >
          <Text variant="muted">{id}</Text>
          <Text variant="articleLarge">{title}</Text>
          <Text variant="muted" className="max-w-md">
            {brief}
          </Text>
        </AspectRatio>
      ) : src.endsWith(".mp4") ? (
        <Video src={src} label={caption} />
      ) : (
        // Opens the file itself, where it can be zoomed to read the detail.
        <a href={src} target="_blank" rel="noreferrer" aria-label={`Open ${title} full size`} className={cn("cursor-zoom-in rounded-xl", !transparent && "bg-figure p-4 md:p-12", compact && "md:py-6", board && "figure-board")}>
          <img src={src} alt={alt} loading="lazy" decoding="async" className={cn("h-auto w-full rounded-xl", compact && "mx-auto max-w-sm")} />
        </a>
      )}
      <figcaption>
        <Text variant="articleCaption" className="text-center italic">
          {caption}
        </Text>
      </figcaption>
    </figure>
  );
}

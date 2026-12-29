// A before → after contrast ratio. The verdict is an icon plus words, never
// colour alone.

import { ArrowRightIcon, CheckIcon, CircleCheckBigIcon, XIcon } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import type { Contrast, ContrastVerdict } from "@/data/cases/types";
import { Text } from "@/shared/ui/typography";

const verdicts: Record<ContrastVerdict, { icon: typeof XIcon; label: string }> = {
  fail: { icon: XIcon, label: "Fails AA" },
  large: { icon: CheckIcon, label: "Passes 3:1: large text and UI only" },
  pass: { icon: CircleCheckBigIcon, label: "Passes AA" },
};

function Ratio({ ratio, verdict }: Contrast["from"]) {
  const { icon: Icon, label } = verdicts[verdict];
  return (
    <span className="flex flex-col items-start gap-1">
      <span className="text-2xl font-semibold tracking-tight">{ratio}</span>
      <Badge variant="outline" className="h-auto whitespace-normal">
        <Icon aria-hidden />
        {label}
      </Badge>
    </span>
  );
}

export function ContrastPill({ contrast }: { contrast: Contrast }) {
  return (
    <div className="flex flex-col gap-3 rounded-xl bg-card p-4">
      <Text variant="articleLabel">{contrast.label}</Text>
      <div className="flex flex-wrap items-start gap-4">
        <Ratio {...contrast.from} />
        <ArrowRightIcon className="mt-2 size-5 shrink-0" aria-label="changed to" />
        <Ratio {...contrast.to} />
      </div>
    </div>
  );
}

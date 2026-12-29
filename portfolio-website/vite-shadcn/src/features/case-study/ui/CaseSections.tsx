// The body of an editorial case study: a headline per section, then its blocks.
// Text sits in a 680px column; figures run to 1100px.

import type { Block, CaseSection, Decision } from "@/data/cases/types";
import { Text } from "@/shared/ui/typography";
import { Callout } from "./Callout";
import { ContrastPill } from "./ContrastPill";
import { TermList } from "./Decisions";
import { Figure } from "./Figure";
import { inlineText } from "./inline-text";
import { Reading } from "./Section";
import { SectionHeading } from "./SectionHeading";

/** The same column as the other case study. */
const column = "mx-auto w-full max-w-3xl";

const fields: readonly (readonly [keyof Decision, string])[] = [
  ["context", "Context"],
  ["options", "Options"],
  ["choice", "Choice"],
  ["why", "Why"],
  ["tradeOff", "Trade-off"],
  ["outcome", "Outcome"],
];

/** Filled fields only, as the term list expects them. */
const toTerms = (decision: Decision) =>
  fields.flatMap(([key, term]) => {
    const value = decision[key];
    // The term list takes plain text, so inline-code marks are dropped.
    return value ? [{ term, description: value.replaceAll("`", ""), emphasis: key === "tradeOff" }] : [];
  });

const slug = (title: string) =>
  title
    .toLowerCase()
    .replace(/['’]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

function BlockView({ block }: { block: Block }) {
  switch (block.type) {
    case "paragraph":
      return (
        <Text variant="articleP" className={column}>
          {inlineText(block.text)}
        </Text>
      );
    case "list":
      return (
        <ul className={`${column} flex list-disc flex-col gap-3 pl-5 text-base leading-7`}>
          {block.items.map((item) => (
            <li key={item}>{inlineText(item)}</li>
          ))}
        </ul>
      );
    case "callout":
      return (
        <div className={column}>
          <Callout label={block.label} text={block.text} />
        </div>
      );
    case "contrast":
      return (
        <div className={`${column} flex flex-col gap-3`}>
          {block.items.map((item) => (
            <ContrastPill key={item.label} contrast={item} />
          ))}
        </div>
      );
    case "figure":
      return <Figure figure={block.figure} className="mx-auto my-4 max-w-[1100px]" />;
  }
}

export function CaseSections({ sections }: { sections: readonly CaseSection[] }) {
  return sections.map(({ title, decision, blocks }) => {
    const id = slug(title);
    // The number moves into the small label: "Decision 1: X" reads "DECISION 01 / X".
    const headline = decision ? title.replace(/^Decision \d+:\s*/, "") : title;

    return (
      <section key={id} aria-labelledby={id} className="flex flex-col gap-6">
        <Reading>
          <SectionHeading
            id={id}
            title={headline}
            eyebrow={decision && `Decision ${String(decision.number).padStart(2, "0")}`}
          />
        </Reading>
        {decision && (
          <Reading>
            <TermList terms={toTerms(decision)} emphasisClassName="bg-card text-card-foreground" />
          </Reading>
        )}
        {blocks.map((block, i) => (
          <BlockView key={i} block={block} />
        ))}
      </section>
    );
  });
}

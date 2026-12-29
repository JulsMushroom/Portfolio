// Section 05: the three filter questions and the pattern they produced.

import { CalendarClockIcon, HeartHandshakeIcon, TargetIcon } from "lucide-react";
import { Card, CardContent, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Text } from "@/shared/ui/typography";
import { IconCircle, Prose, Reading, Section } from "./Section";
import type { CaseStudy } from "./types";

/** One icon per question. */
const questionIcons = {
  bar: TargetIcon,
  twist: HeartHandshakeIcon,
  budget: CalendarClockIcon,
} as const;

export function Method({ method }: { method: CaseStudy["method"] }) {
  return (
    <Section {...method}>
      <Prose paragraphs={[method.intro]} />
      <Reading>
        <ol className="flex flex-col gap-4">
          {method.questions.map((question, i) => {
            const icon = questionIcons[question.icon];
            return (
              <li key={question.strong}>
                <Card>
                  <CardContent className="flex items-start gap-4">
                    <IconCircle icon={icon} />
                    <div className="flex flex-col gap-2">
                      <CardTitle>
                        <Text variant="articleLarge">
                          {i + 1}. {question.strong}
                        </Text>
                      </CardTitle>
                      {/* The card's gap spaces this, not the prose paragraph margin. */}
                      <Text variant="articleP" className="[&:not(:first-child)]:mt-0">
                        {question.text}
                      </Text>
                    </div>
                  </CardContent>
                </Card>
              </li>
            );
          })}
        </ol>
      </Reading>
      <Prose paragraphs={[method.patternIntro]} />
      <Reading>
        <Table aria-label={method.patternIntro} className="md:text-base">
          <TableHeader>
            <TableRow>
              {method.columns.map((column) => (
                <TableHead key={column} className="whitespace-normal first:pl-0">
                  {column}
                </TableHead>
              ))}
            </TableRow>
          </TableHeader>
          <TableBody>
            {method.rows.map(([feature, bar, twist]) => (
              <TableRow key={feature}>
                <TableHead scope="row" className="h-auto py-2 pl-0 whitespace-normal">
                  {feature}
                </TableHead>
                <TableCell className="whitespace-normal">{bar}</TableCell>
                <TableCell className="whitespace-normal">{twist}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Reading>
    </Section>
  );
}

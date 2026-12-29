import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Text } from "@/shared/ui/typography";
import { inlineText } from "./inline-text";

export function Callout({ label, text }: { label: string; text: string }) {
  return (
    <Alert role="note" className="rounded-xl p-5">
      <AlertTitle>
        <Text variant="articleLabel" as="span">
          {label}
        </Text>
      </AlertTitle>
      <AlertDescription className="mt-2 text-base leading-7 text-foreground">{inlineText(text)}</AlertDescription>
    </Alert>
  );
}

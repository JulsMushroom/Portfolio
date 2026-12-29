import { Link } from "@tanstack/react-router";
import { ArrowLeftIcon, ArrowRightIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";

export type NextCase = { title: string; href: string };

export function CaseNav({ next }: { next?: NextCase }) {
  return (
    <nav aria-label="Case studies" className="mx-auto flex w-full max-w-3xl flex-col gap-6">
      <Separator />
      <div className="flex flex-wrap items-center justify-between gap-4">
        <Button asChild variant="link" className="px-0 has-data-[icon=inline-start]:pl-0">
          <a href="/#work">
            <ArrowLeftIcon data-icon="inline-start" aria-hidden />
            Back to all work
          </a>
        </Button>
        {next && (
          <Button asChild variant="link" className="h-auto px-0 whitespace-normal has-data-[icon=inline-end]:pr-0">
            <Link to={next.href}>
              Next case: {next.title}
              <ArrowRightIcon data-icon="inline-end" aria-hidden />
            </Link>
          </Button>
        )}
      </div>
    </nav>
  );
}

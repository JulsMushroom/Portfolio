// Visible stub destination (P10) for "View Case Study" until the case study
// pages are designed. Reads the project from the route param (P3).

import { Link, useParams } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { Empty, EmptyContent, EmptyDescription, EmptyHeader, EmptyTitle } from "@/components/ui/empty";
import { projects as mockProjects, type Project } from "../_mocks/projects";

type Props = { projects?: Project[] };

export default function CaseStudyStubScreen({ projects = mockProjects }: Props) {
  const { id } = useParams({ strict: false }) as { id?: string };
  const project = projects.find((item) => item.id === id);

  return (
    <main className="flex min-h-svh items-center justify-center bg-background px-6">
      <Empty>
        <EmptyHeader>
          <EmptyTitle>{project?.title ?? "Case study"}</EmptyTitle>
          <EmptyDescription>This case study is not published yet.</EmptyDescription>
        </EmptyHeader>
        <EmptyContent>
          <Button asChild variant="outline">
            <a href="/#work">Back to work</a>
          </Button>
          <Button asChild variant="link">
            <Link to="/">Home</Link>
          </Button>
        </EmptyContent>
      </Empty>
    </main>
  );
}

// src/shared/ui/site-header.tsx
//
// DESIGNER-OWNED. The primary navigation bar shared by the home and CV pages:
// name on the left, links on the right (a Sheet menu below `lg`). Extracted from
// HomeScreen when the CV page became its second user (rule P7). Hidden in print.

import type { ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

export type NavItem = { label: string; href: string };

/** Anchors ("#work", "/#work") are plain links; everything else is a router link. */
export function PageLink({
  href,
  children,
  ...props
}: { href: string; children: ReactNode; className?: string }) {
  if (href.includes("#")) {
    return (
      <a href={href} {...props}>
        {children}
      </a>
    );
  }
  return (
    <Link to={href} {...props}>
      {children}
    </Link>
  );
}

type SiteHeaderProps = {
  name: string;
  navItems: NavItem[];
  className?: string;
};

/** Nav — 104px high on large screens (the home page's peek math depends on it). */
export function SiteHeader({ name, navItems, className }: SiteHeaderProps) {
  return (
    <header
      className={cn(
        "relative z-20 flex items-center justify-between px-6 py-5 lg:px-24 lg:py-10 print:hidden",
        className
      )}
    >
      <Button
        asChild
        variant="link"
        className="h-auto p-0 text-lg leading-6 font-medium tracking-tight text-foreground hover:no-underline lg:text-xl"
      >
        <PageLink href="/">{name}</PageLink>
      </Button>

      <nav aria-label="Primary" className="hidden items-center gap-10 lg:flex">
        {navItems.map((item) => (
          <Button
            key={item.label}
            asChild
            variant="link"
            className="h-auto p-0 text-base leading-6 font-normal text-foreground"
          >
            <PageLink href={item.href}>{item.label}</PageLink>
          </Button>
        ))}
      </nav>

      <Sheet>
        <SheetTrigger asChild>
          <Button
            variant="link"
            className="h-auto p-0 text-base leading-6 font-normal text-foreground lg:hidden"
          >
            Menu
          </Button>
        </SheetTrigger>
        <SheetContent side="right">
          <SheetHeader>
            <SheetTitle>{name}</SheetTitle>
          </SheetHeader>
          <nav aria-label="Mobile" className="flex flex-col gap-2 px-4">
            {navItems.map((item) => (
              <SheetClose key={item.label} asChild>
                <Button asChild variant="ghost" className="h-12 justify-start px-3 text-lg font-medium">
                  <PageLink href={item.href}>{item.label}</PageLink>
                </Button>
              </SheetClose>
            ))}
          </nav>
        </SheetContent>
      </Sheet>
    </header>
  );
}

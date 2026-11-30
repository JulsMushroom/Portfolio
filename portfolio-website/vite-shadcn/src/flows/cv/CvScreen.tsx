// src/flows/cv/CvScreen.tsx
//
// The /cv page: the shared site header on top of the CV document. Content comes
// from src/data/cv.ts via a prop default (P4); the CV itself, its <head> tags
// and JSON-LD are built from that one object.

import { cv as defaultCv } from "@/data/cv";
import type { Cv } from "@/data/cv.types";
import { CvDocument } from "@/shared/ui/cv-document";
import { SiteHeader, type NavItem } from "@/shared/ui/site-header";
import { siteNav } from "../_mocks/nav";

type Props = {
  cv?: Cv;
  navItems?: NavItem[];
};

export default function CvScreen({ cv = defaultCv, navItems = siteNav }: Props) {
  return (
    <div className="min-h-svh bg-background text-foreground">
      <SiteHeader name={cv.name} navItems={navItems} />
      <CvDocument cv={cv} />
    </div>
  );
}

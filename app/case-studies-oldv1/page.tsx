import type { Metadata } from "next";
import { CaseStudyArchiveOldv1 } from "@/components/case-studies/CaseStudyArchiveOldv1";
import { SITE } from "@/lib/schema";

/*
  oldv1: backup of /case-studies as it was on 29 Dec 2026, before the redesign. CaseStudyArchiveOldv1.tsx and
  lib/content/case-studies-hub-oldv1.ts must not be edited, and .cs-card in globals.css must stay. Noindex, canonical to
  the live page, not in the sitemap, no JSON-LD.
*/
export const metadata: Metadata = {
  title: { absolute: "Case Studies (oldv1 backup) | OMH" },
  robots: { index: false, follow: false },
  alternates: { canonical: `${SITE}/case-studies` },
};

export default function CaseStudiesOldv1Page() {
  return <CaseStudyArchiveOldv1 />;
}

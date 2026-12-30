import type { Metadata } from "next";
import {
  AboutAwardsOldv1,
  AboutCharityOldv1,
  AboutFinalCTAOldv1,
  AboutHeroOldv1,
  AboutStoryOldv1,
  AboutSustainabilityOldv1,
  AboutTeamOldv1,
} from "@/components/about/AboutSectionsOldv1";
import { SITE } from "@/lib/schema";

/*
  oldv1: backup of /about-us as it was on 30 Dec 2026, before the storyboard redesign. AboutSectionsOldv1.tsx and
  AboutTabs.tsx must not be edited; the copy is shared (lib/content/about.ts). Noindex, canonical to the live page,
  not in the sitemap.
*/
export const metadata: Metadata = {
  title: { absolute: "About us (oldv1 backup) | OMH" },
  robots: { index: false, follow: false },
  alternates: { canonical: `${SITE}/about-us` },
};

export default function AboutUsOldv1Page() {
  return (
    <main>
      <AboutHeroOldv1 />
      <AboutStoryOldv1 />
      <AboutAwardsOldv1 />
      <AboutSustainabilityOldv1 />
      <AboutCharityOldv1 />
      <AboutTeamOldv1 />
      <AboutFinalCTAOldv1 />
    </main>
  );
}

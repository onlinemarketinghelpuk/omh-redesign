import type { Metadata } from "next";
import {
  AiUgcAvatars,
  AiUgcCapabilities,
  AiUgcComparison,
  AiUgcCompliance,
  AiUgcFAQ,
  AiUgcFinalCTA,
  AiUgcFormats,
  AiUgcHero,
  AiUgcIndustries,
  AiUgcPlatforms,
  AiUgcProblems,
  AiUgcProcess,
  AiUgcShowcase,
  AiUgcSlider,
  AiUgcTestimonials,
  AiUgcVersus,
} from "@/components/services/AiUgcSectionsOldv1";
import { SITE } from "@/lib/schema";

/*
  oldv1: backup of /ai-ugc-video-ads as it was on 23 Dec 2026, before the client's "AI ugc draft V2" PDF.
  AiUgcSectionsOldv1.tsx, AiUgcVideoOldv1.tsx and lib/content/ai-ugc-video-ads-oldv1.ts must not be edited, and the
  .ugc-* rules in globals.css that only this page still uses (ring, panel, pulse) must stay. Noindex, canonical to the
  live page, not in the sitemap, no JSON-LD.
*/
export const metadata: Metadata = {
  title: { absolute: "AI UGC Video Ads (oldv1 backup) | OMH" },
  robots: { index: false, follow: false },
  alternates: { canonical: `${SITE}/ai-ugc-video-ads` },
};

export default function AiUgcVideoAdsOldv1Page() {
  return (
    <div className="service-page ugc-page">
      <AiUgcHero />
      <AiUgcSlider />
      <AiUgcShowcase />
      <AiUgcAvatars />
      <AiUgcProblems />
      <AiUgcIndustries />
      <AiUgcCapabilities />
      <AiUgcFormats />
      <AiUgcProcess />
      <AiUgcPlatforms />
      <AiUgcVersus />
      <AiUgcComparison />
      <AiUgcCompliance />
      <AiUgcTestimonials />
      <AiUgcFAQ />
      <AiUgcFinalCTA />
    </div>
  );
}

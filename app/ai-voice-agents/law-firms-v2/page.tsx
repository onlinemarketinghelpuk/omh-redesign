import type { Metadata } from "next";
import { AboutTeam } from "@/components/AboutTeam";
import { LandingExtrasScript } from "@/components/voice-agents/LandingExtrasScript";
import { type Runs, VoiceLanding, sectionsOf } from "@/components/voice-agents/VoiceLanding";
import { lawExtrasMarkup } from "@/lib/content/voice-law/extras";
import { lawAppsStrip, lawLandingV2Markup } from "@/lib/content/voice-law/landing-v2";
import { lawLegacyMarkup } from "@/lib/content/voice-law/legacy";
import { lawMarkup } from "@/lib/content/voice-law/markup";
import { SITE } from "@/lib/schema";
import { CityStrip } from "./CityStrip";
import "./law-v2.css";

/*
  Copy of /ai-voice-agents/law-firms for the client to approve (31 Dec 2026). The hero, the
  city strip and "How it works" differ (lib/content/voice-law/landing-v2.ts); Sample calls, Local cover and the breadcrumb
  are gone; every other section is the live page's own content.
  Kept out of search (noindex, canonical to the live page, not in the sitemap or menus). To go live: point
  components/voice-agents/LawPage.tsx at lawLandingV2Markup and law-v2.css, then delete this folder's page.
*/
export const metadata: Metadata = {
  title: { absolute: "AI Voice Agent for Law Firms (v2 for approval) | OMH" },
  robots: { index: false, follow: false },
  alternates: { canonical: `${SITE}/ai-voice-agents/law-firms` },
};

const fresh = sectionsOf(lawMarkup, "va-page");
const legacy = sectionsOf(lawLegacyMarkup, "va-page");
const v4 = sectionsOf(lawLandingV2Markup, "v4l");
const extras = sectionsOf(lawExtrasMarkup, "va-page");
// The software names in "Works alongside your case management" become moving logos; the live page keeps its pills.
fresh.byKey.set("features", fresh.byKey.get("features")!.replace(/<ul [^>]*aria-label="Software law firms use">[\s\S]*?<\/ul>/, lawAppsStrip));
legacy.byKey.delete("feedback"); // no Sample calls on this copy (client, 31 Dec 2026)

// The live page's order (LawPage.tsx), without Sample calls and Local cover.
const runs: Runs = [
  [v4, ["top"]],
  [fresh, ["what-is"]],
  [extras, ["reels", "day"]],
  [fresh, ["features"]],
  [v4, ["how"]],
  [fresh, ["use-cases"]],
  [legacy, ["roi-calculator"]],
  [fresh, ["pricing"]],
  [legacy, ["faq"]],
];

export default function LawFirmsV2Page() {
  return (
    <VoiceLanding
      runs={runs}
      page="/ai-voice-agents/law-firms-v2"
      demoTitle="Book a 30-minute demo for your law firm"
      demoAccent="for your law firm"
      about={<AboutTeam event="voice_law" law />}
    >
      <LandingExtrasScript />
      <CityStrip />
    </VoiceLanding>
  );
}

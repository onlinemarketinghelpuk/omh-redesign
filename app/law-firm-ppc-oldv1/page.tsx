import type { Metadata } from "next";
import { SITE } from "@/lib/schema";
import {
  LawPpcHero,
  LawPpcJourney,
  LawPpcOffer,
  LawPpcOtherServices,
  LawPpcPractice,
  LawPpcPricing,
  LawPpcProblem,
  LawPpcServices,
  LawPpcTeam,
} from "@/components/services/LawFirmPpcSectionsOldv1";
import { ServiceProcessTimeline } from "@/components/services/ServiceProcessTimeline";
import { ServiceFaqSection } from "@/components/services/ServiceFaqSection";
import { SiteTestimonials } from "@/components/Testimonials";
import { FinalCta } from "@/components/ui/FinalCta";
import { lawFirmPpc as c } from "@/lib/content/law-firm-ppc-oldv1";

/*
  oldv1: backup of /law-firm-ppc as it was on 10 Dec 2026 (git tag `law-firm-ppc-oldv1`), before the v2 draft
  (omh_legal_ppc_landing_page.html). LawFirmPpcSectionsOldv1.tsx, LawFirmPpcInteractiveOldv1.tsx and
  lib/content/law-firm-ppc-oldv1.ts must not be edited. Noindex, canonical to the live page, no JSON-LD.
*/
export const metadata: Metadata = {
  title: { absolute: "Law Firm PPC (oldv1 backup) | OMH" },
  robots: { index: false, follow: false },
  alternates: { canonical: `${SITE}/law-firm-ppc` },
};

export default function LawFirmPpcOldv1Page() {
  return (
    <div className="service-page">
      <LawPpcHero />
      <LawPpcProblem />
      <LawPpcServices />
      <LawPpcPractice />
      <LawPpcOffer />
      <LawPpcJourney />
      <ServiceProcessTimeline
        label={c.timeline.label}
        title={c.timeline.title}
        titleAccent={c.timeline.accent}
        body={c.timeline.body}
        steps={c.timeline.steps}
        tone="warm"
        labelStyle="dot"
        action={{ label: "Book a strategy call", event: "law_ppc_timeline_book" }}
      />
      <LawPpcPricing />
      <LawPpcOtherServices />
      <LawPpcTeam />
      <SiteTestimonials eventPrefix="law_ppc" labelStyle="dot" title="What clients say about working with OMH" titleAccent="working with OMH" />
      <ServiceFaqSection title="Frequently asked questions" titleAccent="questions" items={c.faqs} group="law-ppc-faq" labelStyle="dot" phoneEvent="law_ppc_faq_call" />
      <FinalCta title="Ready to see what your legal ad spend should be delivering?" titleAccent="legal ad spend" />
    </div>
  );
}

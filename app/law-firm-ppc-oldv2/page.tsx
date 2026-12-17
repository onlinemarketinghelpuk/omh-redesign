import type { Metadata } from "next";
import { SITE } from "@/lib/schema";
import {
  LawPpcHero,
  LawPpcJourney,
  LawPpcOffer,
  LawPpcPractice,
  LawPpcPricing,
  LawPpcProblem,
  LawPpcServices,
} from "@/components/services/LawFirmPpcSectionsOldv2";
import { ServiceFaqSection } from "@/components/services/ServiceFaqSection";
import { SiteTestimonials } from "@/components/Testimonials";
import { FinalCta } from "@/components/ui/FinalCta";
import { lawFirmPpc as c } from "@/lib/content/law-firm-ppc-oldv2";

/*
  oldv2: backup of /law-firm-ppc as it was on 17 Dec 2026, before the client's "PPC landing page v2" PDF notes.
  LawFirmPpcSectionsOldv2.tsx, LawFirmPpcInteractiveOldv2.tsx and lib/content/law-firm-ppc-oldv2.ts must not be edited.
*/
export const metadata: Metadata = {
  title: { absolute: "Law Firm PPC (oldv2 backup) | OMH" },
  robots: { index: false, follow: false },
  alternates: { canonical: `${SITE}/law-firm-ppc` },
};

export default function LawFirmPpcOldv2Page() {
  return (
    <div className="service-page">
      <LawPpcHero />
      <LawPpcProblem />
      <LawPpcJourney />
      <LawPpcServices />
      <LawPpcPractice />
      <LawPpcOffer />
      <LawPpcPricing />
      <SiteTestimonials eventPrefix="law_ppc" labelStyle="dot" title="What clients say about working with OMH" titleAccent="working with OMH" />
      <ServiceFaqSection title={c.faqTitle} titleAccent="managing partners" items={c.faqs} group="law-ppc-faq" labelStyle="dot" phoneEvent="law_ppc_faq_call" />
      <FinalCta title={c.finalCta.title} titleAccent={c.finalCta.accent} />
    </div>
  );
}

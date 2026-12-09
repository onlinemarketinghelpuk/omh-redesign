import type { Metadata } from "next";
import { JsonLd, defaultOgImages, faqSchema } from "@/lib/schema";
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
} from "@/components/services/LawFirmPpcSections";
import { ServiceProcessTimeline } from "@/components/services/ServiceProcessTimeline";
import { ServiceFaqSection } from "@/components/services/ServiceFaqSection";
import { SiteTestimonials } from "@/components/Testimonials";
import { FinalCta } from "@/components/ui/FinalCta";
import { lawFirmPpc as c } from "@/lib/content/law-firm-ppc";

export const metadata: Metadata = {
  title: { absolute: "Google Ads for UK Law Firms & Solicitors | Law Firm PPC | OMH" },
  description:
    "SRA-aware Google Ads and PPC management for UK law firms and solicitors. Turn high-intent legal searches into signed instructions. Free account review.",
  // Paid-ad landing page: kept out of Google (client, 9 Dec 2026). No canonical, and not in the sitemap.
  robots: { index: false, follow: true, googleBot: { index: false, follow: true } },
  alternates: { canonical: null }, // the layout default points at the homepage
  openGraph: { title: "Google Ads for UK Law Firms & Solicitors", images: defaultOgImages },
};

export default function LawFirmPpcPage() {
  return (
    <div className="service-page">
      <JsonLd data={faqSchema(c.faqs)} />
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

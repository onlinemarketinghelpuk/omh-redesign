import type { Metadata } from "next";
import { JsonLd, defaultOgImages, faqSchema } from "@/lib/schema";
import {
  LawPpcBlog,
  LawPpcForecastBand,
  LawPpcHero,
  LawPpcJourney,
  LawPpcPractice,
  LawPpcPricing,
  LawPpcProblem,
  LawPpcServices,
} from "@/components/services/LawFirmPpcSections";
import { ServiceFaqSection } from "@/components/services/ServiceFaqSection";
import { SiteTestimonials } from "@/components/Testimonials";
import { lawFirmPpc as c } from "@/lib/content/law-firm-ppc";

export const metadata: Metadata = {
  title: { absolute: "Google Ads for UK Law Firms & Solicitors | Law Firm PPC | OMH" },
  description:
    "SRA-compliant Google Ads and PPC management for UK law firms and solicitors. Based in Essex, Est. 2019. Turn high-intent legal searches into signed instructions.",
  // Paid-ad landing page: kept out of Google (client, 9 Dec 2026). No canonical, and not in the sitemap.
  robots: { index: false, follow: true, googleBot: { index: false, follow: true } },
  alternates: { canonical: null }, // the layout default points at the homepage
  openGraph: { title: "Google Ads for UK Law Firms & Solicitors", images: defaultOgImages },
};

/* v2 (10 Dec 2026), section order from the client's second draft, then the client's PDF notes (17 Dec 2026): audit
   pack removed, blog band in place of the closing CTA. Before: /law-firm-ppc-oldv2; before that: /law-firm-ppc-oldv1. */
export default function LawFirmPpcPage() {
  return (
    <div className="service-page">
      <JsonLd data={faqSchema(c.faqs)} />
      <LawPpcHero />
      <LawPpcProblem />
      <LawPpcJourney />
      <LawPpcServices />
      <LawPpcPractice />
      <LawPpcForecastBand />
      <LawPpcPricing />
      <SiteTestimonials eventPrefix="law_ppc" labelStyle="dot" title="What clients say about working with OMH" titleAccent="working with OMH" />
      <ServiceFaqSection title={c.faqTitle} titleAccent="managing partners" items={c.faqs} group="law-ppc-faq" labelStyle="dot" phoneEvent="law_ppc_faq_call" />
      <LawPpcBlog />
    </div>
  );
}

import type { Metadata } from "next";
import { SITE } from "@/lib/schema";
import { RelatedServices } from "@/components/RelatedServices";
import { ServiceCaseStudies } from "@/components/CaseStudies";
import {
  LocalSeoBenefits,
  LocalSeoFAQ,
  LocalSeoFinalCTA,
  LocalSeoFit,
  LocalSeoHero,
  LocalSeoMap,
  LocalSeoPricing,
  LocalSeoProcess,
  LocalSeoPromise,
  LocalSeoReviews,
  LocalSeoSignals,
  LocalSeoWhyOmh,
  LocalSeoWorkstreams,
} from "@/components/services/LocalSeoSectionsOldv1";

/*
  oldv1: backup of /local-seo as it was on 30 Nov 2026 (git tag `local-seo-oldv1`), before the "Final Local SEO
  Layouts" brief. Section and content copies (LocalSeoSectionsOldv1.tsx, lib/content/local-seo-oldv1.ts) must not
  be edited. Kept out of search (noindex, canonical to the live page, not in the sitemap). No JSON-LD: the live
  page publishes the Service/FAQ graph and this copy must not compete with it.
*/
export const metadata: Metadata = {
  title: { absolute: "Local SEO (oldv1 backup) | OMH" },
  robots: { index: false, follow: false },
  alternates: { canonical: `${SITE}/local-seo` },
};

export default function LocalSeoOldV1Page() {
  return (
    <div className="service-page service-page-local-seo">
      <LocalSeoHero />
      <LocalSeoMap />
      <LocalSeoWorkstreams />
      <LocalSeoFit />
      <LocalSeoSignals />
      <LocalSeoBenefits />
      <LocalSeoProcess />
      <LocalSeoPricing />
      <LocalSeoWhyOmh />
      <ServiceCaseStudies
        serviceId="seo"
        title="See local SEO services in action"
        body="How local SEO services, business-profile work, website improvements and measurement came together for small businesses working in defined service areas."
        limit={3}
      />
      <LocalSeoReviews />
      <LocalSeoPromise />
      <RelatedServices
        eventPrefix="local_seo"
        title="Useful services connected to local SEO"
        body="Local SEO services often depend on wider SEO work, clearer website pages and content that answers location-specific customer questions."
        links={[
          { title: "Search Engine Optimisation", href: "/seo-services", body: "Connect local SEO services with the wider technical, content and authority programme." },
          { title: "WordPress Development", href: "/wordpress-development", body: "Build or improve service and location pages with a clear route to enquiry." },
          { title: "Website Design", href: "/website-designs", body: "Give local landing pages and service pages a structure customers can actually act on." },
        ]}
      />
      <LocalSeoFAQ />
      <LocalSeoFinalCTA />
    </div>
  );
}

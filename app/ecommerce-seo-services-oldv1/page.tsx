import type { Metadata } from "next";
import { RelatedServices } from "@/components/RelatedServices";
import { SiteTestimonials } from "@/components/Testimonials";
import {
  EcommerceSeoBenefits,
  EcommerceSeoConsultant,
  EcommerceSeoFAQ,
  EcommerceSeoFinalCTA,
  EcommerceSeoFit,
  EcommerceSeoHero,
  EcommerceSeoPackages,
  EcommerceSeoPlatforms,
  EcommerceSeoProblems,
  EcommerceSeoProcess,
  EcommerceSeoPromise,
  EcommerceSeoResults,
  EcommerceSeoServices,
  EcommerceSeoWhy,
  EcommerceSeoWhyOmh,
} from "@/components/services/EcommerceSeoSectionsOldv1";
import { ecommerceSeo as page } from "@/lib/content/ecommerce-seo-oldv1";
import { SITE } from "@/lib/schema";

/*
  oldv1: backup of /ecommerce-seo-services as it was on 17 Dec 2026, before the client's "ecommerce-seo-mockup-v2" content.
  EcommerceSeoSectionsOldv1.tsx and lib/content/ecommerce-seo-oldv1.ts must not be edited. Noindex, canonical to the
  live page, no JSON-LD.
*/
export const metadata: Metadata = {
  title: { absolute: "Ecommerce SEO Services (oldv1 backup) | OMH" },
  robots: { index: false, follow: false },
  alternates: { canonical: `${SITE}/ecommerce-seo-services` },
};

export default function EcommerceSeoServicesOldv1Page() {
  return (
    <div className="service-page service-page-seo">
      <EcommerceSeoHero />
      <EcommerceSeoWhy />
      <EcommerceSeoServices />
      <EcommerceSeoFit />
      <EcommerceSeoProblems />
      <EcommerceSeoBenefits />
      <EcommerceSeoConsultant />
      <EcommerceSeoPlatforms />
      <EcommerceSeoProcess />
      <EcommerceSeoPackages />
      <EcommerceSeoWhyOmh />
      <EcommerceSeoResults />
      <SiteTestimonials eventPrefix="ecommerce_seo" />
      <EcommerceSeoPromise />
      <RelatedServices eventPrefix="ecommerce_seo" title={page.related.title} links={page.related.links} />
      <EcommerceSeoFAQ />
      <EcommerceSeoFinalCTA />
    </div>
  );
}

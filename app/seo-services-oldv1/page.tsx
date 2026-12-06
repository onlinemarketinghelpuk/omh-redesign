import type { Metadata } from "next";
import { SITE } from "@/lib/schema";
import { RelatedServices } from "@/components/RelatedServices";
import { ServiceCaseStudies } from "@/components/CaseStudies";
import {
  SeoAffordable,
  SeoFAQ,
  SeoFinalCTA,
  SeoHero,
  SeoMedia,
  SeoPackages,
  SeoProcess,
  SeoServicesGrid,
  SeoSmallBusiness,
  SeoTestimonials,
  SeoWhy,
} from "@/components/services/SeoServicesSectionsOldv1";

/*
  oldv1: backup of /seo-services as it was on 6 Dec 2026 (git tag `seo-services-oldv1`), before the "Final SEO Service
  Page Design" brief. Section and content copies (SeoServicesSectionsOldv1.tsx, lib/content/seo-landing-oldv1.ts) must
  not be edited. Kept out of search (noindex, canonical to the live page, not in the sitemap). No JSON-LD: the live
  page publishes the Service/FAQ graph and this copy must not compete with it.
*/
export const metadata: Metadata = {
  title: { absolute: "SEO Services (oldv1 backup) | OMH" },
  robots: { index: false, follow: false },
  alternates: { canonical: `${SITE}/seo-services` },
};

export default function SeoServicesOldV1Page() {
  return (
    <div className="service-page service-page-seo">
      <SeoHero />
      <SeoWhy />
      <SeoServicesGrid />
      <SeoMedia />
      <SeoAffordable />
      <SeoPackages />
      <SeoProcess />
      <SeoSmallBusiness />
      <ServiceCaseStudies
        serviceId="seo"
        title="SEO work alongside website and campaign delivery"
        body="Organic search projects delivered for UK businesses, with the website and campaign work that sat around them."
      />
      <SeoTestimonials />
      <RelatedServices
        eventPrefix="best_seo"
        title="Connect SEO with the website and campaigns it supports"
        body="Organic search works alongside the local presence, pages and paid campaigns visitors reach after a click."
        links={[
          { title: "Ecommerce SEO", href: "/ecommerce-seo-services", body: "Category, product and technical SEO for Shopify, WooCommerce and Magento stores, reported against organic revenue." },
          { title: "Local SEO", href: "/local-seo", body: "Google Business Profile, local pages, citations and reviews for businesses serving defined areas." },
          { title: "WordPress Development", href: "/wordpress-development", body: "Build or improve the pages and conversion journeys organic visitors land on." },
          { title: "Google Ads Management", href: "/google-adwords-ppc", body: "Cover high-intent searches with paid campaigns while organic visibility builds." },
        ]}
      />
      <SeoFAQ />
      <SeoFinalCTA />
    </div>
  );
}

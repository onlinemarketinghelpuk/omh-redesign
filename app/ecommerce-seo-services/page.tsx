import type { Metadata } from "next";
import { AboutTeam } from "@/components/AboutTeam";
import { RelatedServices } from "@/components/RelatedServices";
import {
  EcommerceSeoFAQ,
  EcommerceSeoFinalCTA,
  EcommerceSeoHero,
  EcommerceSeoJourney,
  EcommerceSeoPackages,
  EcommerceSeoPlatforms,
  EcommerceSeoProblems,
  EcommerceSeoResults,
  EcommerceSeoServices,
  EcommerceSeoTestimonials,
  EcommerceSeoWhyOmh,
} from "@/components/services/EcommerceSeoSections";
import { ecommerceSeo as page } from "@/lib/content/ecommerce-seo";
import { JsonLd, SITE, ServiceJsonLd, defaultOgImages } from "@/lib/schema";

const url = `${SITE}${page.path}`;

export const metadata: Metadata = {
  title: { absolute: page.seo.title },
  description: page.seo.description,
  alternates: { canonical: url },
  openGraph: { type: "website", locale: "en_GB", siteName: "Online Marketing Help", title: page.seo.ogTitle, description: page.seo.ogDescription, url, images: defaultOgImages },
  twitter: { card: "summary_large_image", title: page.seo.ogTitle, description: page.seo.ogDescription },
};

const breadcrumb = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: page.breadcrumb.map((item, index) => ({ "@type": "ListItem", position: index + 1, name: item.name, item: `${SITE}${item.href === "/" ? "/" : item.href}` })),
};

// Section order from the client's "ecommerce-seo-mockup-v2" HTML (17 Dec 2026). The previous page is at
// /ecommerce-seo-services-oldv1 (noindex).
export default function EcommerceSeoServicesPage() {
  return (
    <div className="service-page service-page-seo">
      <ServiceJsonLd path="/ecommerce-seo-services" />
      <JsonLd data={breadcrumb} />
      <EcommerceSeoHero />
      <EcommerceSeoProblems />
      <EcommerceSeoServices />
      <EcommerceSeoPlatforms />
      <EcommerceSeoJourney />
      <EcommerceSeoResults />
      <EcommerceSeoPackages />
      <EcommerceSeoWhyOmh />
      <EcommerceSeoTestimonials />
      <AboutTeam event="ecommerce_seo" />
      <EcommerceSeoFAQ />
      <EcommerceSeoFinalCTA />
      <RelatedServices eventPrefix="ecommerce_seo" title={page.related.title} titleAccent="connected to ecommerce SEO" links={page.related.links} />
    </div>
  );
}

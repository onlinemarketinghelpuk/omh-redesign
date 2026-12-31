import type { Metadata } from "next";
import { AboutTeam } from "@/components/AboutTeam";
import { ServiceJsonLd } from "@/lib/schema";
import { RelatedServices } from "@/components/RelatedServices";
import {
  SeoAffordable,
  SeoFAQ,
  SeoFinalCTA,
  SeoGroundwork,
  SeoHero,
  SeoMedia,
  SeoPackages,
  SeoProcess,
  SeoServicesGrid,
  SeoTestimonials,
  SeoWhy,
} from "@/components/services/SeoServicesSections";
import { bestSeoServices } from "@/lib/content/seo-landing";

const meta = bestSeoServices.meta!;

export const metadata: Metadata = {
  title: meta.title,
  description: meta.description,
  alternates: { canonical: `https://onlinemarketinghelp.co.uk${meta.path}` },
};

// Section order from the client's "Final SEO Service Page Design" brief (6 Dec 2026). The previous page is at
// /seo-services-oldv1 (noindex).
export default function SeoServicesPage() {
  return (
    <div className="service-page service-page-seo">
      <ServiceJsonLd path="/seo-services" />
      <SeoHero />
      <SeoGroundwork />
      <SeoWhy />
      <SeoServicesGrid />
      <SeoProcess />
      <SeoMedia />
      <SeoAffordable />
      <SeoPackages />
      <SeoTestimonials />
      <AboutTeam event="best_seo" />
      <SeoFAQ />
      <SeoFinalCTA />
      <RelatedServices
        eventPrefix="best_seo"
        title="Connect SEO with the website and campaigns it supports"
        body="Organic search performs best when it works alongside a strong local presence, well-built pages, paid campaigns and an active social presence."
        links={[
          { title: "Ecommerce SEO", href: "/ecommerce-seo-services", body: "Category, product and technical SEO for Shopify, WooCommerce and Magento stores, reported against organic revenue." },
          { title: "Local SEO", href: "/local-seo", body: "Google Business Profile, local pages, citations and reviews for businesses serving defined areas." },
          { title: "WordPress Development", href: "/wordpress-development", body: "Build or improve the pages and conversion journeys organic visitors land on." },
          { title: "Google Ads Management", href: "/google-adwords-ppc", body: "Cover high-intent searches with paid campaigns while organic visibility builds." },
          { title: "Social Media Marketing", href: "/social-media-marketing-services", body: "Organic social content and community management that keeps your brand visible to buyers between searches." },
          { title: "Facebook Marketing", href: "/facebook-marketing-agency", body: "Facebook campaigns that re-engage your organic visitors and reach new audiences who match your best customers." },
        ]}
      />
    </div>
  );
}

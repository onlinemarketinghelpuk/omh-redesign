import type { Metadata } from "next";
import {
  AiUgcAvatars,
  AiUgcCapabilities,
  AiUgcComparison,
  AiUgcCompliance,
  AiUgcFAQ,
  AiUgcFinalCTA,
  AiUgcFormats,
  AiUgcHero,
  AiUgcIndustries,
  AiUgcPlatforms,
  AiUgcProblems,
  AiUgcProcess,
  AiUgcShowcase,
  AiUgcSlider,
  AiUgcTestimonials,
  AiUgcVersus,
} from "@/components/services/AiUgcSections";
import { aiUgcVideoAds as page } from "@/lib/content/ai-ugc-video-ads";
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

// The first four sections are the client's restructure (22 Dec 2026); the rest follow their "Ai UGC draft" blueprint
// (21 Dec 2026), with five of them rebuilt from the screenshots in its second PDF (22 Dec 2026).
export default function AiUgcVideoAdsPage() {
  return (
    <div className="service-page ugc-page">
      <ServiceJsonLd path="/ai-ugc-video-ads" />
      <JsonLd data={breadcrumb} />
      <AiUgcHero />
      <AiUgcSlider />
      <AiUgcShowcase />
      <AiUgcAvatars />
      <AiUgcProblems />
      <AiUgcIndustries />
      <AiUgcCapabilities />
      <AiUgcFormats />
      <AiUgcProcess />
      <AiUgcPlatforms />
      <AiUgcVersus />
      <AiUgcComparison />
      <AiUgcCompliance />
      <AiUgcTestimonials />
      <AiUgcFAQ />
      <AiUgcFinalCTA />
    </div>
  );
}

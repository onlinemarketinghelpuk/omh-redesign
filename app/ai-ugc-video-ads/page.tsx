import type { Metadata } from "next";
import { AboutTeam } from "@/components/AboutTeam";
import {
  AiUgcComparison,
  AiUgcFAQ,
  AiUgcFinalCTA,
  AiUgcFreeVideo,
  AiUgcHero,
  AiUgcIndustries,
  AiUgcLaunch,
  AiUgcOffer,
  AiUgcPlatforms,
  AiUgcProblems,
  AiUgcProcess,
  AiUgcShowcase,
  AiUgcTestimonials,
  AiUgcWays,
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

// Order from the client's "AI ugc draft V2" PDF (23 Dec 2026). The page before it is at /ai-ugc-video-ads-oldv1 (noindex).
export default function AiUgcVideoAdsPage() {
  return (
    <div className="service-page ugc-page">
      <ServiceJsonLd path="/ai-ugc-video-ads" />
      <JsonLd data={breadcrumb} />
      <AiUgcHero />
      <AiUgcShowcase />
      <AiUgcProblems />
      <AiUgcIndustries />
      <AiUgcOffer />
      <AiUgcProcess />
      <AiUgcLaunch />
      <AiUgcPlatforms />
      <AiUgcWays />
      <AiUgcFreeVideo />
      <AiUgcComparison />
      <AiUgcTestimonials />
      <AboutTeam event="ai_ugc" />
      <AiUgcFAQ />
      <AiUgcFinalCTA />
    </div>
  );
}

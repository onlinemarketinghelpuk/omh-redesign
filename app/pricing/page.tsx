import type { Metadata } from "next";
import { PriceListFinalCta, PriceListHero } from "@/components/PriceListSections";
import { PricingExplorer } from "@/components/pricing/PricingExplorer";
import { mainPagePricing } from "@/lib/content/voice-pricing";

export const metadata: Metadata = {
  title: "All Services Price List",
  description:
    "Published package pricing for every Online Marketing Help service: WordPress and Shopify development, website maintenance, Google Ads, Amazon PPC, SEO, ecommerce SEO, local SEO, social media management, Facebook, Instagram, paid social and AI voice agents.",
  alternates: { canonical: "https://onlinemarketinghelp.co.uk/pricing" },
};

export default function PriceListPage() {
  return (
    <main>
      <PriceListHero />
      <PricingExplorer voice={{ plans: mainPagePricing.plans, notes: mainPagePricing.notes }} />
      <PriceListFinalCta />
    </main>
  );
}

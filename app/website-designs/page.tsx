import type { Metadata } from "next";
import { WebsiteDesignsPage } from "@/components/WebsiteDesignsSections";
import { websiteDesigns } from "@/lib/content/website-designs";

export const metadata: Metadata = {
  title: { absolute: websiteDesigns.seo.title },
  description: websiteDesigns.seo.description,
  alternates: { canonical: "https://onlinemarketinghelp.co.uk/website-designs" },
};

// Rendered per visit: the gallery reads ?industry= and ?page= (PortfolioGallery), so a shared filter link arrives with
// its designs already in the HTML. Prebuilt, the gallery would only appear once the JavaScript had run.
export const dynamic = "force-dynamic";

export default function Page() {
  return (
    <>
      <WebsiteDesignsPage />
    </>
  );
}

import type { Metadata } from "next";
import { CaseStudyArchive } from "@/components/case-studies/CaseStudyArchive";
import { hubStudies } from "@/lib/content/case-studies-hub";
import { JsonLd, SITE, defaultOgImages } from "@/lib/schema";
import { notFound } from "next/navigation";
import { CASE_STUDIES_LIVE, CASE_STUDIES_PREVIEW } from "@/lib/flags";

const title = "Digital Marketing Case Studies | SEO, PPC & Websites | OMH";
const description =
  "Real UK client case studies across websites, SEO and Google Ads. See the work we delivered, with dated and sourced results.";
const url = `${SITE}/case-studies`;

export const metadata: Metadata = !CASE_STUDIES_PREVIEW ? {} : {
  title: { absolute: title },
  // The Vercel preview is for review only.
  ...(!CASE_STUDIES_LIVE && { robots: { index: false, follow: false } }),
  description,
  alternates: { canonical: url },
  openGraph: { title, description, url, type: "website", locale: "en_GB", images: defaultOgImages },
};

// CollectionPage with an ItemList of the projects (brief), each linking to its page.
const collection = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  name: "Digital Marketing Case Studies",
  url,
  description,
  mainEntity: {
    "@type": "ItemList",
    numberOfItems: hubStudies.length,
    itemListElement: hubStudies.map((study, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: study.industry,
      url: `${url}/${study.slug}`,
    })),
  },
};

export default function CaseStudiesPage() {
  if (!CASE_STUDIES_PREVIEW) notFound();
  return (
    <>
      <JsonLd data={collection} />
      <CaseStudyArchive />
    </>
  );
}

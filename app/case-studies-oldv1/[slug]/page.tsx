import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CaseStudyDetailOldv1 } from "@/components/case-studies/CaseStudyDetailOldv1";
import { caseStudyDetails, getCaseStudyDetail } from "@/lib/content/case-study-details-oldv1";
import { SITE } from "@/lib/schema";

/* oldv1: backup of the eight /case-studies/[slug] pages as they were on 29 Dec 2026, before the redesign.
   CaseStudyDetailOldv1.tsx and lib/content/case-study-details-oldv1.ts must not be edited. Noindex, canonical to the
   live page, not in the sitemap. */
type Props = { params: Promise<{ slug: string }> };

export const generateStaticParams = () => caseStudyDetails.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  return {
    title: { absolute: "Case Study (oldv1 backup) | OMH" },
    robots: { index: false, follow: false },
    alternates: { canonical: `${SITE}/case-studies/${slug}` },
  };
}

export default async function CaseStudyOldv1Page({ params }: Props) {
  const study = getCaseStudyDetail((await params).slug);
  if (!study) notFound();
  return <CaseStudyDetailOldv1 study={study} />;
}

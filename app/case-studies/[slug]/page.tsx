import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CaseStudyPage } from "@/components/case-studies/CaseStudyPage";
import { CaseStudyDetail } from "@/components/case-studies/CaseStudyDetail";
import { caseStudyDetails, getCaseStudyDetail } from "@/lib/content/case-study-details";
import { allCaseStudyPages, getCaseStudyPage } from "@/lib/content/case-study-pages";
import { defaultOgImages } from "@/lib/schema";
import { CASE_STUDIES_LIVE, CASE_STUDIES_PREVIEW } from "@/lib/flags";

type Props = {
  params: Promise<{ slug: string }>;
};

// Not `dynamicParams = false`: once revalidateTag("posts") expires this page, Next 16
// treats the path as unknown and app/[...slug] caches "Coming soon" in its place.
// Unknown slugs still 404 through notFound() below.

export function generateStaticParams() {
  return [...caseStudyDetails, ...allCaseStudyPages].map((study) => ({ slug: study.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const canonical = `https://onlinemarketinghelp.co.uk/case-studies/${slug}`;
  // The anonymised pages (2 Dec 2026) show on the Vercel preview, noindexed until case studies go live.
  const detail = getCaseStudyDetail(slug);
  if (detail) {
    if (!CASE_STUDIES_PREVIEW) return {};
    const title = `${detail.title.join(" ")} | Case Study | OMH`;
    return {
      title: { absolute: title },
      description: detail.lede,
      alternates: { canonical },
      ...(!CASE_STUDIES_LIVE && { robots: { index: false, follow: false } }),
      openGraph: { title, description: detail.lede, url: canonical, type: "article", locale: "en_GB", images: defaultOgImages },
    };
  }
  // The older pages name their clients, so they stay off the preview.
  const page = getCaseStudyPage(slug);
  if (!page || !CASE_STUDIES_LIVE) return {};
  return {
    title: { absolute: page.metaTitle },
    description: page.metaDescription,
    alternates: { canonical },
    openGraph: { title: page.metaTitle, description: page.metaDescription, url: canonical, type: "article", locale: "en_GB", images: defaultOgImages },
  };
}

export default async function CaseStudyRoute({ params }: Props) {
  const { slug } = await params;
  const detail = getCaseStudyDetail(slug);
  if (detail) {
    if (!CASE_STUDIES_PREVIEW) notFound();
    return <CaseStudyDetail study={detail} />;
  }
  const page = getCaseStudyPage(slug);
  if (!page || !CASE_STUDIES_LIVE) notFound();
  return <CaseStudyPage study={page} />;
}

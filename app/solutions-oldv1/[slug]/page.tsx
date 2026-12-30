import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SolutionPageOldv1 } from "@/components/solutions/SolutionPageOldv1";
import { FinalCta } from "@/components/ui/FinalCta";
import { solutionOrder, solutions } from "@/lib/content/solutions";
import { SITE } from "@/lib/schema";

/* oldv1: the /solutions pages before the 30 Dec 2026 redesign. Noindex, canonical to the live page, not in the sitemap. */
export function generateStaticParams() {
  return solutionOrder.map((slug) => ({ slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const content = solutions[slug];
  if (!content) return {};
  return {
    title: { absolute: `${content.title} ${content.titleAccent} (oldv1 backup) | OMH` },
    robots: { index: false, follow: false },
    alternates: { canonical: `${SITE}/solutions/${slug}` },
  };
}

export default async function SolutionOldv1Page({ params }: Props) {
  const content = solutions[(await params).slug];
  if (!content) notFound();
  return (
    <>
      <SolutionPageOldv1 content={content} />
      <FinalCta id="enquire" title={content.final.title} titleAccent={content.final.accent} />
    </>
  );
}

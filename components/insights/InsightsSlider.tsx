import { ArrowRight } from "lucide-react";
import { coverFrame, InsightImage, shortDate } from "@/components/insights/ArchiveCard";
import { DeckSlider } from "@/components/ui/DeckSlider";
import { Heading } from "@/components/ui/Heading";
import { insightHref, type InsightIndexEntry } from "@/lib/content/insights-types";

/* The hero's slider: the featured articles moved in here from their own section (client, 28 Dec 2026). */
export function InsightsSlider({ posts }: { posts: InsightIndexEntry[] }) {
  return (
    <DeckSlider
      label="Featured and latest articles"
      noun="article"
      cards={posts.map((post, i) => ({
        key: post.slug,
        title: post.title,
        href: insightHref(post),
        content: (
          <>
            <span className={`${coverFrame} rounded-[10px]`}>
              <InsightImage post={post} priority={i === 0} sizes="(max-width: 1024px) 100vw, 45vw" />
            </span>
            <div className="flex flex-1 flex-col px-2 pb-3 pt-6 sm:px-5">
              <Heading size="h3" title={post.title} />
              <p className="mt-3 line-clamp-2 text-body leading-relaxed text-oninverse/75">{post.summary}</p>
              <div className="mt-auto flex flex-wrap items-center justify-between gap-x-6 gap-y-3 pt-5">
                <span className="text-sm text-oninverse/70">
                  {post.topic.name} · <time dateTime={post.publishedAt}>{shortDate(post.publishedAt)}</time> · {post.readingTime} min read
                </span>
                <span className="inline-flex items-center gap-2 font-semibold">
                  Read the insight
                  <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden />
                </span>
              </div>
            </div>
          </>
        ),
      }))}
    />
  );
}

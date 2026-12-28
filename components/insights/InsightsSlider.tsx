"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { coverFrame, InsightImage, shortDate } from "@/components/insights/ArchiveCard";
import { AiUgcGlow } from "@/components/services/AiUgcVideo";
import { Heading } from "@/components/ui/Heading";
import { insightHref, type InsightIndexEntry } from "@/lib/content/insights-types";

/* The hero's slider (client, 28 Dec 2026: the featured articles moved in here from their own section, "more modern"): a deck
   of black cards, the next two showing behind the front one (.ins-deck in globals.css places them by data-at). It turns by
   itself: the filling bar is a CSS animation and its end brings the next card, so it waits under the mouse, off screen
   (MotionGate) and for reduced motion without a timer. An arrow, a bar or a swipe stops it for good. */
export function InsightsSlider({ posts }: { posts: InsightIndexEntry[] }) {
  const [active, setActive] = useState(0);
  const [auto, setAuto] = useState(true);
  const touchX = useRef(0);
  const count = posts.length;
  if (!count) return null;

  const go = (index: number) => {
    setAuto(false);
    setActive((index + count) % count);
  };
  const arrow =
    "flex size-11 shrink-0 cursor-pointer items-center justify-center rounded-full border border-line bg-surface text-ink transition-colors duration-200 hover:border-amber hover:bg-amber hover:text-white";

  return (
    <div
      className="ins-deck min-w-0 touch-pan-y"
      role="group"
      aria-roledescription="carousel"
      aria-label="Featured and latest articles"
      onTouchStart={(event) => (touchX.current = event.changedTouches[0].clientX)}
      onTouchEnd={(event) => {
        const moved = event.changedTouches[0].clientX - touchX.current;
        if (Math.abs(moved) > 45) go(active + (moved < 0 ? 1 : -1));
      }}
    >
      <AiUgcGlow>
        <ul className="grid" aria-live={auto ? "off" : "polite"}>
          {posts.map((post, i) => {
            const behind = (i - active + count) % count;
            return (
              <li key={post.slug} inert={behind !== 0} data-at={count > 3 && behind === count - 1 ? "gone" : Math.min(behind, 3)} className="min-w-0 [grid-area:1/1]">
                <Link
                  href={insightHref(post)}
                  className="ugc-glow group flex h-full flex-col rounded-card border border-oninverse/15 bg-inverse p-3 text-oninverse shadow-[0_40px_80px_-48px_rgb(var(--accent-rgb)/0.9)] [--from-x:0%] [--from-y:100%]"
                >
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
                </Link>
              </li>
            );
          })}
        </ul>
      </AiUgcGlow>

      {count > 1 && (
        <div className="mt-4 flex items-center gap-3">
          <ul className="flex flex-1 gap-1.5">
            {posts.map((post, i) => (
              <li key={post.slug} className="flex-1">
                <button type="button" onClick={() => go(i)} aria-label={`Show article ${i + 1} of ${count}: ${post.title}`} aria-current={i === active ? "true" : undefined} className="flex min-h-11 w-full cursor-pointer items-center">
                  <span className="block h-1 w-full overflow-hidden rounded-full bg-ink/15">
                    {i <= active && (
                      <span
                        className={`block h-full rounded-full bg-amber ${i === active && auto ? "ins-deck__fill" : ""}`}
                        onAnimationEnd={() => setActive((active + 1) % count)}
                      />
                    )}
                  </span>
                </button>
              </li>
            ))}
          </ul>
          <button type="button" onClick={() => go(active - 1)} aria-label="Previous article" className={arrow}><ArrowLeft className="size-5" aria-hidden /></button>
          <button type="button" onClick={() => go(active + 1)} aria-label="Next article" className={arrow}><ArrowRight className="size-5" aria-hidden /></button>
        </div>
      )}
    </div>
  );
}

"use client";

import Image from "next/image";
import Link from "next/link";
import { insightHref, type InsightIndexEntry } from "@/lib/content/insights-types";

// Shared by the server-rendered hub and the client-side archive filter.

/** One frame for every cover, so titles line up along a row. Covers carry text, so one of another shape is fitted whole;
    only a near match (16:9) fills the frame, which trims 3% of its empty edge. */
export const coverFrame = "relative block aspect-[40/21] overflow-hidden bg-black";

export function InsightImage({ post, priority = false }: { post: InsightIndexEntry; priority?: boolean }) {
  if (!post.featuredImage) {
    return <span className="absolute inset-0 bg-[radial-gradient(circle_at_72%_24%,rgb(var(--accent-rgb)/0.24),transparent_28%),linear-gradient(145deg,var(--color-soft),var(--color-soft-dark))]" />;
  }

  const { width, height } = post.featuredImage;
  const fills = !width || !height || Math.abs((width / height) * (21 / 40) - 1) < 0.08;

  return (
    <Image
      src={post.featuredImage.src}
      alt={post.featuredImage.alt}
      fill
      priority={priority}
      sizes="(max-width: 1024px) 100vw, 62vw"
      className={`${fills ? "object-cover" : "object-contain"} transition-transform duration-700 ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-[1.035]`}
    />
  );
}

const date = new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });

/** One article in the archive. `large` ones also show the summary (from 1024px, where they are the wider cards). */
export function ArchiveCard({ post, large }: { post: InsightIndexEntry; large: boolean }) {
  return (
    <Link href={insightHref(post)} className="group block rounded-card">
      <span className={`${coverFrame} rounded-card transition-shadow duration-300 group-hover:shadow-[0_28px_50px_-28px_rgb(var(--accent-rgb)/0.9)]`}>
        <InsightImage post={post} />
      </span>
      <span className="mt-5 flex flex-wrap items-center gap-x-2.5 text-sm text-muted">
        <span className="font-semibold text-amber-deep">{post.topic.name}</span>
        <span aria-hidden>·</span>
        <time dateTime={post.publishedAt}>{date.format(new Date(post.publishedAt))}</time>
        <span aria-hidden>·</span>
        <span>{post.readingTime} min read</span>
      </span>
      <h3 className={`mt-2 text-balance font-sans font-semibold leading-snug transition-colors duration-300 group-hover:text-amber-deep ${large ? "text-h4 lg:text-h3 lg:leading-tight" : "text-h4"}`}>{post.title}</h3>
      {large && <span className="mt-3 block text-body leading-relaxed text-ink/70 max-lg:hidden">{post.summary}</span>}
    </Link>
  );
}

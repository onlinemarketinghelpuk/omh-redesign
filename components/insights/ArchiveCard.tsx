import Image from "next/image";
import Link from "next/link";
import { insightHref, type InsightIndexEntry } from "@/lib/content/insights-types";

// Shared by the server-rendered hub and the client-side archive filter. No "use client" here: the server would then get
// a reference instead of the text of coverFrame, and the featured picture would lose its frame and fill the page.

/** One frame for every cover, so titles line up along a row. Covers carry text, so one of another shape is fitted whole;
    only a near match (16:9) fills the frame, which trims 3% of its empty edge. */
export const coverFrame = "relative block aspect-[40/21] overflow-hidden bg-black";

export function InsightImage({ post, sizes, priority = false }: { post: InsightIndexEntry; sizes: string; priority?: boolean }) {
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
      sizes={sizes}
      className={`${fills ? "object-cover" : "object-contain"} transition-transform duration-700 ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-[1.035]`}
    />
  );
}

const date = new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });
export const shortDate = (value: string) => date.format(new Date(value));

/** One article in the archive. */
export function ArchiveCard({ post }: { post: InsightIndexEntry }) {
  return (
    <Link href={insightHref(post)} className="surface-card group flex h-full flex-col overflow-hidden rounded-card border border-line bg-surface">
      <span className={coverFrame}>
        <InsightImage post={post} sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw" />
      </span>
      <div className="flex flex-1 flex-col p-6">
        <span className="text-sm font-semibold text-amber-deep dark:text-ink/80">{post.topic.name}</span>
        <h3 className="mt-2 text-balance font-sans text-h4 font-semibold leading-snug transition-colors duration-300 group-hover:text-amber-deep">{post.title}</h3>
        <span className="mt-3 line-clamp-2 text-body leading-relaxed text-ink/70">{post.summary}</span>
        <span className="mt-auto flex items-center gap-2 pt-5 text-sm text-muted">
          <time dateTime={post.publishedAt}>{shortDate(post.publishedAt)}</time>
          <span aria-hidden>·</span>
          <span>{post.readingTime} min read</span>
        </span>
      </div>
    </Link>
  );
}

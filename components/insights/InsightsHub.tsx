import type { CSSProperties } from "react";
import Image from "next/image";
import Link from "next/link";
import { Building2, ChartNoAxesCombined, FileText, MessagesSquare, MonitorSmartphone, MousePointerClick, TextSearch, type LucideIcon } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { coverFrame, InsightImage } from "@/components/insights/ArchiveCard";
import { InsightMeta } from "@/components/insights/InsightMeta";
import { InsightsArchive } from "@/components/insights/InsightsArchive";
import { AiUgcGlow } from "@/components/services/AiUgcVideo";
import { ServiceBand as Band } from "@/components/services/ServiceBand";
import { ArrowRight } from "@/components/ui/Button";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { FinalCta } from "@/components/ui/FinalCta";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { getFeaturedInsights, getInsightTopics, getInsightsIndex } from "@/lib/sanity/insights";
import { archiveHref, insightHref, type InsightIndexEntry, type InsightTopic } from "@/lib/content/insights-types";

/* The page (client, 28 Dec 2026, in the spirit of /ai-ugc-video-ads but with its own layout): a black hero built round the
   search, one lead story, topics sized by how much we have written on each, then the archive. The article covers all look
   alike, so they show in three places only: the hero's wall, the lead story and the archive. */

/* The newest covers on the inside of a slowly turning cylinder (.ins-wall in globals.css). Decoration for sighted mouse
   users: every article in it is also in the archive below, so it is hidden from screen readers and the Tab order. */
function CoverWall({ posts }: { posts: InsightIndexEntry[] }) {
  return (
    <div className="ins-wall" style={{ "--n": posts.length } as CSSProperties} aria-hidden>
      <div className="ins-wall__ring">
        {posts.map((post, i) => (
          <Link key={post.slug} href={insightHref(post)} tabIndex={-1} className="ins-wall__card" style={{ "--i": i } as CSSProperties}>
            {post.featuredImage && (
              // The ones in view first: number 0 faces the reader, the rest go round both ways.
              <Image src={post.featuredImage.src} alt="" fill sizes="(max-width: 640px) 320px, 480px" loading={Math.min(i, posts.length - i) < 3 ? "eager" : "lazy"} className="object-cover" />
            )}
          </Link>
        ))}
      </div>
    </div>
  );
}

/* One wide lead story, then the other featured posts as words only. */
function FeaturedStories({ posts }: { posts: InsightIndexEntry[] }) {
  const [lead, ...picks] = posts;
  if (!lead) return null;

  return (
    <Band label="Featured insights" tone="white">
      <Reveal>
        <SectionHeader title="Guides worth reading first" accent="reading first" body="Useful when you are planning the work, and when you need to challenge it." />
        <AiUgcGlow>
          <Link
            href={insightHref(lead)}
            className="ugc-glow group mt-header grid items-center gap-x-10 rounded-card bg-inverse p-3 text-oninverse [--from-x:0%] [--from-y:100%] lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]"
          >
            <span className={`${coverFrame} rounded-[10px] border border-oninverse/12 lg:order-2`}>
              <InsightImage post={lead} />
            </span>
            <span className="block p-card-lg max-lg:px-3 max-lg:pb-4 lg:pr-0">
              <InsightMeta post={lead} inverse />
              <h3 className="mt-5 text-balance font-sans text-h3 font-semibold">{lead.title}</h3>
              <span className="mt-4 block text-body leading-relaxed text-oninverse/75">{lead.summary}</span>
              <span className="mt-7 inline-flex items-center gap-2 font-semibold">
                Read the insight
                <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
              </span>
            </span>
          </Link>
        </AiUgcGlow>
        <ul className="mt-(--gap-grid) grid gap-grid lg:grid-cols-3">
          {picks.map((post) => (
            <li key={post.slug}>
              <Link href={insightHref(post)} className="group flex h-full flex-col rounded-card border border-line p-card-lg transition-colors duration-300 hover:border-amber">
                <InsightMeta post={post} />
                <h3 className="mt-4 text-balance font-sans text-h4 font-semibold transition-colors duration-300 group-hover:text-amber-deep">{post.title}</h3>
                <span className="mt-3 block text-body leading-relaxed text-ink/70">{post.summary}</span>
                <span className="mt-auto inline-flex items-center gap-2 pt-6 font-semibold text-amber-deep">
                  Read the insight
                  <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </Reveal>
    </Band>
  );
}

const topicIcons: Record<string, LucideIcon> = {
  "websites-ecommerce": MonitorSmartphone,
  seo: TextSearch,
  "paid-advertising": MousePointerClick,
  "strategy-measurement": ChartNoAxesCombined,
  "social-content": MessagesSquare,
  "agency-news": Building2,
};

/* The way into the archive by topic. Topics come biggest first: the two we have written most about get wide cards with
   three newest titles, the rest one. The whole card filters the archive; each title opens its article. */
function TopicCards({ topics, posts }: { topics: Array<InsightTopic & { postCount: number }>; posts: InsightIndexEntry[] }) {
  return (
    <Band label="Topics" tone="dark" labelStyle="centered">
      <Reveal>
        <SectionHeader title="Browse by topic" accent="by topic" align="center" inverse accentClassName="text-amber" className="mx-auto" />
        <AiUgcGlow>
          <ul className="mt-header grid gap-grid sm:grid-cols-2 lg:grid-cols-4">
            {topics.map((topic, i) => {
              const Icon = topicIcons[topic.slug] ?? FileText;
              const wide = i < 2;
              return (
                <li key={topic.slug} className={wide ? "sm:col-span-2" : ""}>
                  <div className={`ugc-glow group relative flex h-full flex-col rounded-card border border-oninverse/15 p-card-lg ${wide ? "" : "[--from-x:100%] [--from-y:100%]"}`}>
                    <div className="flex items-center gap-4">
                      <span className="flex size-12 shrink-0 items-center justify-center rounded-[12px] bg-amber text-white"><Icon className="size-5" aria-hidden /></span>
                      <h3 className={`font-sans font-semibold leading-tight ${wide ? "text-h3" : "text-h4"}`}>
                        <Link href={`${archiveHref({ topic: topic.slug })}#archive`} className="after:absolute after:inset-0 after:rounded-card">{topic.name}</Link>
                      </h3>
                    </div>
                    <ul className="mt-6 grid gap-1">
                      {posts.filter((post) => post.topic.slug === topic.slug).slice(0, wide ? 3 : 1).map((post) => (
                        <li key={post.slug}>
                          <Link href={insightHref(post)} className="relative z-10 -mx-2 flex min-h-11 items-center rounded-lg px-2 py-2 text-body leading-snug text-oninverse/75 transition-colors duration-200 hover:bg-oninverse/10 hover:text-oninverse">{post.title}</Link>
                        </li>
                      ))}
                    </ul>
                    <span className="mt-auto inline-flex items-center gap-2 pt-5 font-semibold" aria-hidden>
                      {topic.postCount === 1 ? "See 1 article" : `See all ${topic.postCount} articles`}
                      <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
                    </span>
                  </div>
                </li>
              );
            })}
          </ul>
        </AiUgcGlow>
      </Reveal>
    </Band>
  );
}

export async function InsightsHub({ topic = "", query = "", page = 1 }: { topic?: string; query?: string; page?: number }) {
  const [posts, topics, featured] = await Promise.all([getInsightsIndex(), getInsightTopics(), getFeaturedInsights()]);

  return (
    <>
      <InsightsArchive
        entries={posts}
        topics={topics}
        activeTopic={topics.some((candidate) => candidate.slug === topic) ? topic : ""}
        initialQuery={query.trim()}
        initialPage={Math.max(1, Math.floor(page))}
        intro={
          <>
            <Breadcrumbs center items={[{ name: "Home", href: "/" }, { name: "Insights" }]} className="mb-7" />
            <Eyebrow light>Insights</Eyebrow>
            <h1 className="mx-auto mt-label max-w-4xl text-balance font-sans text-h1 font-semibold">
              Practical thinking for <span className="text-amber-deep">better marketing decisions</span>
            </h1>
            <p className="mx-auto mt-6 max-w-3xl text-balance text-lead leading-relaxed text-ink/85">
              Plain-English guidance on websites, SEO, paid media and digital growth, written to help you judge options, ask
              better questions and choose the clearest next step.
            </p>
          </>
        }
        wall={<CoverWall posts={posts.slice(0, 16)} />}
        curated={<><FeaturedStories posts={featured} /><TopicCards topics={topics} posts={posts} /></>}
      />
      <FinalCta title="Need help applying this to your business?" titleAccent="applying this to your business?" />
    </>
  );
}

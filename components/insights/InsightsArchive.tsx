"use client";

import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { flushSync } from "react-dom";
import Link from "next/link";
import { Search } from "lucide-react";
import { ArchiveCard } from "@/components/insights/ArchiveCard";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { HighlightedText } from "@/components/ui/SectionHeader";
import { archiveHref, insightHref, type InsightIndexEntry, type InsightTopic } from "@/lib/content/insights-types";

// The hero's search box and the archive share one search, so they live in one client component; everything between them
// (intro, wall, curated) is handed in already rendered. The archive filters as you type. The server still renders the
// first paint from the URL, so a shared or crawled /insights?q=... is correct without JavaScript.

const pageSize = 12;
const suggested = 4; // five run past the fold on a laptop
// Each finds a good number of articles; check that when changing them.
const tries = ["Law firms", "AI receptionist", "Google Ads", "Local SEO"];

/* Every word has to be there, in any order; a short one ("AI", "SEO") only at the start of a word, or "AI" would find
   "email". Articles with all the words in the title come first, newest first within each group. */
function searchPosts(entries: InsightIndexEntry[], query: string) {
  const words = query.toLocaleLowerCase("en-GB").split(/\s+/).filter(Boolean);
  if (!words.length) return entries;
  const has = (text: string) => {
    const padded = " " + text.toLocaleLowerCase("en-GB").replace(/[^\p{L}\p{N}&£.]+/gu, " ");
    return words.every((word) => padded.includes(word.length > 3 ? word : " " + word));
  };
  const found = entries.filter((post) => has([post.title, post.summary, post.topic.name, ...post.categories.map((c) => c.name)].join(" ")));
  return [...found.filter((post) => has(post.title)), ...found.filter((post) => !has(post.title))];
}

const toArchive = () => {
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  document.getElementById("archive")?.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
};

/* The hero's search: matching articles drop down as you type, and Enter goes to the full list in the archive. */
function HeroSearch({ query, setQuery, found, total }: { query: string; setQuery: (query: string) => void; found: InsightIndexEntry[]; total: number }) {
  const [open, setOpen] = useState(false);
  const input = useRef<HTMLInputElement>(null);
  const asked = query.trim();
  const showAll = () => {
    setOpen(false);
    input.current?.blur(); // puts the phone keyboard away
    toArchive();
  };

  return (
    <div className="mx-auto mt-9 max-w-2xl">
      <form
        action="/insights#archive"
        role="search"
        className="relative text-left"
        onSubmit={(event) => {
          event.preventDefault();
          showAll();
        }}
        onKeyDown={(event) => {
          if (event.key !== "Escape" || !open || !asked) return;
          event.preventDefault(); // or the browser clears the box as well
          setOpen(false);
        }}
        onBlur={(event) => !event.currentTarget.contains(event.relatedTarget) && setOpen(false)}
      >
        <div className="flex items-center rounded-card bg-oninverse p-2 text-inverse shadow-[0_24px_70px_-24px_rgb(var(--accent-rgb)/0.95)] focus-within:outline-2 focus-within:outline-offset-3 focus-within:outline-amber">
          <Search className="ml-3 size-5 shrink-0 text-inverse/60 max-sm:ml-2" aria-hidden />
          <label htmlFor="insights-hero-search" className="sr-only">Search insights</label>
          <input
            ref={input}
            id="insights-hero-search"
            name="q"
            type="search"
            enterKeyHint="search"
            autoComplete="off"
            value={query}
            onFocus={() => setOpen(true)}
            onChange={(event) => {
              setQuery(event.target.value);
              setOpen(true);
            }}
            placeholder={`Search ${total} articles`}
            className="min-h-11 min-w-0 flex-1 bg-transparent px-3 text-body outline-none placeholder:text-inverse/60"
          />
          <button type="submit" className="btn-primary max-sm:px-4!">Search</button>
        </div>
        {open && asked && (
          <div className="absolute inset-x-0 top-full z-20 mt-2 overflow-hidden rounded-card border border-oninverse/20 bg-inverse p-2 text-oninverse shadow-2xl">
            {found.length > 0 ? (
              <ul>
                {found.slice(0, suggested).map((post, i) => (
                  <li key={post.slug} className={i > 2 ? "max-sm:hidden" : ""}>
                    <Link href={insightHref(post)} className="block rounded-lg px-3 py-2.5 transition-colors duration-200 hover:bg-oninverse/10 focus-visible:bg-oninverse/10">
                      <span className="block font-sans text-base font-semibold leading-snug">{post.title}</span>
                      <span className="mt-0.5 block text-sm text-oninverse/65">{post.topic.name} · {post.readingTime} min read</span>
                    </Link>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="px-3 py-2.5 text-body text-oninverse/75">No articles match “{asked}”. Try a broader word.</p>
            )}
            {found.length > 0 && (
              <button type="button" onClick={showAll} className="mt-1 min-h-11 w-full cursor-pointer rounded-lg bg-oninverse/10 px-3 text-left font-semibold transition-colors duration-200 hover:bg-oninverse/20">
                {found.length === 1 ? "See 1 result" : `See all ${found.length} results`}
              </button>
            )}
          </div>
        )}
      </form>
      <ul className="mt-4 flex flex-wrap items-center justify-center gap-x-1 text-sm text-ink/70" aria-label="Searches to try">
        <li aria-hidden className="mr-1">Try</li>
        {tries.map((words) => (
          <li key={words}>
            <button
              type="button"
              onClick={() => {
                setQuery(words);
                setOpen(true);
                input.current?.focus();
              }}
              className="min-h-11 cursor-pointer rounded-lg px-2 font-semibold text-ink underline decoration-ink/35 underline-offset-4 transition-colors duration-200 hover:decoration-ink"
            >
              {words}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function InsightsArchive({
  entries,
  topics,
  activeTopic,
  initialQuery,
  initialPage,
  intro,
  wall,
  curated,
}: {
  entries: InsightIndexEntry[];
  topics: Array<InsightTopic & { postCount: number }>;
  activeTopic: string;
  initialQuery: string;
  initialPage: number;
  /** The hero's words, above the search. */
  intro: ReactNode;
  /** The hero's picture, under the search. */
  wall: ReactNode;
  /** The sections between hero and archive; not shown on a filtered address. */
  curated: ReactNode;
}) {
  const [query, setQuery] = useState(initialQuery);
  const [page, setPage] = useState(initialPage);
  // A topic is a new address for the same component: start its list at page 1.
  const [seenTopic, setSeenTopic] = useState(activeTopic);
  if (seenTopic !== activeTopic) {
    setSeenTopic(activeTopic);
    setPage(1);
  }

  const cleanQuery = query.trim();
  const matches = useMemo(() => searchPosts(entries, cleanQuery), [entries, cleanQuery]);
  const filtered = activeTopic ? matches.filter((post) => post.topic.slug === activeTopic) : matches;

  const pageCount = Math.max(1, Math.ceil(filtered.length / pageSize));
  const currentPage = Math.min(Math.max(1, page), pageCount);
  const pagePosts = filtered.slice((currentPage - 1) * pageSize, currentPage * pageSize);
  const resultStart = filtered.length ? (currentPage - 1) * pageSize + 1 : 0;
  const search = (words: string) => {
    setQuery(words);
    setPage(1);
  };

  // Keep the address bar shareable without navigating — replace, so typing does
  // not fill the back button with one entry per keystroke.
  useEffect(() => {
    const timer = setTimeout(() => {
      window.history.replaceState(
        null,
        "",
        archiveHref({ topic: activeTopic, query: cleanQuery, page: currentPage }) + window.location.hash,
      );
    }, 250);
    return () => clearTimeout(timer);
  }, [cleanQuery, currentPage, activeTopic]);

  // Page buttons sit at the bottom of the list: take the reader back up to its top, measured on the new page.
  function goToPage(number: number) {
    flushSync(() => setPage(number));
    toArchive();
  }

  const heading = cleanQuery
    ? `Results for “${cleanQuery}”`
    : (topics.find((candidate) => candidate.slug === activeTopic)?.name ?? "Browse the archive");

  return (
    <>
      {/* z-10: the search's drop-down may hang over the next section on a phone. */}
      <section suppressHydrationWarning className="law-hero ins-hero relative isolate z-10">
        <div className="section-hero" style={{ paddingTop: "calc(var(--hero-pt) + 85px)" }}>
          <div className="container-omh text-center">
            <div className="hero-in">
              {/* The first screen: the same fade as <Reveal>, but from the first paint instead of after the JavaScript. */}
              <div className="rv in rv-now relative z-10">
                {intro}
                <HeroSearch query={query} setQuery={search} found={matches} total={entries.length} />
              </div>
            </div>
          </div>
          {wall}
        </div>
      </section>

      {/* By the address, not by what is being typed: sections that vanish at the first letter would throw the list away
          from under the reader. */}
      {!activeTopic && !initialQuery && curated}

      <section id="archive" className="scroll-mt-16 bg-warm">
        <div className="container-omh section-md">
          <div className="flex items-end justify-between gap-10 max-lg:block">
            <div>
              <Eyebrow>{activeTopic || cleanQuery ? "Filtered archive" : "All insights"}</Eyebrow>
              <h2 className="mt-label font-sans text-h2 font-semibold"><HighlightedText text={heading} /></h2>
              <p role="status" className="mt-3 text-body text-muted tabular-nums">
                {filtered.length > pageSize
                  ? `Showing ${resultStart} to ${resultStart + pagePosts.length - 1} of ${filtered.length} articles`
                  : `${filtered.length} ${filtered.length === 1 ? "article" : "articles"}`}
              </p>
            </div>

            <form
              action="/insights#archive"
              onSubmit={(event) => {
                event.preventDefault();
                (document.activeElement as HTMLElement | null)?.blur();
              }}
              role="search"
              className="field-shell flex w-full max-w-[430px] items-center rounded-button border border-line bg-surface p-1 transition-colors max-lg:mt-7 max-lg:max-w-none"
            >
              {activeTopic && <input type="hidden" name="topic" value={activeTopic} />}
              <Search className="ml-3 size-5 shrink-0 text-muted" aria-hidden />
              <label htmlFor="insights-search" className="sr-only">Search the archive</label>
              <input
                id="insights-search"
                name="q"
                type="search"
                enterKeyHint="search"
                autoComplete="off"
                value={query}
                onChange={(event) => search(event.target.value)}
                placeholder="Search the archive"
                className="min-h-11 min-w-0 flex-1 bg-transparent px-3 text-body outline-none placeholder:text-muted"
              />
            </form>
          </div>

          {/* The unfiltered page has the topic cards above; a topic's own address swaps them for this row. */}
          {(activeTopic || initialQuery) && (
            <nav aria-label="Insight topics" className="mt-7">
              <ul className="flex flex-wrap gap-2">
                {[{ slug: "", name: "All" }, ...topics].map((topic) => {
                  const on = topic.slug === activeTopic;
                  const count = topic.slug ? matches.filter((post) => post.topic.slug === topic.slug).length : matches.length;
                  return (
                    <li key={topic.slug}>
                      <Link
                        href={archiveHref({ topic: topic.slug, query: cleanQuery || undefined })}
                        // The row is already on screen when it is used; the router's default is to jump to the top.
                        scroll={false}
                        aria-current={on ? "page" : undefined}
                        className={`flex min-h-11 items-center gap-2 rounded-full px-4 font-sans text-base font-medium transition-colors duration-200 ${on ? "bg-amber text-white" : "bg-soft text-ink hover:bg-soft-dark"}`}
                      >
                        {topic.name}
                        <span className={`text-sm ${on ? "text-white/85" : "text-ink/65"}`}>{count}</span>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </nav>
          )}

          {pagePosts.length ? (
            /* Rows of two and three by turns from 1024px, so twelve similar covers do not read as one long list. */
            <ul className="mt-10 grid gap-x-(--gap-grid) gap-y-12 md:grid-cols-2 lg:grid-cols-6">
              {pagePosts.map((post, i) => (
                <li key={post.slug} className={i % 5 < 2 ? "lg:col-span-3" : "lg:col-span-2"}>
                  <ArchiveCard post={post} large={i % 5 < 2} />
                </li>
              ))}
            </ul>
          ) : (
            <div className="mt-10 rounded-card border border-line bg-surface p-card-lg">
              <h3 className="font-sans text-h4 font-semibold">No matching insights</h3>
              <p className="mt-3 text-body text-ink/70">Try a broader phrase or return to the complete archive.</p>
              <button type="button" onClick={() => search("")} className="button-motion btn-primary mt-6">Clear the search</button>
            </div>
          )}

          {pageCount > 1 && (
            <nav aria-label="Insights pagination" className="mt-12">
              <ul className="flex flex-wrap items-center justify-center gap-2">
                {Array.from({ length: pageCount }, (_, index) => index + 1).map((number) => (
                  <li key={number}>
                    <button
                      type="button"
                      onClick={() => goToPage(number)}
                      aria-label={`Page ${number}`}
                      aria-current={number === currentPage ? "page" : undefined}
                      className={`flex size-11 cursor-pointer items-center justify-center rounded-full border text-body font-semibold tabular-nums transition-colors duration-200 ${
                        number === currentPage ? "border-amber bg-amber text-white" : "border-line bg-surface text-muted hover:border-amber hover:text-amber-deep"
                      }`}
                    >
                      {number}
                    </button>
                  </li>
                ))}
              </ul>
            </nav>
          )}
        </div>
      </section>
    </>
  );
}

"use client";

import { useEffect, useMemo, useState } from "react";
import { flushSync } from "react-dom";
import Link from "next/link";
import { Search } from "lucide-react";
import { ArchiveCard } from "@/components/insights/ArchiveCard";
import { Heading } from "@/components/ui/Heading";
import { archiveHref, type InsightIndexEntry, type InsightTopic } from "@/lib/content/insights-types";

// Topics, search, the grid and its pages. It filters as you type; the server still renders the first paint from the URL, so
// a shared or crawled /insights?q=... is correct without JavaScript.

const pageSize = 12;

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

export function InsightsArchive({
  entries,
  topics,
  activeTopic,
  initialQuery,
  initialPage,
}: {
  entries: InsightIndexEntry[];
  topics: Array<InsightTopic & { postCount: number }>;
  activeTopic: string;
  initialQuery: string;
  initialPage: number;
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
    : (topics.find((candidate) => candidate.slug === activeTopic)?.name ?? "Browse the articles");

  return (
    <section id="archive" className="scroll-mt-16 bg-warm">
      <div className="container-omh section-md">
        <div className="flex items-end justify-between gap-10 max-lg:block">
          <div>
            <Heading label={activeTopic || cleanQuery ? "Filtered articles" : "All insights"} title={heading} />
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
              (document.activeElement as HTMLElement | null)?.blur(); // puts the phone keyboard away
            }}
            role="search"
            className="field-shell flex w-full max-w-[430px] items-center rounded-button border border-line bg-surface p-1 transition-colors max-lg:mt-7 max-lg:max-w-none"
          >
            {activeTopic && <input type="hidden" name="topic" value={activeTopic} />}
            <Search className="ml-3 size-5 shrink-0 text-muted" aria-hidden />
            <label htmlFor="insights-search" className="sr-only">Search the articles</label>
            <input
              id="insights-search"
              name="q"
              type="search"
              enterKeyHint="search"
              autoComplete="off"
              value={query}
              onChange={(event) => search(event.target.value)}
              placeholder="Search the articles"
              className="min-h-11 min-w-0 flex-1 bg-transparent px-3 text-body outline-none placeholder:text-muted"
            />
          </form>
        </div>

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
                    className={`flex min-h-11 items-center gap-2 rounded-full border px-4 font-sans text-base font-medium transition-colors duration-200 ${on ? "border-amber bg-amber text-white" : "border-line bg-surface text-ink hover:border-amber"}`}
                  >
                    {topic.name}
                    <span className={`text-sm ${on ? "text-white/85" : "text-ink/65"}`}>{count}</span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        {pagePosts.length ? (
          <ul className="mt-10 grid gap-grid sm:grid-cols-2 lg:grid-cols-3">
            {pagePosts.map((post) => <li key={post.slug}><ArchiveCard post={post} /></li>)}
          </ul>
        ) : (
          <div className="mt-10 rounded-card border border-line bg-surface p-card-lg">
            <h3 className="font-sans text-h4 font-semibold">No matching insights</h3>
            <p className="mt-3 text-body text-ink/70">Try a broader phrase or return to the complete list.</p>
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
  );
}

"use client";

import { useEffect, useRef, useState, type AnchorHTMLAttributes, type MouseEvent } from "react";
import Image from "next/image";
import { useSearchParams } from "next/navigation";
import { ChevronLeft, ChevronRight, Search } from "lucide-react";
import { DemoViewer } from "@/components/DemoViewer";
import { GalleryImage } from "@/components/GalleryImage";
import { Button } from "@/components/ui/Button";

/* The /website-designs portfolio with an industry filter and a search box (client, 23 Dec 2026; reference: the
   Slider Revolution template library). Filter on the left from 1024px; below that every industry shows as wrapped
   pills, never a swipe row (client, 23 Dec 2026). The industry and page number live in the address bar
   (?industry=legal, ?page=2), so they can be shared and the "Who we work with" cards can set the industry from outside. Only the designs on show are in the page, each with a small thumbnail; the tall
   full-page screenshot loads when a visitor hovers or taps a card (before: 75 of them, 20 MB). */

export type PortfolioDesign = { demo: string; name: string; alt: string; industry: string };
export type PortfolioIndustry = { slug: string; name: string; keywords: string };

const PAGE = 9; // three rows of three; every industry has nine or fewer, so picking one shows all of it on one page

// #designs stays in the address, so a shared link opens at the portfolio and not at the top of the page.
const hrefFor = (industry: string, page = 1) => {
  const params = [industry && `industry=${industry}`, page > 1 && `page=${page}`].filter(Boolean).join("&");
  return `/website-designs${params && `?${params}`}#designs`;
};
// Round page buttons, as on /insights.
const pageButton =
  "flex h-11 w-11 min-w-0 cursor-pointer items-center justify-center rounded-full border border-line bg-surface text-body font-semibold text-ink tabular-nums transition-colors hover:border-amber focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber disabled:cursor-default disabled:opacity-40 disabled:hover:border-line aria-[current]:border-amber aria-[current]:bg-amber aria-[current]:text-white";
const opensNewTab = (e: MouseEvent) => e.metaKey || e.ctrlKey || e.shiftKey || e.altKey;

/** A link elsewhere on the page that filters the portfolio and scrolls down to it. */
export function PortfolioIndustryLink({ industry, ...props }: { industry: string } & Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href" | "onClick">) {
  return (
    <a
      {...props}
      href={hrefFor(industry)}
      onClick={(e) => {
        if (opensNewTab(e)) return;
        e.preventDefault();
        window.history.pushState(null, "", hrefFor(industry));
        document.getElementById("designs")?.scrollIntoView();
      }}
    />
  );
}

function DesignCard({ design }: { design: PortfolioDesign }) {
  const [full, setFull] = useState<"no" | "loading" | "ready">("no");
  const load = () => setFull((f) => (f === "no" ? "loading" : f));
  const base = design.demo.replace(/\.html$/, "");
  return (
    <li className="motion-safe:animate-[hero-in_450ms_ease-out]">
      {/* Browser-window card. On hover the full-page screenshot slides up until its bottom meets the frame: 100cqh is
          the frame height, min() keeps screenshots shorter than the frame still. Focus does the same, so a tap scrolls
          it on touch screens (no hover there) and keyboard users get it too. */}
      <figure
        tabIndex={0}
        onPointerEnter={(e) => e.pointerType === "mouse" && load()}
        onFocus={load}
        className="group overflow-hidden rounded-card border border-line bg-surface transition-[border-color,box-shadow] duration-300 hover:border-ink/30 hover:shadow-[0_28px_60px_-34px_rgb(0_0_0/0.45)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber"
      >
        <div aria-hidden className="flex items-center gap-1.5 border-b border-line px-4 py-3">
          <span className="size-2.5 shrink-0 rounded-full bg-ink/15" />
          <span className="size-2.5 shrink-0 rounded-full bg-ink/15" />
          <span className="size-2.5 shrink-0 rounded-full bg-ink/15" />
          <span className="ml-3 min-w-0 flex-1 truncate rounded-full bg-ink/[0.05] px-3 py-1 text-sm text-muted">{design.name}</span>
        </div>
        <div className="relative aspect-[16/10] overflow-hidden bg-surface [container-type:size]">
          <Image unoptimized src={`${base}-thumb.webp`} alt={design.alt} width={760} height={475} className="absolute inset-0 size-full" />
          {/* Screenshots are whole pages (about eight screens), so the scroll is slow. */}
          {full !== "no" && (
            <GalleryImage
              src={`${base}.jpg`}
              alt=""
              width={990}
              height={4950}
              loading="eager"
              sizes="(max-width: 640px) 100vw, (max-width: 768px) 50vw, 380px"
              onLoad={() => setFull("ready")}
              className={`absolute inset-x-0 top-0 h-auto w-full transition-transform duration-700 ease-out group-hover:ease-in-out group-focus:ease-in-out group-hover:duration-[14000ms] group-focus:duration-[14000ms] ${
                full === "ready"
                  ? "motion-safe:group-hover:translate-y-[min(0px,calc(100cqh-100%))] motion-safe:group-focus:translate-y-[min(0px,calc(100cqh-100%))]"
                  : "opacity-0"
              }`}
            />
          )}
          {/* A button over the screenshot on hover or focus (always shown on touch screens; no dark overlay, client
              18 Nov 2026) opens the live demo in a popup. */}
          <DemoViewer url={design.demo} title={design.alt} />
        </div>
      </figure>
    </li>
  );
}

export function PortfolioGallery({ designs, industries }: { designs: PortfolioDesign[]; industries: PortfolioIndustry[] }) {
  const params = useSearchParams();
  const active = industries.find((i) => i.slug === params.get("industry"));
  const [query, setQuery] = useState("");
  const root = useRef<HTMLDivElement>(null);
  const list = useRef<HTMLDivElement>(null);

  // Every word typed has to appear in the design's name, description or industry; a final "s" is ignored so "gyms"
  // and "gym" find the same designs.
  const words = query.toLowerCase().split(/\s+/).map((w) => w.replace(/s$/, "")).filter(Boolean);
  const found = designs.filter((d) => {
    const industry = industries.find((i) => i.slug === d.industry);
    const text = `${d.alt} ${industry?.name} ${industry?.keywords}`.toLowerCase();
    return words.every((w) => text.includes(w));
  });
  const results = active ? found.filter((d) => d.industry === active.slug) : found;
  const pages = Math.max(1, Math.ceil(results.length / PAGE));
  const page = Math.min(Math.max(1, parseInt(params.get("page") ?? "", 10) || 1), pages);
  const start = (page - 1) * PAGE;
  const shown = results.slice(start, start + PAGE);
  // Phones have room for five page numbers between the arrows; wider screens show them all.
  const firstOnPhone = Math.max(1, Math.min(page - 2, pages - 4));

  const show = (industry: string, toPage = 1) => {
    window.history.replaceState(null, "", hrefFor(industry, toPage));
    // Picked from down the list: bring the visitor back to the first result.
    if (list.current && list.current.getBoundingClientRect().top < 96) list.current.scrollIntoView();
  };

  // Page opened on a #designs link. Links to the old per-industry sections (#designs-legal, Nov to Dec 2026) become that
  // filter. On the next frame, not now: Next only starts following the address bar after this runs, and the section
  // joins (app/layout.tsx, first frame) shorten the page after the browser's own jump, which left it 264px too low.
  useEffect(() => {
    const link = window.location.hash.match(/^#designs(?:-([a-z-]+))?$/);
    if (!link) return;
    const frame = requestAnimationFrame(() => {
      if (link[1]) window.history.replaceState(null, "", hrefFor(link[1]));
      root.current?.scrollIntoView();
    });
    return () => cancelAnimationFrame(frame);
  }, []);

  return (
    <div ref={root} id="designs" className="mt-10 scroll-mt-24 lg:grid lg:grid-cols-[13rem_minmax(0,1fr)_340px] lg:grid-rows-[auto_1fr] lg:gap-x-8 xl:grid-cols-[15rem_minmax(0,1fr)_340px] xl:gap-x-10">
      <form
        role="search"
        onSubmit={(e) => {
          e.preventDefault();
          (document.activeElement as HTMLElement | null)?.blur(); // puts the phone keyboard away
        }}
        className="field-shell flex w-full items-center rounded-button border border-line bg-surface p-1.5 transition-colors lg:col-start-3 lg:row-start-1"
      >
        <Search className="ml-3 size-5 shrink-0 text-muted" aria-hidden />
        <label htmlFor="designs-search" className="sr-only">Search website designs</label>
        <input
          id="designs-search"
          type="search"
          enterKeyHint="search"
          autoComplete="off"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            if (page > 1) window.history.replaceState(null, "", hrefFor(active?.slug ?? ""));
          }}
          placeholder="Search designs"
          className="min-h-9 min-w-0 flex-1 bg-transparent px-3 text-body outline-none placeholder:text-muted"
        />
      </form>

      <nav
        aria-label="Filter designs by industry"
        className="[scrollbar-width:none] max-lg:mt-6 lg:sticky lg:top-24 lg:col-start-1 lg:row-span-2 lg:row-start-1 lg:max-h-[calc(100dvh-7rem)] lg:self-start lg:overflow-y-auto [&::-webkit-scrollbar]:hidden"
      >
        <p className="mb-3 font-sans text-h4 font-semibold lg:flex lg:min-h-12 lg:items-center">Industry</p>
        <ul className="flex flex-wrap gap-2 lg:flex-col lg:gap-1">
          {[{ slug: "", name: "All designs" }, ...industries].map(({ slug, name }) => {
            const on = slug === (active?.slug ?? "");
            const count = slug ? found.filter((d) => d.industry === slug).length : found.length;
            return (
              <li key={slug}>
                <a
                  href={hrefFor(slug)}
                  aria-current={on || undefined}
                  data-event="website_designs_filter_click"
                  onClick={(e) => {
                    if (opensNewTab(e)) return;
                    e.preventDefault();
                    show(slug);
                  }}
                  className={`flex min-h-11 items-center justify-between gap-1.5 whitespace-nowrap rounded-full px-3.5 font-sans text-base font-medium transition-colors focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ink lg:px-4 ${
                    on ? "bg-amber text-white" : `bg-soft text-ink hover:bg-soft-dark ${count ? "" : "opacity-50"}`
                  }`}
                >
                  {name}
                  <span className={`text-sm tabular-nums ${on ? "text-white/85" : "text-ink/65"}`}>
                    ({count}<span className="sr-only"> designs</span>)
                  </span>
                </a>
              </li>
            );
          })}
        </ul>
      </nav>

      <p role="status" className="text-body text-muted tabular-nums max-lg:mb-4 max-lg:mt-6 lg:col-start-2 lg:row-start-1 lg:self-center">
        {pages > 1 ? `Showing ${start + 1} to ${start + shown.length} of ${results.length} designs` : `${results.length} design${results.length === 1 ? "" : "s"}`}
      </p>

      {/* The scroll margin leaves the count (and the search box from 1024px) in view above the first row. */}
      <div ref={list} className="scroll-mt-36 lg:col-span-2 lg:col-start-2 lg:mt-6 lg:scroll-mt-42">
        {shown.length > 0 ? (
          <ul className="grid grid-cols-3 gap-6 max-md:grid-cols-2 max-sm:grid-cols-1 lg:max-xl:gap-4">
            {shown.map((d) => <DesignCard key={d.demo} design={d} />)}
          </ul>
        ) : (
          <div className="rounded-card border border-line bg-surface p-card">
            <h3 className="font-sans text-h4 font-semibold">No designs match “{query.trim()}”{active ? ` in ${active.name}` : ""}</h3>
            <p className="mt-3 text-body leading-relaxed text-ink/75">Try another word, or tell us about your business and we will plan a design for it.</p>
            <div className="mt-6 flex flex-wrap gap-3.5 max-sm:flex-col">
              <button
                type="button"
                className="button-motion btn-primary"
                onClick={() => {
                  setQuery("");
                  show("");
                }}
              >
                Show all designs
              </button>
              <Button href="/contact-us" variant="secondary" data-event="website_designs_no_match_contact_click">Get in touch</Button>
            </div>
          </div>
        )}
        {pages > 1 && (
          <nav aria-label="Pages of designs" className="mt-10 flex justify-center gap-1 sm:gap-2">
            <button type="button" aria-label="Previous page" disabled={page === 1} onClick={() => show(active?.slug ?? "", page - 1)} className={pageButton}>
              <ChevronLeft className="size-5" aria-hidden />
            </button>
            {Array.from({ length: pages }, (_, i) => i + 1).map((n) => (
              <button
                key={n}
                type="button"
                aria-label={`Page ${n}`}
                aria-current={n === page ? "page" : undefined}
                data-event="website_designs_page_click"
                onClick={() => show(active?.slug ?? "", n)}
                className={`${pageButton} ${n < firstOnPhone || n > firstOnPhone + 4 ? "max-sm:hidden" : ""}`}
              >
                {n}
              </button>
            ))}
            <button type="button" aria-label="Next page" disabled={page === pages} onClick={() => show(active?.slug ?? "", page + 1)} className={pageButton}>
              <ChevronRight className="size-5" aria-hidden />
            </button>
          </nav>
        )}
      </div>
    </div>
  );
}

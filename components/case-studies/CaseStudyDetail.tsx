import type { ReactNode } from "react";
import {
  AppWindow, Blocks, Bot, Building2, CalendarDays, CalendarRange, ChartLine, Check, Download, FileChartColumn, FileSearch, Gauge, ImageOff, Images, Layers, LayoutGrid,
  LayoutTemplate, Link2, MapPin, MessageSquareText, MousePointerClick, Network, PanelTop, PenLine, Quote, Route, ScanSearch, Search, ShoppingBag, SlidersHorizontal,
  Star, Store, Tag, Target, TrendingUp, UtensilsCrossed, Wrench, X, type LucideIcon,
} from "lucide-react";
import { StudyCard } from "@/components/case-studies/CaseStudyProjects";
import { TrafficChart } from "@/components/case-studies/TrafficChart";
import { AiUgcGlow } from "@/components/services/AiUgcVideo";
import { Reveal } from "@/components/Reveal";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { FinalCta } from "@/components/ui/FinalCta";
import { Heading } from "@/components/ui/Heading";
import { GoogleMark } from "@/components/ui/Proof";
import Image from "@/components/ui/SiteImage";
import { hubStudies } from "@/lib/content/case-studies-hub";
import type { CaseStudyDetail as Detail, Evidence } from "@/lib/content/case-study-details";

/* One anonymised case study (words: the client's sub-page briefs, 2 Dec 2026, unchanged). Laid out on 29 Dec 2026 after
   the client's reference, qtec.agency/case-studies/babai: a black centred hero, the project's picture across its edge, the
   overview beside the story, filled panels, a black strip of services. The page before it is at /case-studies-oldv1/[slug]. */

const OVERVIEW_ICONS = [Building2, Tag, CalendarRange, Layers];
const SERVICE_ICONS: Record<string, LucideIcon> = {
  SEO: Search,
  "Technical SEO": ScanSearch,
  "Local SEO": MapPin,
  "Local Search": MapPin,
  "AI Search": Bot,
  "Google Ads": MousePointerClick,
  "ChatGPT Ads": MessageSquareText,
  Tracking: ChartLine,
  Shopping: ShoppingBag,
  "Landing Page": LayoutTemplate,
  "Website Design": AppWindow,
  WordPress: Blocks,
};
/** One icon for each point of a project's solution, in its order. */
const SOLUTION_ICONS: Record<string, LucideIcon[]> = {
  "hospitality-and-events": [Route, Link2, Target, MessageSquareText],
  "health-and-social-care": [FileSearch, Link2, Bot, FileChartColumn],
  "professional-services": [ScanSearch, Wrench, TrendingUp, LayoutTemplate],
  "construction-and-building-products": [Network, LayoutGrid, Download, Target],
  "hospitality-and-events-venue": [CalendarDays, UtensilsCrossed, Images, PanelTop],
  "home-improvement": [Layers, MapPin, PenLine, SlidersHorizontal],
  "home-and-garden": [Layers, MapPin, ChartLine, CalendarRange],
  ecommerce: [ShoppingBag, ImageOff, Gauge, Store],
};

// On a phone it runs the full width of the panel, so its tables fit.
const proof = "max-sm:-mx-[var(--card-pad-lg)] max-sm:rounded-none max-sm:border-x-0 mt-[var(--gap-grid)] overflow-hidden rounded-[12px] border border-oninverse/15 bg-oninverse/[0.06]";
const bar = "flex flex-wrap items-center justify-between gap-3 border-b border-oninverse/15 px-card py-4";
const chip = "rounded-full border border-oninverse/20 bg-oninverse/[0.07] px-3 py-1 text-sm font-semibold";
const cell = "px-2 py-3.5 first:pl-card last:pr-card max-[359px]:px-1! sm:px-4";
// Under 640px a campaign is its name on one line and its type, status and place on the next, so nothing scrolls sideways.
const adCell = `${cell} max-sm:p-0!`;
// Stands in for the hidden client domain or account name.
const hidden = <span aria-label="hidden" className="ml-2 inline-block h-3 w-24 rounded-full bg-current align-middle opacity-25 blur-[1.5px]" />;
const tileCols: Record<number, string> = { 2: "grid-cols-2", 3: "sm:grid-cols-3", 4: "grid-cols-2 sm:grid-cols-4" };

function Semrush({ e, label }: { e: Extract<Evidence, { kind: "semrush" }>; label: string }) {
  const { head } = e.chart;
  return (
    <figure className={proof}>
      <figcaption className={bar}>
        <span className="font-sans text-h4 font-semibold">Domain Overview:{hidden}</span>
        <span className="flex flex-wrap gap-2">{e.chips.map((c) => <span key={c} className={chip}>{c}</span>)}</span>
      </figcaption>
      {e.tiles?.map((row, r) => (
        <dl key={r} className={`grid gap-3 px-card pt-3 first-of-type:pt-6 ${tileCols[row.length]}`}>
          {row.map((t) => (
            <div key={t.label} className="flex flex-col rounded-[12px] bg-oninverse/[0.09] px-5 py-4">
              <dt className="text-base text-oninverse/90">{t.label}</dt>
              <dd className="mt-1 font-sans text-h3 font-semibold">{t.value}</dd>
              {t.note && <dd className="text-base text-oninverse/80">{t.note}</dd>}
            </div>
          ))}
        </dl>
      ))}
      {e.table && (
        <div className="border-b border-oninverse/15">
          <table className="w-full text-body max-sm:text-base max-[359px]:text-sm">
            <thead>
              <tr className="text-base text-oninverse/80 max-[359px]:text-sm">
                {e.table.head.map((h, i) => <th key={h} scope="col" className={`${cell} font-semibold ${i ? "text-right" : "text-left"}`}>{h}</th>)}
              </tr>
            </thead>
            <tbody>
              {e.table.rows.map((row, r) => (
                <tr key={row[0]} className={`border-t border-oninverse/15 ${r === e.table!.rows.length - 1 ? "bg-oninverse/[0.07] font-semibold" : ""}`}>
                  <th scope="row" className={`${cell} text-left font-[inherit]`}>{row[0]}</th>
                  {row.slice(1).map((value, i) => <td key={i} className={`${cell} text-right`}>{value}</td>)}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      <div className="p-card">
        {head && (
          <p className="mb-5 flex flex-wrap items-baseline gap-x-3 gap-y-1">
            <span className="font-sans text-h4 font-semibold">{head[0]}</span>
            <span className="text-body text-oninverse/90">{head[1]}</span>
            {head[2] && <span className="rounded-full bg-amber px-3 py-0.5 text-base font-semibold text-white">{head[2]}</span>}
          </p>
        )}
        <TrafficChart chart={e.chart} label={label} />
      </div>
    </figure>
  );
}

function Ads({ e }: { e: Extract<Evidence, { kind: "ads" }> }) {
  return (
    <figure className={proof}>
      <figcaption className={bar}>
        <span className="font-sans text-h4 font-semibold">Google Ads <span className="font-normal text-oninverse/75">/ Campaigns</span></span>
        <span className={chip}>Account:{hidden}</span>
      </figcaption>
      <div>
        <table className="w-full text-body max-sm:block">
          <thead className="max-sm:sr-only">
            <tr className="text-left text-base text-oninverse/80">
              {["Campaign", "Type", "Status", "Location"].map((h) => <th key={h} scope="col" className={`${cell} font-semibold`}>{h}</th>)}
            </tr>
          </thead>
          <tbody className="max-sm:block">
            {e.rows.map(([campaign, type, location]) => (
              <tr key={campaign} className="border-t border-oninverse/15 max-sm:flex max-sm:flex-wrap max-sm:gap-x-5 max-sm:gap-y-1 max-sm:px-card max-sm:py-4 max-sm:first:border-t-0">
                <th scope="row" className={`${adCell} text-left font-semibold max-sm:w-full`}>{campaign}</th>
                <td className={adCell}>{type}</td>
                <td className={`${adCell} whitespace-nowrap`}><span aria-hidden className="mr-2 inline-block size-2 rounded-full bg-amber" />Enabled</td>
                <td className={adCell}>{location}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {e.setting && (
        <p className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 border-t border-oninverse/15 px-card py-4 text-body">
          <span>{e.setting[0]}<strong>{e.setting[1]}</strong></span>
          <span className="rounded-full bg-oninverse px-3 py-0.5 text-base font-semibold text-inverse">{e.setting[2]}</span>
        </p>
      )}
      {e.ad && (
        <div className="border-t border-oninverse/15 p-card">
          <p className="text-body font-semibold">Ad preview</p>
          <div className="mt-3 rounded-[12px] bg-surface p-card text-ink">
            <p className="text-base font-semibold">Sponsored</p>
            <p className="mt-2 flex items-center" aria-label="Client name and site hidden">
              <span className="size-7 rounded-full bg-ink/10" />
              {hidden}
            </p>
            <p className="mt-3 font-sans text-h4 font-semibold">{e.ad[0]}</p>
            <p className="mt-1 text-body text-ink/90">{e.ad[1]}</p>
          </div>
        </div>
      )}
    </figure>
  );
}

function Concept({ e }: { e: Extract<Evidence, { kind: "concept" }> }) {
  return (
    <figure
      role="img"
      aria-label={`Illustration of the website design concept: ${e.title}`}
      data-mock
      className="mt-[var(--gap-grid)] overflow-hidden rounded-[12px] bg-soft px-5 pt-5 text-ink sm:px-8 sm:pt-8"
    >
      <div aria-hidden className="overflow-hidden rounded-t-[10px] bg-surface">
        <div className="flex gap-1.5 bg-soft-dark/40 px-4 py-2.5">
          {[0, 1, 2].map((i) => (
            <span key={i} className="size-2 rounded-full bg-ink/20" />
          ))}
        </div>
        <div className="flex items-center justify-between gap-4 px-5 py-3 text-sm font-semibold uppercase">
          <span className="tracking-[0.2em]">{e.brand}</span>
          <span className="flex gap-4 max-sm:hidden">
            {e.nav.map((n) => (
              <span key={n}>{n}</span>
            ))}
          </span>
        </div>
        <div className="flex items-center justify-between gap-6 bg-inverse px-5 py-6 text-oninverse sm:px-8 sm:py-8">
          <div>
            <div className="font-sans text-h3 font-semibold">{e.title}</div>
            <div className="mt-2 text-sm text-oninverse/70">{e.sub}</div>
            <div className="mt-5 inline-block rounded-md bg-amber px-3 py-1.5 text-sm font-semibold uppercase text-white">
              Get in touch
            </div>
          </div>
          {e.art === "panes" ? (
            <div className="flex h-32 shrink-0 gap-1 border-4 border-oninverse/30 p-1 max-sm:hidden">
              {[0, 1, 2, 3].map((i) => (
                <span key={i} className="w-7 bg-oninverse/25" />
              ))}
            </div>
          ) : (
            <svg viewBox="0 0 120 110" className="h-32 shrink-0 max-sm:hidden">
              <line x1="60" y1="0" x2="60" y2="18" className="stroke-amber" strokeWidth="2" />
              <path d="M40 18h40l-8 14H48Z" className="fill-amber" />
              {[44, 60, 76].map((x) => (
                <circle key={x} cx={x} cy="40" r="4" className="fill-oninverse" />
              ))}
              <ellipse cx="60" cy="92" rx="56" ry="9" className="fill-oninverse/80" />
              {[30, 90].map((x) => (
                <path key={x} d={`M${x - 5} 84l5-16 5 16Z`} className="fill-amber" />
              ))}
            </svg>
          )}
        </div>
        <div className="grid grid-cols-3 gap-3 p-4">
          {["bg-soft", "bg-soft-dark/60", "bg-amber/40"].map((tone) => (
            <span key={tone} className={`h-8 rounded ${tone}`} />
          ))}
        </div>
      </div>
    </figure>
  );
}

const Panel = ({ label, className, children }: { label: string; className: string; children: ReactNode }) => (
  <Reveal>
    <section aria-label={label} className={`rounded-card p-card-lg ${className}`}>{children}</section>
  </Reveal>
);

/** The points of a chapter as filled tiles. Three stand in one row, four in two, so no place is left empty. */
function Points({ items, icon, tone, iconTone }: { items: readonly string[]; icon: (i: number) => LucideIcon; tone: string; iconTone: string }) {
  return (
    <ul className={`mt-6 grid gap-3 ${items.length === 3 ? "xl:grid-cols-3" : "md:grid-cols-2"}`}>
      {items.map((point, i) => {
        const Icon = icon(i);
        return (
          <li key={point} className={`flex items-center gap-4 rounded-[12px] p-4 text-body font-semibold leading-snug sm:p-5 ${tone}`}>
            <span className={`flex size-11 shrink-0 items-center justify-center rounded-[10px] ${iconTone}`} aria-hidden><Icon className="size-5" strokeWidth={1.75} /></span>
            <span className="min-w-0">{point}</span>
          </li>
        );
      })}
    </ul>
  );
}

export function CaseStudyDetail({ study }: { study: Detail }) {
  const e = study.evidence;
  const card = hubStudies.find((s) => s.slug === study.slug)!;
  return (
    <article data-case-article={study.slug}>
      {/* .law-hero: the page's header turns see-through over it. The words sit one level inside .hero-in, as on /ai-ugc-video-ads. */}
      <section className="law-hero relative isolate block! min-h-0! overflow-clip" suppressHydrationWarning>
        <div className="law-hero__glow -z-10" aria-hidden />
        <div className="container-omh text-center" style={{ paddingTop: "calc(var(--hero-pt) + 85px)", paddingBottom: "calc(min(400px, 34vw) + 48px)" }}>
          <div className="hero-in"><div>
            <Breadcrumbs center items={[{ name: "Home", href: "/" }, { name: "Case Studies", href: "/case-studies" }, { name: study.category }]} />
            <Eyebrow light className="mt-8">About the project</Eyebrow>
            <Heading as="h1" title={study.title.join(" ")} accent={study.title[1]} accentClassName="block text-amber-deep" />
            <p className="mx-auto mt-6 max-w-3xl text-pretty text-lead leading-relaxed text-ink/90">{study.lede}</p>
          </div></div>
        </div>
      </section>

      <div className="bg-surface">
        <div className="container-omh pb-[var(--section-y)]">
          {/* The picture stands across the hero's edge, never wider than its own 1100px, so it stays sharp. */}
          <div className="hero-in hero-in-2 relative z-10 mx-auto aspect-[1100/552] max-w-[1100px] overflow-hidden rounded-card shadow-[0_40px_80px_-40px_rgb(0_0_0/0.55)]" style={{ marginTop: "calc(max(-400px, -34vw))" }}>
            <Image src={`/images/case-studies/industry/${card.image}.webp`} alt={card.alt} fill priority sizes="(max-width: 1180px) 100vw, 1100px" className="object-cover" />
          </div>

          <AiUgcGlow>
            <div className="mt-[calc(var(--section-y)*0.6)] grid grid-cols-1 items-start gap-grid lg:grid-cols-[minmax(0,21rem)_minmax(0,1fr)]">
              <aside aria-label="Overview" className="rounded-card bg-ink/[0.045] p-card-lg lg:sticky lg:top-28">
                <p className="font-sans text-h3 font-semibold">Overview</p>
                <dl className="mt-3 grid sm:max-lg:grid-cols-2 sm:max-lg:gap-x-8">
                  {study.overview.map(([term, value], i) => {
                    const Icon = OVERVIEW_ICONS[i];
                    return (
                      <div key={term} className="grid grid-cols-[auto_minmax(0,1fr)] content-center gap-x-4 border-t border-ink/10 py-5 first:border-t-0 last:pb-0 sm:max-lg:nth-2:border-t-0">
                        <dt className="col-start-2 text-base text-ink/80">{term}</dt>
                        <dd className="col-start-2 text-body font-semibold leading-snug">{value}</dd>
                        <dd className="col-start-1 row-span-2 row-start-1 flex size-12 items-center justify-center rounded-[12px] bg-amber text-white" aria-hidden><Icon className="size-5" strokeWidth={1.75} /></dd>
                      </div>
                    );
                  })}
                </dl>
              </aside>

              <div className="grid min-w-0 grid-cols-1 gap-grid">
                <Panel label="Problem" className="bg-ink/[0.045]">
                  <Heading size="h3" label="Problem" title={study.problem[0]} className="max-w-none!" />
                  <Points items={study.problem[1]} icon={() => X} tone="bg-surface" iconTone="bg-ink/[0.06] text-ink/80" />
                </Panel>

                <Panel label="Solution" className="border border-line bg-surface">
                  <Heading size="h3" label="Solution" title={study.solution[0]} className="max-w-none!" />
                  <Points items={study.solution[1]} icon={(i) => SOLUTION_ICONS[study.slug][i]} tone="bg-soft dark:bg-oninverse/[0.07]" iconTone="bg-amber text-white" />
                  <ul aria-label="Services" className="ugc-glow mt-3 flex flex-wrap gap-3 rounded-[12px] bg-inverse p-4 text-oninverse max-sm:gap-2 max-sm:p-3">
                    {study.pills.map((name) => {
                      const Icon = SERVICE_ICONS[name];
                      return (
                        <li key={name} className="flex flex-1 items-center justify-center gap-3 whitespace-nowrap rounded-full bg-oninverse/10 py-2 pl-2 pr-5 text-body font-semibold max-sm:gap-2 max-sm:py-1.5 max-sm:pl-1.5 max-sm:pr-3 max-sm:text-base">
                          <span className="flex size-10 items-center justify-center rounded-full bg-amber text-white max-sm:size-8" aria-hidden><Icon className="size-5" strokeWidth={1.75} /></span>
                          {name}
                        </li>
                      );
                    })}
                  </ul>
                </Panel>

                <Panel label="Results" className="ugc-glow border border-oninverse/15 bg-inverse text-oninverse [--from-x:100%]">
                  <Heading size="h3" label="Results" light title={study.results[0]} accentClassName="text-[color-mix(in_srgb,var(--accent),var(--color-oninverse)_38%)]" className="max-w-none!" />
                  <Points items={study.results[1]} icon={() => Check} tone="bg-oninverse/[0.09]" iconTone="bg-amber text-white" />
                  {e.kind === "semrush" && <Semrush e={e} label={card.chartLabel!} />}
                  {e.kind === "ads" && <Ads e={e} />}
                  {e.kind === "concept" && <Concept e={e} />}
                  <p className="mt-4 text-base text-oninverse/80">{study.source}</p>
                </Panel>

                {study.review && (
                  <Reveal>
                    <figure className="rounded-card bg-soft p-card-lg dark:bg-oninverse/[0.07]">
                      <div className="flex flex-wrap items-center justify-between gap-4">
                        <Quote className="size-12 rotate-180 fill-amber text-amber" aria-hidden />
                        <span className="flex flex-wrap items-center gap-x-4 gap-y-2 text-body font-semibold">
                          <span className="flex items-center gap-2.5"><GoogleMark className="size-5" /> Google review</span>
                          <span className="flex gap-0.5" role="img" aria-label="Five stars">
                            {[0, 1, 2, 3, 4].map((i) => <Star key={i} className="size-4 fill-amber text-amber" aria-hidden />)}
                          </span>
                        </span>
                      </div>
                      <blockquote className="mt-6 text-h4 font-normal leading-relaxed">&ldquo;{study.review.quote}&rdquo;</blockquote>
                      <figcaption className="mt-5 text-body text-ink/90"><strong className="text-ink">{study.review.by[0]}</strong>, {study.review.by[1]}</figcaption>
                    </figure>
                  </Reveal>
                )}
              </div>
            </div>
          </AiUgcGlow>
        </div>
      </div>

      <section aria-labelledby="more-heading" className="bg-surface">
        <div className="container-omh section-md">
          <Heading id="more-heading" title="More case studies" accent="case studies" />
          <div className="mt-header grid gap-grid md:grid-cols-2 lg:grid-cols-3">
            {study.more.map((slug, i) => <StudyCard key={slug} study={hubStudies.find((s) => s.slug === slug)!} className={i === 2 ? "md:max-lg:col-span-2" : ""} />)}
          </div>
        </div>
      </section>

      <FinalCta title="Have a similar growth challenge?" titleAccent="growth challenge?" />
    </article>
  );
}

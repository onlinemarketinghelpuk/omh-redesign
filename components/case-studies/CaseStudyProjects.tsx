"use client";

import { useState, type CSSProperties, type ReactNode } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { TrafficChart, type TrafficChartData } from "@/components/case-studies/TrafficChart";
import { AiUgcGlow } from "@/components/services/AiUgcVideo";
import { Button } from "@/components/ui/Button";
import { CheckList } from "@/components/ui/CheckList";
import { Heading } from "@/components/ui/Heading";
import Image from "@/components/ui/SiteImage";
import { hubFeatured, hubServices, hubStudies, type HubService, type HubStudy } from "@/lib/content/case-studies-hub";

const shell = "surface-card group relative overflow-hidden rounded-card border focus-within:outline-2 focus-within:outline-offset-4 focus-within:outline-amber";

// The featured project's badges.
const badge = "whitespace-nowrap rounded-full px-3.5 py-1.5 text-base font-semibold leading-tight max-sm:px-2.5 max-sm:text-sm shadow-[0_6px_18px_-6px_rgb(0_0_0/0.45)]";

// The photos show a desk; the crop closes in on the client's site. They are 2:1, so a photo is drawn at twice its frame's height.
function Photo({ study, className, sizes, position = "object-[85%_50%]" }: { study: HubStudy; className: string; sizes: string; position?: string }) {
  return (
    <div className={`relative ${className}`} style={{ "--tag-w": `${study.tag.length * 8.5 + 46}px` } as CSSProperties}>
      <div className="cs-photo absolute inset-0 overflow-hidden">
        <Image
          src={`/images/case-studies/industry/${study.image}.webp`}
          alt={study.alt}
          fill
          sizes={sizes}
          className={`object-cover transition-transform duration-700 ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-[1.035] ${position}`}
        />
      </div>
      <span className="cs-tag ugc-notch ugc-notch--end">{study.tag}</span>
    </div>
  );
}

const Label = ({ children }: { children: ReactNode }) => <p className="text-body font-semibold">{children}</p>;

/** The industry (it links the whole card), where the client is, the challenge and the work. */
function Words({ study, className, size = "text-h3", inverse = false }: { study: HubStudy; className: string; size?: string; inverse?: boolean }) {
  return (
    <div className={className}>
      <h3 className={`max-w-none! text-balance font-sans font-semibold ${size}`}>
        <Link href={`/case-studies/${study.slug}`} data-event="case_studies_card_click" className="outline-none after:absolute after:inset-0 after:z-10">
          {study.industry}
        </Link>
      </h3>
      <p className={`mt-1 text-body leading-snug ${inverse ? "text-oninverse/90" : "text-ink/80"}`}>{study.area}</p>
      <div className="mt-4"><Label>Challenge</Label></div>
      <p className={`mt-0.5 text-pretty text-body leading-normal ${inverse ? "text-oninverse/90" : "text-ink/90"}`}>{study.challenge}</p>
      <div className="mt-4"><Label>What we did</Label></div>
      <CheckList items={study.did} inverse={inverse} className={`mt-1 gap-1.5! [&_li]:leading-normal! ${inverse ? "[&_li]:text-oninverse/90" : "[&_li]:text-ink/90"}`} />
    </div>
  );
}

/** Looks like the site's button; the card's title is the real link. */
const ReadMore = () => <span aria-hidden className="btn-secondary self-start whitespace-nowrap max-[359px]:px-4! lg:max-xl:px-4!">Read the case study</span>;

/** One project; the whole card is the link. Its photo, words and result line up with the cards beside it (subgrid), so the
    parent must be a grid. Also under "More case studies" on the project pages. */
export function StudyCard({ study, className = "", style }: { study: HubStudy; className?: string; style?: CSSProperties }) {
  const note = <p className="text-base text-ink/80">{study.note}</p>;
  return (
    <article style={style} className={`${shell} row-span-3 grid grid-rows-subgrid gap-y-0 border-line bg-surface ${className}`}>
      <Photo study={study} className="aspect-[2/1]" sizes="(max-width: 768px) 100vw, 480px" />
      {/* Sized so the longest industry name keeps to one line from 1280px. */}
      <Words study={study} size="text-[clamp(1.125rem,1.5vw,1.375rem)] leading-[1.3]" className="px-card py-5" />
      <div className="flex flex-col bg-ink/[0.045] px-card pb-5 pt-4 transition-colors duration-300 group-hover:bg-ink/[0.07]">
        <div className="flex flex-wrap items-baseline justify-between gap-x-4">
          <Label>Result</Label>
          {!study.stats && note}
        </div>
        {study.stats ? (
          <dl className="mt-2 grid grid-cols-2 gap-4">
            {study.stats.map((s) => (
              <div key={s.label} className="flex flex-col">
                <dt className="mt-1.5 text-body leading-snug text-ink/90">{s.label}</dt>
                <dd className="order-first font-sans text-h3 font-semibold leading-none">{s.value}</dd>
              </div>
            ))}
          </dl>
        ) : (
          <p className="mt-0.5 text-pretty text-body font-semibold leading-normal">{study.result}</p>
        )}
        {study.stats && <div className="mt-1.5">{note}</div>}
        <div className="mt-auto pt-4"><ReadMore /></div>
      </div>
    </article>
  );
}

type WithChart = { study: HubStudy; chart?: TrafficChartData; className?: string; style?: CSSProperties };

/** "366 → 542" */
const Change = ({ row, className }: { row: { before: string; after: string }; className: string }) => (
  <span className={`flex items-center gap-2 font-sans font-semibold ${className}`}>
    <span className="opacity-75">{row.before}</span>
    <ArrowRight className="size-4 opacity-75" aria-label="to" />
    {row.after}
  </span>
);

/** The featured project, on black: its photo and story beside the six months compared. */
function FeaturedCard({ study, chart, className = "", style }: WithChart) {
  const { headline, compared } = hubFeatured;
  return (
    <article style={style} className={`${shell} ugc-glow col-span-full row-span-3 grid grid-cols-1 border-oninverse/15 bg-inverse text-oninverse [--from-x:100%] lg:grid-cols-2 ${className}`}>
      <div className="flex flex-col p-3 lg:pr-0">
        <div className="relative aspect-[2/1] overflow-hidden rounded-[10px]">
          <Image src={`/images/case-studies/industry/${study.image}.webp`} alt={study.alt} fill sizes="(max-width: 1024px) 100vw, 660px" className="object-cover transition-transform duration-700 ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-[1.035]" />
          <span className="absolute left-3 top-3 flex flex-wrap gap-2 max-sm:left-2 max-sm:top-2 max-sm:gap-1.5">
            <span className={`${badge} bg-oninverse text-inverse`}>Featured case study</span>
            <span className={`${badge} bg-amber text-white`}>{study.tag}</span>
          </span>
        </div>
        <Words study={study} inverse className="px-[calc(var(--card-pad)-12px)] pb-4 pt-6" />
      </div>
      <div className="flex flex-col p-card lg:pl-10">
        <Label>Six months compared</Label>
        <p className="mt-3 flex flex-wrap items-end gap-x-4 gap-y-1">
          <span className="font-sans text-display font-semibold leading-none">{headline.value}</span>
          <span className="pb-1 text-body leading-snug text-oninverse/90">
            {headline.label}
            <Change row={headline} className="text-oninverse" />
          </span>
        </p>
        {chart && <TrafficChart chart={chart} label={study.chartLabel!} className="mt-7" />}
        <dl className="mt-6 grid gap-3 sm:grid-cols-2">
          {compared.map((row) => (
            <div key={row.label} className="rounded-[12px] bg-oninverse/[0.09] px-5 py-4">
              <dt className="text-base text-oninverse/90">{row.label}</dt>
              <dd className="mt-1 flex flex-wrap items-baseline justify-between gap-x-3">
                <Change row={row} className="text-h4" />
                <span className="text-base font-semibold">{row.change}</span>
              </dd>
            </div>
          ))}
        </dl>
        <p className="mb-6 mt-5 text-base leading-snug text-oninverse/80">{study.note}</p>
        <div className="mt-auto"><ReadMore /></div>
      </div>
    </article>
  );
}

/** A project with measured figures: a full row, its photo, words and own Semrush chart as wide as the three cards under it. */
function WideCard({ study, chart, flip, className = "", style }: WithChart & { flip: boolean }) {
  const [main, second] = study.stats!;
  return (
    <article style={style} className={`${shell} col-span-full row-span-3 grid grid-cols-1 gap-x-[var(--gap-grid)] border-line bg-surface md:grid-cols-2 lg:grid-cols-3 ${className}`}>
      <Photo study={study} className={`max-md:aspect-[2/1] md:min-h-80 ${flip ? "lg:order-3" : ""}`} sizes="(max-width: 768px) 150vw, 960px" />
      <Words study={study} size="text-h3 lg:max-xl:text-h4" className={`self-center p-card md:max-lg:pl-2 lg:px-2 ${flip ? "lg:order-2" : ""}`} />
      <div className={`ugc-glow m-3 flex flex-col rounded-[12px] bg-inverse p-card text-oninverse [--from-x:100%] md:max-lg:col-span-2 ${flip ? "lg:order-1" : ""}`}>
        <Label>Result</Label>
        <p className="mt-3 flex flex-wrap items-end gap-x-3 gap-y-1">
          <span className="font-sans text-h1 font-semibold leading-none">{main.value}</span>
          <span className="pb-0.5 text-body text-oninverse/90">{main.label}</span>
        </p>
        {chart && <TrafficChart chart={chart} label={study.chartLabel!} className="mt-4" height="h-28" />}
        <p className="mt-4 flex items-center gap-3 rounded-[10px] bg-oninverse/[0.09] px-4 py-3">
          <span className="font-sans text-h4 font-semibold leading-none">{second.value}</span>
          <span className="text-body leading-snug text-oninverse/90">{second.label}</span>
        </p>
        <p className="mb-4 mt-3 text-base leading-snug text-oninverse/80">{study.note}</p>
        <div className="mt-auto"><ReadMore /></div>
      </div>
    </article>
  );
}

function ClosingCard({ className }: { className: string }) {
  return (
    <div className={`relative isolate row-span-3 flex min-h-[35rem] flex-col justify-end overflow-hidden rounded-card bg-inverse text-white ${className}`}>
      {/* Taller than the card and held at the bottom: that crops the ceiling away and keeps her face and tablet above the words. */}
      <div className="absolute inset-x-0 bottom-0 -z-10 h-[167%]">
        <Image
          src="/images/case-studies/hub/free-review.webp"
          alt="Woman in a brown blazer and glasses reading a tablet in a glass-walled office"
          fill
          sizes="760px"
          className="object-cover object-[37%_50%]"
        />
      </div>
      <div className="absolute inset-0 -z-10 bg-linear-to-t from-inverse via-inverse/80 via-50% to-transparent to-75%" aria-hidden />
      <span className={`${badge} absolute left-3 top-3 bg-amber text-white`}>Your business next?</span>
      <div className="p-card-lg">
        <h3 className="text-balance font-sans text-h2 font-semibold">Want results like these for your business?</h3>
        <p className="mt-4 text-body leading-relaxed">We&apos;ll review your website, SEO or Google Ads and show you the quickest wins.</p>
        <Button href="/book-a-consultation" variant="secondary" className="mt-7 self-start" data-event="case_studies_card_cta_click">
          Get a free review
        </Button>
      </div>
    </div>
  );
}

const isFull = (study: HubStudy) => study.slug === hubFeatured.slug || !!study.stats;
// Filtered, the full rows come first, so the cards under them fill their rows.
const inService = (service: HubService | "All") =>
  service === "All" ? hubStudies : hubStudies.filter((s) => s.services.includes(service)).sort((a, b) => Number(isFull(b)) - Number(isFull(a)));

export function CaseStudyProjects({ charts }: { charts: Record<string, TrafficChartData | undefined> }) {
  const [service, setService] = useState<HubService | "All" | null>(null);
  const active = service ?? "All";
  const studies = inService(active);
  // The small cards and the closing card fill whole rows: threes where they divide, else twos.
  const small = studies.filter((s) => !isFull(s)).length + 1;
  let wide = 0;

  return (
    <section id="projects" aria-labelledby="project-heading" className="scroll-mt-16 bg-surface">
      <div className="container-omh section-md">
        <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-7">
          <div>
            <Heading id="project-heading" label="Client projects" title="Browse by industry" accent="industry" />
            <p className="mt-4 text-lead text-ink/75">Find projects from businesses like yours.</p>
          </div>
          <ul aria-label="Filter by service" className="flex flex-wrap gap-2">
            {(["All", ...hubServices] as const).map((option) => {
              const on = active === option;
              return (
                <li key={option}>
                  <button
                    type="button"
                    aria-pressed={on}
                    onClick={() => setService(option)}
                    className={`flex min-h-11 cursor-pointer items-center gap-2 rounded-[10px] border px-4 font-sans text-base font-semibold transition-colors ${
                      on ? "border-inverse bg-inverse text-oninverse dark:border-oninverse/40" : "border-line bg-surface hover:border-ink/40"
                    }`}
                  >
                    {option}
                    <span className={`text-sm ${on ? "text-oninverse/75" : "text-ink/65"}`}>{inService(option).length}</span>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
        <p role="status" className="sr-only">
          {studies.length} client projects
        </p>

        {/* The cards rise in on a filter click only (service is null until then). */}
        <AiUgcGlow>
          <div key={active} className={`mt-header grid grid-cols-1 gap-grid md:grid-cols-2 md:max-lg:grid-flow-dense ${small % 3 ? "" : "lg:grid-cols-3"}`}>
            {studies.map((study, i) => {
              const card = { study, chart: charts[study.slug], style: { "--i": i } as CSSProperties, className: service ? "price-card" : "" };
              if (study.slug === hubFeatured.slug) return <FeaturedCard key={study.slug} {...card} />;
              if (study.stats) return <WideCard key={study.slug} flip={wide++ % 2 === 1} {...card} />;
              return <StudyCard key={study.slug} study={study} style={card.style} className={card.className} />;
            })}
            <ClosingCard className={small % 2 ? "md:max-lg:col-span-2" : ""} />
          </div>
        </AiUgcGlow>
      </div>
    </section>
  );
}

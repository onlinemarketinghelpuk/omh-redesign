import type { ReactNode } from "react";
import { Star } from "lucide-react";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { FinalCta } from "@/components/ui/FinalCta";
import { Eyebrow } from "@/components/ui/Proof";
import { StudyCard } from "@/components/case-studies/CaseStudyArchive";
import { hubStudies } from "@/lib/content/case-studies-hub";
import type { CaseStudyDetail as Detail, Evidence } from "@/lib/content/case-study-details";

// One anonymised case study, laid out as the client's sub-page briefs (2 Dec 2026) in the site's colours and type:
// the dark overview card beside the title, a problem / solution / results timeline, the evidence panel (Semrush,
// Google Ads or a drawn design concept, in site tokens instead of the tools' own colours), more studies, closing CTA.

const raised = "shadow-[0_24px_60px_-36px_rgb(0_0_0/0.4)]";
const frame = `mt-8 overflow-hidden rounded-card border border-line bg-surface ${raised}`;
const bar = "flex flex-wrap items-center justify-between gap-3 border-b border-line bg-soft/40 px-5 py-4";
const chip = "rounded-md border border-line bg-surface px-2.5 py-1 text-sm text-ink/70";
// Stands in for the hidden client domain or account name.
const hidden = <span aria-label="hidden" className="ml-1 inline-block h-3 w-24 rounded-full bg-ink/15 align-middle blur-[1.5px]" />;
const dot = (tone: string) => <span aria-hidden className={`mr-2 inline-block size-2 rounded-full ${tone}`} />;
const tones = ["bg-ink/25", "bg-amber"];
const strokes = ["stroke-ink/30", "stroke-amber"];
const tileCols: Record<number, string> = { 2: "grid-cols-2", 3: "grid-cols-3", 4: "grid-cols-2 sm:grid-cols-4" };

function Chart({ chart }: { chart: Extract<Evidence, { kind: "semrush" }>["chart"] }) {
  // ponytail: straight segments between the brief's points; its curves are a Semrush styling detail.
  const max = chart.y ? parseFloat(chart.y[chart.y.length - 1]) : Math.max(...chart.series.flat()) * 1.25;
  const pts = (line: number[]) => line.map((v, i) => `${(i / (line.length - 1)) * 600},${195 - (v / max) * 185}`);
  const last = chart.series.length - 1;
  return (
    <div className="p-5">
      {chart.legend && (
        <p className="flex gap-5 text-sm text-ink/70">
          {chart.legend.map((label, i) => (
            <span key={label}>
              {dot(tones[i])}
              {label}
            </span>
          ))}
        </p>
      )}
      {chart.head && (
        <p className="mt-2 flex flex-wrap items-baseline gap-x-3">
          <span className="font-sans text-body font-semibold">{chart.head[0]}</span>
          <span className="text-ink/70">{chart.head[1]}</span>
          {chart.head[2] && <span className="rounded-md bg-amber/15 px-2 text-sm font-semibold text-amber-deep">{chart.head[2]}</span>}
        </p>
      )}
      <div className="mt-4 grid grid-cols-[minmax(0,1fr)_auto] gap-3" aria-hidden>
        <svg viewBox="0 0 600 200" preserveAspectRatio="none" className="h-48 w-full">
          {[50, 100, 150].map((y) => (
            <line key={y} x1="0" x2="600" y1={y} y2={y} className="stroke-line" vectorEffect="non-scaling-stroke" />
          ))}
          <polygon points={`0,200 ${pts(chart.series[last]).join(" ")} 600,200`} className="fill-amber/10" />
          {chart.series.map((line, i) => (
            <polyline
              key={i}
              points={pts(line).join(" ")}
              fill="none"
              strokeWidth="2.5"
              strokeLinejoin="round"
              vectorEffect="non-scaling-stroke"
              className={strokes[i === last ? 1 : 0]}
            />
          ))}
        </svg>
        {chart.y && (
          <span className="flex h-48 flex-col-reverse justify-between text-sm text-muted">
            {chart.y.map((label) => (
              <span key={label}>{label}</span>
            ))}
          </span>
        )}
      </div>
      <p className="mt-2 flex justify-between text-sm text-muted" aria-hidden>
        {chart.x.map((label) => (
          <span key={label}>{label}</span>
        ))}
      </p>
    </div>
  );
}

function Semrush({ e }: { e: Extract<Evidence, { kind: "semrush" }> }) {
  return (
    <figure className={frame}>
      <figcaption className={bar}>
        <span className="font-sans text-body font-semibold">Domain Overview:{hidden}</span>
        <span className="flex flex-wrap gap-2">
          {e.chips.map((c) => (
            <span key={c} className={chip}>
              {c}
            </span>
          ))}
        </span>
      </figcaption>
      {e.tiles?.map((row, r) => (
        <dl key={r} className={`grid border-b border-line ${tileCols[row.length]}`}>
          {row.map((t) => (
            <div key={t.label} className="flex flex-col border-line px-5 py-4 not-first:border-l">
              <dt className="text-sm text-ink/70">{t.label}</dt>
              <dd className="font-sans text-h3 font-semibold text-amber-deep">{t.value}</dd>
              {t.note && <dd className="text-sm text-ink/60">{t.note}</dd>}
            </div>
          ))}
        </dl>
      ))}
      {e.table && (
        <div className="overflow-x-auto border-b border-line">
          <table className="w-full min-w-[30rem] text-sm">
            <thead>
              <tr className="text-ink/60">
                {e.table.head.map((h, i) => (
                  <th key={h} scope="col" className={`px-5 py-3 font-semibold ${i ? "text-right" : "text-left"}`}>
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {e.table.rows.map((row, r) => {
                const growth = r === e.table!.rows.length - 1;
                return (
                  <tr key={row[0]} className="border-t border-line">
                    <th scope="row" className={`px-5 py-3 text-left ${growth ? "font-semibold" : "font-normal"}`}>
                      {!growth && dot(tones[r])}
                      {row[0]}
                    </th>
                    {row.slice(1).map((cell, i) => (
                      <td key={i} className={`px-5 py-3 text-right ${growth ? "text-amber-deep" : ""}`}>
                        {cell}
                      </td>
                    ))}
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
      <Chart chart={e.chart} />
    </figure>
  );
}

function Ads({ e }: { e: Extract<Evidence, { kind: "ads" }> }) {
  return (
    <figure className={frame}>
      <figcaption className={bar}>
        <span className="font-sans text-body font-semibold">
          Google Ads <span className="font-normal text-ink/50">/ Campaigns</span>
        </span>
        <span className={chip}>Account:{hidden}</span>
      </figcaption>
      <div className="overflow-x-auto">
        <table className="w-full min-w-[34rem] text-sm">
          <thead>
            <tr className="text-left text-ink/60">
              {["Campaign", "Type", "Status", "Location"].map((h) => (
                <th key={h} scope="col" className="px-5 py-3 font-semibold">
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {e.rows.map(([campaign, type, location]) => (
              <tr key={campaign} className="border-t border-line">
                <th scope="row" className="px-5 py-3 text-left font-semibold text-amber-deep">
                  {campaign}
                </th>
                <td className="px-5 py-3">{type}</td>
                <td className="px-5 py-3">
                  {dot("bg-amber")}
                  Enabled
                </td>
                <td className="px-5 py-3">{location}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {e.setting && (
        <p className="flex items-center justify-between gap-4 border-t border-line bg-soft/40 px-5 py-4 text-sm">
          <span>
            {e.setting[0]}
            <strong>{e.setting[1]}</strong>
          </span>
          <span className="rounded-md bg-inverse px-2.5 py-0.5 font-semibold text-oninverse">{e.setting[2]}</span>
        </p>
      )}
      {e.ad && (
        <div className="border-t border-line p-5">
          <p className="eyebrow text-ink/70">Ad preview</p>
          <div className="mt-3 rounded-card border border-line p-5">
            <p className="text-sm font-semibold">Sponsored</p>
            <p className="mt-2 flex items-center gap-2.5" aria-label="Client name and site hidden">
              <span className="size-7 rounded-full bg-ink/10" />
              {hidden}
            </p>
            <p className="mt-3 font-sans text-body font-semibold text-amber-deep">{e.ad[0]}</p>
            <p className="mt-1 text-sm text-ink/75">{e.ad[1]}</p>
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
      className={`mt-8 rounded-card bg-soft px-5 pt-5 sm:px-8 sm:pt-8 ${raised}`}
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

function Step({ id, label, lead, points, children }: { id: string; label: string; lead: string; points: string[]; children?: ReactNode }) {
  return (
    <section
      aria-labelledby={id}
      className="relative grid gap-x-10 gap-y-4 border-t border-line py-10 pl-9 last:pb-0 md:grid-cols-[9rem_minmax(0,1fr)]"
    >
      <h2 id={id} className="flex items-center self-start font-sans text-body font-semibold">
        <span aria-hidden className="absolute left-0 size-3.5 rounded-full bg-amber ring-4 ring-amber/20" />
        {label}
      </h2>
      <div className="min-w-0">
        <h3 className="font-sans text-h4 font-medium">{lead}</h3>
        <ul className="mt-5 grid gap-3 text-body text-ink/75">
          {points.map((p) => (
            <li key={p} className="flex gap-3">
              <span aria-hidden className="mt-2.5 size-1.5 shrink-0 rounded-full bg-amber" />
              {p}
            </li>
          ))}
        </ul>
        {children}
      </div>
    </section>
  );
}

export function CaseStudyDetail({ study }: { study: Detail }) {
  const e = study.evidence;
  return (
    <article data-case-article={study.slug}>
      <div className="border-b border-line bg-warm">
        <Breadcrumbs
          className="container-omh py-3"
          items={[{ name: "Home", href: "/" }, { name: "Case Studies", href: "/case-studies" }, { name: study.category }]}
        />
      </div>

      {/* DOM order puts the title first on phones; from lg the overview card takes the left column. */}
      <div className="container-omh section-md grid items-start gap-x-16 gap-y-10 lg:grid-cols-[minmax(0,20rem)_minmax(0,1fr)]">
        <header className="lg:col-start-2">
          <Eyebrow>About the project</Eyebrow>
          <h1 className="mt-6 font-sans text-h1 font-semibold">
            {study.title[0]} <span className="block text-amber-deep">{study.title[1]}</span>
          </h1>
          <p className="mt-6 text-body leading-relaxed text-ink/75">{study.lede}</p>
          <ul className="mt-6 flex flex-wrap gap-2.5">
            {study.pills.map((p) => (
              <li key={p} className="rounded-full bg-teal/12 px-3.5 py-1 text-sm font-semibold text-amber-deep">
                {p}
              </li>
            ))}
          </ul>
        </header>

        <aside
          aria-label="Overview"
          className="rounded-card bg-inverse p-7 text-oninverse lg:sticky lg:top-28 lg:col-start-1 lg:row-span-2 lg:row-start-1"
        >
          <p className="eyebrow">Overview</p>
          <dl className="mt-3 divide-y divide-oninverse/12">
            {study.overview.map(([term, value]) => (
              <div key={term} className="py-3.5 last:pb-0">
                <dt className="eyebrow text-oninverse/60">{term}</dt>
                <dd className="mt-1 text-body leading-snug">{value}</dd>
              </div>
            ))}
          </dl>
        </aside>

        <div className="relative lg:col-start-2">
          <span aria-hidden className="absolute bottom-0 left-[6px] top-10 w-px bg-line" />
          <Step id="problem" label="Problem" lead={study.problem[0]} points={study.problem[1]} />
          <Step id="solution" label="Solution" lead={study.solution[0]} points={study.solution[1]} />
          <Step id="results" label="Results" lead={study.results[0]} points={study.results[1]}>
            {e.kind === "semrush" && <Semrush e={e} />}
            {e.kind === "ads" && <Ads e={e} />}
            {e.kind === "concept" && <Concept e={e} />}
            <p className="mt-3 text-sm text-muted">{study.source}</p>
            {study.review && (
              <figure className="mt-8 rounded-card border border-line bg-surface p-7">
                <p className="flex items-center gap-3">
                  <span className="flex gap-0.5" role="img" aria-label="Five stars">
                    {[0, 1, 2, 3, 4].map((i) => (
                      <Star key={i} className="size-5 fill-amber text-amber" aria-hidden />
                    ))}
                  </span>
                  <span className="text-sm text-muted">Google review</span>
                </p>
                <blockquote className="mt-4 font-sans text-h4 font-medium leading-snug">&ldquo;{study.review.quote}&rdquo;</blockquote>
                <figcaption className="mt-4 text-body text-ink/75">
                  <strong className="text-ink">{study.review.by[0]}</strong>, {study.review.by[1]}
                </figcaption>
              </figure>
            )}
          </Step>
        </div>
      </div>

      <section aria-labelledby="more-heading" className="container-omh section-md">
        <h2 id="more-heading" className="font-sans text-h2 font-semibold">
          More case studies
        </h2>
        <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {study.more.map((slug) => {
            const card = hubStudies.find((s) => s.slug === slug);
            return card && <StudyCard key={slug} study={card} />;
          })}
        </div>
      </section>

      <FinalCta title="Have a similar growth challenge?" titleAccent="growth challenge?" />
    </article>
  );
}

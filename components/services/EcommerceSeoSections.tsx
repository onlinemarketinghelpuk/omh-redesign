import Link from "next/link";
import { Bot, FileSearch, Link2, PackageSearch, Settings2, type LucideIcon } from "lucide-react";
import { Pointer } from "@/components/Pointer";
import { MediaFrame } from "@/components/ServiceMedia";
import { Reveal } from "@/components/Reveal";
import { CaseStudyVisual } from "@/components/case-studies/CaseStudyVisual";
import { ServiceBand as Band } from "@/components/services/ServiceBand";
import { ServiceFaqSection } from "@/components/services/ServiceFaqSection";
import { HighlightedText, ServiceSectionIntro as SectionIntro, withLinks } from "@/components/services/ServicePrimitives";
import { SiteTestimonials } from "@/components/Testimonials";
import { ArrowRight, Button } from "@/components/ui/Button";
import { CardGrid } from "@/components/ui/CardGrid";
import { CheckList } from "@/components/ui/CheckList";
import { FinalCta } from "@/components/ui/FinalCta";
import { PageHero } from "@/components/ui/PageHero";
import { ReviewProof } from "@/components/ui/Proof";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Split } from "@/components/ui/Split";
import { ComparisonTable } from "@/components/PriceListSections";
import { ecommerceSeoPackages } from "@/lib/content/price-list";
import { caseStudies } from "@/lib/content/case-studies";
import { ecommerceSeo as page } from "@/lib/content/ecommerce-seo";
import { CASE_STUDIES_LIVE } from "@/lib/flags";

/* /ecommerce-seo-services after the client's "ecommerce-seo-mockup-v2" HTML (17 Dec 2026). The mockup gave the copy
   and the section order; the layouts are the site's own, in the style of /local-seo and /seo-services. The page as it
   was is at /ecommerce-seo-services-oldv1 (EcommerceSeoSectionsOldv1.tsx). Copy: lib/content/ecommerce-seo.ts. */

const event = "ecommerce_seo";

export function EcommerceSeoHero() {
  const h = page.hero;
  return (
    <PageHero
      eyebrow={h.eyebrow}
      title={<HighlightedText text={h.title} highlight={h.titleAccent} />}
      body={h.body}
      actions={
        <>
          <Button href={h.primary.href} data-event={`${event}_hero_cta_click`}>{h.primary.label}</Button>
          <Button href={h.secondary.href} variant="secondary" data-event={`${event}_view_packages_click`}>{h.secondary.label}</Button>
        </>
      }
      stats={CASE_STUDIES_LIVE ? h.stats : undefined}
      statsNote={h.statsNote}
      media={
        <Pointer>
          <div className="pointer-parallax" role="img" aria-label={h.visualLabel}>
            <MediaFrame kind="image" theme="seo" ratio="16/11" title="Ecommerce SEO services" note="" source="/images/Services/ecommerce-seo-hero.png" alt="A laptop showing an online store analytics dashboard with rising organic revenue beside a smartphone displaying product search results with star ratings and prices." />
          </div>
        </Pointer>
      }
      proof={<ReviewProof serviceId="ecommerce-seo" heading="Ecommerce SEO backed by verified client trust" />}
    />
  );
}

/* "Sound familiar?": heading and button on one row, then the six problems as numbered cards. */
export function EcommerceSeoProblems() {
  const p = page.problems;
  return (
    <Band label={p.eyebrow}>
      <Reveal>
        <div className="flex items-end justify-between gap-8 max-md:block">
          <SectionHeader title={p.title} accent={p.titleAccent} body={p.body} />
          <Button href={page.hero.primary.href} className="shrink-0 max-md:mt-6" data-event={`${event}_problems_audit_click`}>{p.cta}</Button>
        </div>
        <CardGrid cols={3} as="ol" className="mt-header">
          {p.items.map(([title, body], index) => (
            <li key={title} className="surface-card rounded-card border border-line bg-surface p-card">
              <h3 className="flex items-baseline gap-3 font-sans text-h4 font-semibold">
                <span className="text-body font-semibold tabular-nums tracking-[0.14em] text-amber-deep">{String(index + 1).padStart(2, "0")}</span>
                {title}
              </h3>
              <p className="mt-3 text-body leading-relaxed text-ink/70">{body}</p>
            </li>
          ))}
        </CardGrid>
      </Reveal>
    </Band>
  );
}

/* Four services two by two, then AI search visibility across the full width on a dark card. */
const serviceIcons: readonly LucideIcon[] = [FileSearch, Settings2, PackageSearch, Link2];

export function EcommerceSeoServices() {
  const s = page.services;
  return (
    <Band label={s.eyebrow} tone="warm">
      <Reveal>
        <SectionIntro title={s.title} accent={s.titleAccent} body={s.body} bodyClassName="text-body" />
        <div className="mt-header grid gap-grid md:grid-cols-2">
          {s.items.map((item, index) => {
            const Icon = serviceIcons[index];
            return (
              <article key={item.title} className="surface-card rounded-card border border-line bg-surface p-card">
                <div className="flex items-center gap-3">
                  <span className="flex size-10 items-center justify-center rounded-[10px] bg-soft text-amber-deep" aria-hidden>
                    <Icon className="size-5" strokeWidth={1.75} />
                  </span>
                  <span className="text-body font-semibold tabular-nums tracking-[0.14em] text-amber-deep">{String(index + 1).padStart(2, "0")}</span>
                </div>
                <h3 className="mt-5 font-sans text-h4 font-semibold">{item.title}</h3>
                <p className="mt-3 text-body leading-relaxed text-ink/75">{item.body}</p>
              </article>
            );
          })}
          <article className="rounded-card bg-inverse p-card-lg text-oninverse md:col-span-2">
            <Split ratio="5/7" gap={10}>
              <div>
                <div className="flex items-center gap-3">
                  <span className="flex size-10 items-center justify-center rounded-[10px] bg-oninverse/10 text-amber" aria-hidden>
                    <Bot className="size-5" strokeWidth={1.75} />
                  </span>
                  <span className="text-body font-semibold tabular-nums tracking-[0.14em] text-amber">05</span>
                </div>
                <h3 className="mt-5 font-sans text-h3 font-semibold">{s.ai.title}</h3>
                <p className="mt-3 text-body leading-relaxed text-oninverse/75">{s.ai.body}</p>
              </div>
              <CheckList items={s.ai.points} divided inverse className="self-center" />
            </Split>
          </article>
        </div>
        <div className="mt-10 flex flex-wrap gap-4">
          <Button href="/book-a-consultation" data-event={`${event}_services_consult_click`}>{s.primary}</Button>
          <Button href="#packages" variant="secondary" data-event={`${event}_services_packages_click`}>{s.secondary}</Button>
        </div>
      </Reveal>
    </Band>
  );
}

export function EcommerceSeoPlatforms() {
  const p = page.platforms;
  return (
    <Band label={p.eyebrow} tone="white">
      <Reveal>
        <SectionHeader align="center" title={p.title} accent={p.titleAccent} body={p.body} />
        <CardGrid cols={3} className="mt-header">
          {p.items.map(([letter, title, body]) => (
            <article key={title} className="surface-card rounded-card border border-line bg-surface p-card text-center">
              <span className="mx-auto flex size-12 items-center justify-center rounded-full bg-inverse font-sans text-[20px] font-semibold text-oninverse" aria-hidden="true">{letter}</span>
              <h3 className="mt-5 font-sans text-h4 font-semibold">{title}</h3>
              <p className="mt-3 text-body leading-relaxed text-ink/75">{withLinks(body)}</p>
            </article>
          ))}
        </CardGrid>
        <div className="mt-10 flex justify-center">
          <Button href="/book-a-consultation" data-event={`${event}_platform_click`}>{p.cta}</Button>
        </div>
      </Reveal>
    </Band>
  );
}

/* "The growth path": heading, the example growth chart and the button on the left; the five steps on the right. */
export function EcommerceSeoJourney() {
  const j = page.journey;
  return (
    <Band label={j.eyebrow} tone="mist">
      <Reveal>
        <Split ratio="5/7" gap={10} sticky>
          <div>
            <SectionIntro size="md" title={j.title} accent={j.titleAccent} body={j.body} bodyClassName="text-body" />
            <GrowthChart />
            <div className="mt-6">
              <Button href="/book-a-consultation" data-event={`${event}_journey_fit_click`}>{j.cta}</Button>
            </div>
          </div>
          <ol className="grid gap-4">
            {j.steps.map(([title, body], index) => (
              <li key={title} className="flex gap-5 rounded-card border border-line bg-surface p-card">
                <span className="flex size-10 shrink-0 items-center justify-center rounded-full border-[1.5px] border-amber bg-amber/10 font-sans text-base font-semibold text-amber-deep">{index + 1}</span>
                <span>
                  <span className="block font-sans text-h4 font-semibold">{title}</span>
                  <span className="mt-2 block text-body leading-relaxed text-ink/70">{body}</span>
                </span>
              </li>
            ))}
          </ol>
        </Split>
      </Reveal>
    </Band>
  );
}

/* The mockup's organic revenue chart, drawn from the content values (£K a month) and labelled as an example. */
function GrowthChart() {
  const c = page.journey.chart;
  const max = 80;
  const x = (i: number) => 40 + (i * 340) / (c.values.length - 1);
  const y = (v: number) => 150 - (v / max) * 130;
  const line = c.values.map((v, i) => `${i ? "L" : "M"}${x(i).toFixed(1)},${y(v).toFixed(1)}`).join(" ");
  const last = c.values.length - 1;
  return (
    <figure className="mt-8 rounded-card border border-line bg-surface p-card">
      <p className="eyebrow text-muted">{c.label}</p>
      <p className="mt-2 font-sans text-h4 font-semibold">{c.title}</p>
      <p className="mt-1 text-bsm font-semibold text-ok">{c.change}</p>
      <svg viewBox="0 0 400 175" className="mt-4 w-full" role="img" aria-label={`${c.title}: from £${c.values[0]}K to £${c.values[last]}K a month, ${c.months[0]} to ${c.months[last]}`}>
        {[0, 25, 50, 75].map((v) => (
          <g key={v}>
            <line x1="40" x2="390" y1={y(v)} y2={y(v)} className="stroke-line" strokeDasharray={v ? "4" : undefined} />
            <text x="34" y={y(v) + 3} textAnchor="end" className="fill-muted text-[9px]">£{v ? `${v}K` : 0}</text>
          </g>
        ))}
        <path d={`${line} L${x(last)},150 L40,150 Z`} fill="var(--accent)" fillOpacity={0.12} />
        <path d={line} fill="none" stroke="var(--accent)" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round" />
        {c.values.map((v, i) => <circle key={i} cx={x(i)} cy={y(v)} r={i === last ? 4 : 3} fill="var(--accent)" />)}
        <text x={x(last)} y={y(c.values[last]) - 9} textAnchor="end" className="fill-amber-deep text-[10px] font-bold">£{c.values[last]}K</text>
        {c.months.map((m, i) => <text key={m + i} x={x(i)} y="168" textAnchor="middle" className="fill-muted text-[8px]">{m}</text>)}
      </svg>
      <dl className="mt-4 grid grid-cols-3 gap-4 border-t border-line pt-4">
        {c.stats.map(([label, value], i) => (
          <div key={label}>
            <dt className="text-sm uppercase tracking-[0.08em] text-muted max-sm:tracking-normal">{label}</dt>
            <dd className={`mt-1 whitespace-nowrap font-sans text-h4 font-semibold max-sm:text-body ${i === 1 ? "text-ok" : ""}`}>{value}</dd>
          </div>
        ))}
      </dl>
      <figcaption className="mt-4 text-sm text-muted">{c.note}</figcaption>
    </figure>
  );
}

/* Case-study proof: hidden until named case studies go live (the mockup's three result cards were placeholder data). */
export function EcommerceSeoResults() {
  if (!CASE_STUDIES_LIVE) return null;
  const r = page.results;
  const study = caseStudies.find((c) => c.slug === r.caseSlug)!;
  return (
    <Band label={r.eyebrow} tone="white">
      <Reveal>
        <SectionIntro title={r.title} accent={r.titleAccent} />
        <div className="mt-10 grid grid-cols-12 overflow-hidden rounded-card border border-line bg-surface max-lg:block">
          <CaseStudyVisual study={study} ratio="4/3" frameClassName="h-full rounded-none lg:aspect-auto!" className="col-span-5" />
          <div className="col-span-7 p-9 max-sm:p-6">
            <p className="text-[14px] font-semibold uppercase tracking-[0.14em] text-amber-deep">{r.label}</p>
            <h3 className="mt-4 font-sans text-h3 font-semibold text-balance">{r.heading}</h3>
            <p className="mt-4 text-body leading-relaxed text-ink/75">{r.body}</p>
            <Link href={`/case-studies/${study.slug}`} data-event={`${event}_case_study_click`} className="group mt-5 inline-flex items-center gap-2 font-semibold text-amber-deep hover:underline underline-offset-4">
              {r.cta}
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
            </Link>
            <dl className="mt-8 grid grid-cols-4 gap-4 border-t border-line pt-6 max-md:grid-cols-2">
              {study.results.map((result) => (
                <div key={result.label}>
                  <dd className="font-sans text-[clamp(28px,2vw,36px)] font-semibold leading-none">{result.value}</dd>
                  <dt className="mt-2 text-bsm leading-snug text-ink/70">{result.label}</dt>
                </div>
              ))}
            </dl>
            <p className="mt-5 text-bsm text-muted">{r.note}</p>
          </div>
        </div>
      </Reveal>
    </Band>
  );
}

/* Packages: the comparison table with a button per package, as on /seo-services. Rows from the mockup, prices from the
   shared price list. */
const pricing = ecommerceSeoPackages.rows.find((row) => row.label.startsWith("Pricing"))!;
const pageTable = { ...ecommerceSeoPackages, rows: [...page.packages.rows, pricing] };

export function EcommerceSeoPackages() {
  const p = page.packages;
  return (
    <Band label={p.eyebrow} id="packages" tone="warm">
      <div data-event={`${event}_pricing_view`}>
        <SectionIntro title={p.title} accent={p.titleAccent} body={p.body} bodyClassName="text-body" />
        <div className="mt-header">
          <ComparisonTable table={pageTable} cta={{ label: "Discuss package", href: "/book-a-consultation", event: `${event}_package_select` }} />
        </div>
        <p className="mt-6 text-bsm text-muted">{p.note}</p>
      </div>
    </Band>
  );
}

/* Why OMH: six figure cards (the mockup's big glyph over each reason), as the Affordable band on /seo-services. */
export function EcommerceSeoWhyOmh() {
  const w = page.whyOmh;
  return (
    <Band label={w.eyebrow} tone="white">
      <Reveal>
        <SectionHeader title={w.title} accent={w.titleAccent} body={w.body} />
        <CardGrid cols={3} className="mt-header">
          {w.reasons.map(([glyph, title, body]) => (
            <article key={title} className="surface-card rounded-card border border-line bg-surface p-card">
              <p className="font-sans text-[clamp(36px,28px+1.2vw,48px)] font-semibold leading-none text-amber" aria-hidden>{glyph}</p>
              <h3 className="mt-5 font-sans text-h4 font-semibold">{title}</h3>
              <p className="mt-3 text-body leading-relaxed text-ink/75">{body}</p>
            </article>
          ))}
        </CardGrid>
      </Reveal>
    </Band>
  );
}

/* Published reviews in place of the mockup's placeholder testimonials. */
export function EcommerceSeoTestimonials() {
  const t = page.testimonials;
  return <SiteTestimonials eventPrefix={event} title={t.title} titleAccent={t.titleAccent} tone="navy" autoplay />;
}

export function EcommerceSeoFAQ() {
  const f = page.faq;
  return (
    <ServiceFaqSection
      label={f.eyebrow}
      title={f.title}
      titleAccent={f.titleAccent}
      items={f.items}
      group="ecommerce-seo-faq"
      phoneEvent={`${event}_faq_phone_click`}
      headingSize="lg"
      headingMaxWidthClassName=""
      tone="mist"
    />
  );
}

export function EcommerceSeoFinalCTA() {
  const f = page.final;
  return <FinalCta title={f.title} titleAccent={f.titleAccent} />;
}

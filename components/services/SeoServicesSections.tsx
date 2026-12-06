import { Pointer } from "@/components/Pointer";
import { Reveal } from "@/components/Reveal";
import { MediaFrame } from "@/components/ServiceMedia";
import { ServiceTestimonials } from "@/components/Testimonials";
import { ServiceBand as Band } from "@/components/services/ServiceBand";
import { ServiceFaqSection } from "@/components/services/ServiceFaqSection";
import { ServiceProcessTimeline } from "@/components/services/ServiceProcessTimeline";
import {
  CheckIcon as Check,
  HighlightedText,
  ServiceSectionIntro as SectionIntro,
  withLinks,
} from "@/components/services/ServicePrimitives";
import { Button } from "@/components/ui/Button";
import { FinalCta } from "@/components/ui/FinalCta";
import { ReviewProof } from "@/components/ui/Proof";
import { PageHero } from "@/components/ui/PageHero";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Split } from "@/components/ui/Split";
import { CheckList } from "@/components/ui/CheckList";
import { SeoGroundworkPanels } from "@/components/services/SeoGroundworkPanels";
import { bestSeoServices as page } from "@/lib/content/seo-landing";
import { ComparisonTable } from "@/components/PriceListSections";
import { seoPackages } from "@/lib/content/price-list";

/* /seo-services after the client's "Final SEO Service Page Design" brief (6 Dec 2026): new hero stats, no claims row,
   a dark "Our groundwork" band, About and Who we work with merged into Why OMH, a dark Affordable band with cards,
   and a button per package. Copy comes from `bestSeoServices` in lib/content/seo-landing.ts. The page as it was is
   kept at /seo-services-oldv1 (SeoServicesSectionsOldv1.tsx). */

const event = "best_seo";

export function SeoHero() {
  return (
    <PageHero
      eyebrow={page.eyebrow}
      title={<HighlightedText text={page.title} highlight={page.titleAccent} />}
      body={page.standfirst}
      actions={
        <>
          <Button href="#checklist" data-event={`${event}_checklist_click`}>{page.ctas.checklist}</Button>
          <Button href="/book-a-consultation" variant="secondary" data-event={`${event}_audit_click`}>{page.ctas.audit}</Button>
        </>
      }
      stats={page.heroStats}
      statsStyle="figures"
      media={<Pointer><div className="pointer-parallax"><MediaFrame kind="image" theme="seo" ratio="16/11" title="Searching for a service" note="" source="/images/Services/seo-services-hero.png" alt="A laptop showing a search analytics dashboard with rising organic traffic beside a smartphone displaying search results with a local listing and review stars." /></div></Pointer>}
      proof={<ReviewProof serviceId="seo" heading="SEO work backed by verified client trust" />}
    />
  );
}

export function SeoGroundwork() {
  const g = page.groundwork!;
  return (
    <Band label="Our groundwork" tone="navy">
      <Reveal>
        <Split ratio="5/7" align="center">
          <div>
            <SectionIntro title={g.title} accent={g.accent} body={g.body} inverse bodyClassName="text-body" />
            <CheckList items={g.items} divided inverse className="mt-8" />
          </div>
          <SeoGroundworkPanels />
        </Split>
      </Reveal>
    </Band>
  );
}

// About and Who we work with in one band (brief section 03): the clients list replaces the second paragraph.
export function SeoWhy() {
  const s = page.smallBusiness!;
  return (
    <Band label={page.about.eyebrow}>
      <Reveal>
        <Split ratio="4/8" gap={10} sticky>
          <SectionIntro size="md" title={page.about.title} accent="Professional SEO Services" body={page.about.kicker} bodyClassName="text-body" />
          <div className="grid gap-6 md:grid-cols-12">
            <div className="rounded-card bg-inverse p-card text-oninverse md:col-span-5 lg:p-8">
              <p className="eyebrow text-oninverse/60">Organic traffic growth</p>
              <p className="mt-4 font-sans text-[clamp(40px,30px+1.4vw,56px)] font-semibold leading-none text-amber">Up to 466%</p>
              <p className="mt-5 text-body leading-relaxed text-oninverse/75">{page.about.body}</p>
            </div>
            <div className="flex flex-col justify-center md:col-span-7">
              <p className="eyebrow text-amber-deep">{s.audiencesLabel}</p>
              <ul className="mt-4">
                {s.audiences.map((audience) => (
                  <li key={audience} className="flex gap-3 border-b border-line py-4 font-sans text-h4 font-semibold last:border-b-0"><Check className="mt-1.5 size-4 shrink-0 text-amber-deep" />{audience}</li>
                ))}
              </ul>
            </div>
          </div>
        </Split>
      </Reveal>
    </Band>
  );
}

export function SeoServicesGrid() {
  return (
    <Band label={page.offering.eyebrow} tone="warm">
      <Reveal>
        <SectionIntro title={page.offering.title} body={withLinks(page.offering.body)} bodyClassName="text-body" />
        <div className="mt-header grid grid-cols-6 gap-grid max-lg:grid-cols-2 max-md:grid-cols-1">
          {page.services?.map((service, index) => (
            <article key={service.title} className={`surface-card rounded-card border border-line bg-surface p-card ${index < 2 ? "lg:col-span-3" : "lg:col-span-2"} max-lg:last:col-span-2 max-md:last:col-span-1`}>
              <span className="text-body font-semibold tracking-[0.12em] text-amber">{String(index + 1).padStart(2, "0")}</span>
              <h3 className="mt-5 font-sans text-h4 font-semibold">{service.title}</h3>
              <p className="mt-3 text-body leading-relaxed text-ink/75">{withLinks(service.body)}</p>
            </article>
          ))}
        </div>
      </Reveal>
    </Band>
  );
}

export function SeoMedia() {
  return (
    <Band label="Search landscape" tone="mist">
      <Reveal>
        <SectionHeader title="Make the route from search to useful page visible." body="How a site is crawled, how it performs in search, and how its content is structured." />
        {/* Every image at its own proportions, never cropped (client, 3 Nov 2026): the reports have lettering in them.
            Each row's columns are sized by the two images' width/height ratios, so both end on the same line. */}
        <div className="mt-header grid gap-6 md:grid-cols-[1.416fr_1.329fr]">
          <MediaFrame kind="screen" theme="seo" ratio="1492/1054" title="Organic search performance view" note="" source="/images/Services/Images on the pages/Organic search performance view SEO.png" alt="Illustrative organic search performance report showing clicks, impressions, average position and top queries." className="min-h-0!" />
          <MediaFrame kind="image" theme="seo" ratio="1446/1088" title="Crawl and architecture map" note="" source="/images/Services/Images on the pages/Crawl and architecture map.png" alt="Illustrative site crawl and architecture map showing page hierarchy and internal linking depth." className="min-h-0!" />
        </div>
        <div className="mt-6 grid gap-6 md:grid-cols-[1.498fr_1.654fr]">
          <MediaFrame kind="image" theme="seo" ratio="5000/3337" title="Searching on a tablet" note="" source="/images/Services/SEO 2.jpg" alt="A search results page open on a tablet, the view a customer sees before they choose a page." className="min-h-0!" />
          <MediaFrame kind="image" theme="seo" ratio="1920/1161" title="SEO review walkthrough" note="" source="/images/Services/SEO 1.jpg" alt="Search engine optimisation review" className="min-h-0!" />
        </div>
      </Reveal>
    </Band>
  );
}

// Brief section 06: the client's card layout on a dark band, paragraph under the heading, button to the packages.
export function SeoAffordable() {
  const a = page.affordable!;
  return (
    <Band label={a.eyebrow} tone="navy">
      <Reveal>
        <div className="flex items-end justify-between gap-8 max-md:block">
          <div>
            <h2 className="font-sans text-h2 font-semibold text-balance"><HighlightedText text={a.title} /></h2>
            <p className="mt-5 text-body leading-relaxed text-oninverse/72">
              {a.paragraphs[0]} <strong className="font-semibold text-oninverse">{a.paragraphs[1]}</strong>
            </p>
          </div>
          <Button href="#packages" className="shrink-0 max-md:mt-6" data-event={`${event}_affordable_packages_click`}>See our packages</Button>
        </div>
        <dl className="mt-header grid gap-grid md:grid-cols-3">
          {a.stats.map(([value, label, body]) => (
            <div key={label} className="flex flex-col rounded-card border border-oninverse/15 bg-oninverse/5 p-card">
              {/* dt first for the dl content model; order puts the figure on top, as in the client's design. */}
              <dt className="eyebrow order-2 mt-3 text-oninverse/70">{label}</dt>
              <dd className="order-1 font-sans text-[clamp(40px,30px+1.4vw,56px)] font-semibold leading-none text-amber">{value}</dd>
              {body && <dd className="order-3 mt-4 text-body leading-relaxed text-oninverse/72">{body}</dd>}
            </div>
          ))}
        </dl>
      </Reveal>
    </Band>
  );
}

// Brief section 07 ("update it for now"): the four struck-out rows go and two labels are corrected, on this page
// only; /pricing and /ecommerce-seo-services keep the price-list table until the client has reviewed it.
const droppedRows = ["Account Manager", "Campaign Set-up", "Ad Copywriting", "Conversion Optimisation"];
// Units in the cells, like "14 Days" and "24 hours" (client, 7 Dec 2026), so the months label loses its "(Months)".
const renamedRows: Record<string, readonly [label: string, unit?: string]> = {
  "Include Hours*": ["Included Hours*", "hours"],
  "Contract Length (Months)": ["Contract Length", "months"],
  "On Boarding": ["Onboarding"],
};
const pagePackages = {
  ...seoPackages,
  rows: seoPackages.rows
    .filter((row) => !droppedRows.includes(row.label))
    .map((row) => {
      const [label, unit] = renamedRows[row.label] ?? [row.label];
      return { label, values: unit ? row.values.map((value) => `${value} ${unit}`) : row.values };
    }),
};

export function SeoPackages() {
  return (
    <Band label="Packages" id="packages" tone="warm">
      <div data-event={`${event}_pricing_view`}>
        <SectionIntro title="Compare our SEO packages" accent="SEO packages" body="Four monthly packages, from 15 to 75 hours of SEO work. We confirm the right one for your business on a free 30 minute consultation." bodyClassName="text-body" />
        <div className="mt-header">
          <ComparisonTable table={pagePackages} cta={{ label: "Discuss package", href: "/book-a-consultation", event: `${event}_package_select` }} />
        </div>
        <p className="mt-6 text-bsm text-muted">{seoPackages.notes.find((note) => note.startsWith("*"))}</p>
      </div>
    </Band>
  );
}

export function SeoProcess() {
  const p = page.process!;
  return (
    <ServiceProcessTimeline
      label={p.eyebrow}
      title={p.title}
      titleAccent="SEO Process"
      body="Every engagement follows the same three steps, so you always know what is being worked on and why."
      steps={p.steps}
      action={{ label: page.ctas.checklist, event: `${event}_process_cta_click`, href: "#checklist" }}
    />
  );
}

export function SeoTestimonials() {
  const t = page.testimonials;
  return <ServiceTestimonials testimonials={t.items} label={t.eyebrow} title={t.title} body={t.body} eventPrefix={event} />;
}

export function SeoFAQ() {
  const f = page.faq!;
  return (
    <ServiceFaqSection
      label={f.eyebrow}
      title={f.title}
      titleAccent="SEO Services"
      items={f.items}
      group="best-seo-faq"
      phoneEvent={`${event}_faq_phone_click`}
      headingSize="lg"
      headingMaxWidthClassName=""
    />
  );
}

export function SeoFinalCTA() {
  return (
    <FinalCta
      id="checklist"
      title={page.cta.title}
      titleAccent={page.cta.accent}
    />
  );
}

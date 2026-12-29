import type { LucideIcon } from "lucide-react";
import {
  ChartColumnIncreasing,
  Check,
  CircleX,
  Compass,
  Files,
  KeyRound,
  Map as MapIcon,
  MapPin,
  MapPinCheck,
  MapPinOff,
  PhoneCall,
  PhoneForwarded,
  ShieldCheck,
  Trophy,
  UserX,
  Wrench,
} from "lucide-react";
import { Pointer } from "@/components/Pointer";
import { Reveal } from "@/components/Reveal";
import { MediaFrame } from "@/components/ServiceMedia";
import { MediaCarousel, type MediaSlide } from "@/components/ui/MediaCarousel";
import { SiteTestimonials } from "@/components/Testimonials";
import { PackageComparison } from "@/components/services/PackageComparison";
import { ServiceFaqSection } from "@/components/services/ServiceFaqSection";
import { ServiceBand, type ServiceBandTone } from "@/components/services/ServiceBand";
import { ServiceProcessTimeline } from "@/components/services/ServiceProcessTimeline";
import { withLinks } from "@/components/services/ServicePrimitives";
import { Button } from "@/components/ui/Button";
import { CardGrid } from "@/components/ui/CardGrid";
import { CheckList } from "@/components/ui/CheckList";
import { PageHero } from "@/components/ui/PageHero";
import { ReviewProof } from "@/components/ui/Proof";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { localSeo as content } from "@/lib/content/local-seo";
import { Eyebrow } from "@/components/ui/Eyebrow";

/*
  /local-seo after the client's "Final Local SEO Layouts" brief (30 Nov 2026): headings carry no full stops, the
  signals and fit sections have new layouts, the footprint images are a slider, every heading has an accent phrase, coverage and benefits share one band, and the "Why OMH" and
  "What we can promise" bands are gone. The page as it was is kept at /local-seo-oldv1 (LocalSeoSectionsOldv1.tsx).
*/

function Band({
  tone = "white",
  ...props
}: Omit<Parameters<typeof ServiceBand>[0], "accent" | "tone"> & { tone?: ServiceBandTone }) {
  return <ServiceBand {...props} tone={tone} accent="bg-amber" />;
}

export function LocalSeoHero() {
  return (
    <PageHero
      eyebrow={content.hero.eyebrow}
      title={
        <>
          Local SEO services that help <span className="text-amber-deep">nearby customers find your business</span>
        </>
      }
      body={content.hero.body}
      actions={
        <>
          <Button href={content.hero.primary.href} data-event="local_seo_hero_cta_click">
            {content.hero.primary.label}
          </Button>
          <Button href={content.hero.secondary.href} variant="secondary" data-event="local_seo_support_click">
            {content.hero.secondary.label}
          </Button>
        </>
      }
      stats={[
        ["Packages from", "£450"],
        ["Agreement term", "3 months"],
        ["Monthly hours", "10 to 20 hours"],
      ]}
      statsStyle="divided"
      media={
        <Pointer>
          <div className="pointer-parallax">
            <MediaFrame
              kind="screen"
              theme="seo"
              ratio="16/11"
              title="Local search visibility view"
              note="Replace with an approved local rank, Google Business Profile or location-performance screen with dates and metric definitions visible."
              source="/images/Services/local-seo-hero.webp"
              alt="A smartphone showing a map with location pins and a business listing beside a tablet displaying a local performance dashboard with calls and direction requests."
            />
          </div>
        </Pointer>
      }
      proof={<ReviewProof serviceId="seo" heading="Local SEO work backed by verified client trust" />}
    />
  );
}

// Header across the top, then the six signals as numbered cards, three to a row (client: "think about a
// different layout"; it was a sticky side header beside a ruled list).
export function LocalSeoSignals() {
  return (
    <Band label="Local visibility signals">
      <Reveal>
        <SectionHeader
          title="Fix the local SEO gaps that stop nearby customers finding and trusting you"
          accent="finding and trusting you"
          body="A local SEO audit identifies whether the main issue sits in the profile, website, business data, reviews or reporting."
        />
        <CardGrid cols={3} as="ol" className="mt-header">
          {content.signals.map(([title, body], index) => (
            <li key={title} className="surface-card rounded-card border border-line bg-surface p-card">
              <h3 className="flex items-baseline gap-3 font-sans text-h4 font-semibold">
                <span className="text-body font-semibold tabular-nums tracking-[0.14em] text-amber-deep">
                  {String(index + 1).padStart(2, "0")}
                </span>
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

// Two separate cards, like the fit block on /ai-services: cream for a good fit, grey for not the right one, a
// circled mark on each heading (green for a good fit, as on /ai-services) and one icon per line, centred on the
// line's first row of text.
const fitIcons: Record<"good" | "notFit", readonly LucideIcon[]> = {
  good: [MapPin, PhoneCall, KeyRound, Wrench],
  notFit: [Trophy, MapPinOff, Files, UserX],
};

function FitCard({ kind, title, items }: { kind: "good" | "notFit"; title: string; items: readonly string[] }) {
  const good = kind === "good";
  return (
    <div className={`rounded-card border border-line p-card-lg ${good ? "bg-soft/70" : "bg-muted/8"}`}>
      <h3 className="flex items-center gap-3 font-sans text-h3 font-semibold">
        {good ? (
          <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-ok text-surface" aria-hidden>
            <Check className="size-5" strokeWidth={2.5} />
          </span>
        ) : (
          <CircleX className="size-10 shrink-0 text-muted" strokeWidth={1.5} aria-hidden />
        )}
        {title}
      </h3>
      <ul className="mt-6">
        {items.map((item, index) => {
          const Icon = fitIcons[kind][index];
          return (
            <li key={item} className="flex items-start gap-4 border-b border-line py-4 text-body leading-snug last:border-b-0 last:pb-0">
              <span className={`flex size-9 shrink-0 items-center justify-center rounded-full bg-surface ${good ? "text-amber-deep" : "text-muted"}`}>
                <Icon className="size-4.5" aria-hidden />
              </span>
              <span className={`pt-1.5 ${good ? "text-ink/85" : "text-ink/70"}`}>{item}</span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export function LocalSeoFit() {
  return (
    <Band label="Who this is for" tone="mist">
      <Reveal>
        <SectionHeader
          kicker="A useful starting point"
          title="Local SEO for small businesses: is it right for you?"
          accent="is it right for you?"
          body="Local SEO services are designed for small businesses serving real customers in defined locations. This is not a route to invented locations or guaranteed rankings. We are based in Hullbridge, Essex, and work with small businesses across the UK."
        />
        <div className="mt-header grid gap-grid md:grid-cols-2">
          <FitCard kind="good" title="A good fit" items={content.fit.good} />
          <FitCard kind="notFit" title="Not the right engagement" items={content.fit.notFit} />
        </div>
      </Reveal>
    </Band>
  );
}

// Header on top, then the three images in a slider with a caption card each (client, 30 Nov 2026: the image grid
// did not look professional). Screenshots are shown whole; the photo fills its frame from the top.
const footprintSlides: readonly MediaSlide[] = [
  {
    src: "/images/Services/Images on the pages/Google Business Profile and local performance local SEO.webp",
    alt: "Illustrative Google Business Profile performance view showing calls, direction requests, website clicks and search queries for a dated period.",
    title: "Google Business Profile performance",
    caption: "Views, searches, direction requests, phone calls and website clicks from the profile.",
    fit: "contain",
  },
  {
    src: "/images/Services/Images on the pages/Business details and directory review.webp",
    alt: "Illustrative business details and directory audit showing name, address and phone consistency across listings.",
    title: "Business details and directory audit",
    caption: "Name, address and phone consistency across Google, Bing, Facebook, Yelp, Yellow Pages and TripAdvisor.",
    fit: "contain",
  },
  {
    src: "/images/Services/Local SEO.webp",
    alt: "Two people on a sofa looking at a laptop that shows a local SEO services page, one holding a notebook and pen.",
    title: "Local search optimisation",
    caption: "Profile, local pages, directories and reviews worked on as one programme.",
    fit: "cover",
  },
];

export function LocalSeoMap() {
  return (
    <Band label="Local search footprint">
      <Reveal>
        <SectionHeader
          title="Your profile, website and business details should tell the same story"
          accent="tell the same story"
          body="We check the places customers look before they call or visit: your profile, local pages, directories and reviews, as one connected set."
        />
        <div className="mt-header">
          <MediaCarousel slides={footprintSlides} label="Local search footprint images" eventPrefix="local_seo" />
        </div>
      </Reveal>
    </Band>
  );
}

// Coverage and benefits in one band, split by a rule (client brief, sections 05 + 06).
const benefitIcons: readonly LucideIcon[] = [MapPinCheck, PhoneForwarded, MapIcon, ShieldCheck, Compass, ChartColumnIncreasing];

export function LocalSeoCoverage() {
  return (
    <Band label="Local SEO coverage">
      <Reveal>
        <SectionHeader
          title="What our local SEO optimisation services include"
          accent="local SEO optimisation services"
          body="We provide local SEO in the UK for small and local businesses. Our local search engine optimisation services cover your Google Business Profile, website, directories and reviews, with ongoing support and management."
        />
        <p className="mt-3 text-lead leading-relaxed text-ink/75">
          Your local SEO package and written proposal confirm which profile, website, directory, review and reporting tasks are included.
        </p>
        {/* Each card is five subgrid rows, so every checklist starts on the same line whatever the length of the
            text above it (client: the lists sat at four different heights). */}
        <CardGrid cols={4} className="mt-header">
          {content.workstreams.map((stream, index) => (
            <article key={stream.title} className="surface-card row-span-5 grid grid-rows-subgrid gap-0 rounded-card border border-line bg-surface p-card">
              <span className="text-body font-semibold tracking-[0.14em] text-amber-deep">
                {String(index + 1).padStart(2, "0")}
              </span>
              <p className="eyebrow mt-4 text-amber-deep">{stream.label}</p>
              <h3 className="mt-3 font-sans text-h4 font-semibold">{stream.title}</h3>
              <p className="mt-3 text-body leading-relaxed text-ink/68">{stream.body}</p>
              <CheckList items={stream.items} className="mt-5 border-t border-line pt-4" />
            </article>
          ))}
        </CardGrid>

        <div className="mt-header border-t border-line pt-header">
          {/* The sub-section's own label, centred with its heading and description (client, 1 Dec 2026). */}
          <div className="mb-label text-center"><Eyebrow>Local SEO benefits</Eyebrow></div>
          <SectionHeader
            align="center"
            title="How local SEO services make your business easier to find, check and contact"
            accent="easier to find, check and contact"
            body="Traffic, leads, maps, reputation, geography and visibility are where local SEO marketing services pay off for small businesses. Here is what each one means in practice."
          />
          <div className="mt-header grid grid-cols-2 gap-x-12 max-md:grid-cols-1">
            {content.benefits.map(([title, body], index) => {
              const Icon = benefitIcons[index];
              return (
                <article key={title} className="flex gap-4 border-t border-line py-6">
                  <Icon className="mt-0.5 size-6 shrink-0 text-amber-deep" strokeWidth={1.75} aria-hidden />
                  <div>
                    <h3 className="font-sans text-h4 font-semibold">{title}</h3>
                    <p className="mt-2.5 text-body leading-relaxed text-ink/75">{withLinks(body)}</p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </Reveal>
    </Band>
  );
}

export function LocalSeoProcess() {
  return (
    <ServiceProcessTimeline
      label="How local SEO is delivered"
      bandAccent="bg-amber"
      title="From local SEO audit to monthly improvement"
      titleAccent="monthly improvement"
      body="We agree the locations, access and measurement first, then work through the profile, website and local business data in priority order. Each step is documented so you can see what your local SEO consultant has done and what comes next."
      steps={content.process}
      action={{ label: "Request a local visibility review", event: "local_seo_review_click" }}
    />
  );
}

export function LocalSeoPricing() {
  return (
    <Band label="Packages" id="packages" tone="warm">
      <Reveal>
        <SectionHeader
          title="Compare the three published local SEO packages"
          accent="local SEO packages"
          body="Three packages across fifteen comparison points, from included hours to keywords tracked."
        />
        <p className="mt-5 text-body leading-relaxed text-ink/65">
          The package name is not a recommendation. Your local SEO specialist will confirm billing frequency, VAT,
          exact deliverables and agreement terms in the written proposal before work begins.
        </p>
        <PackageComparison
          caption="Local SEO package comparison by inclusion and price"
          packages={content.packages}
          groups={content.packageGroups}
          notes={content.notes}
          event="local_seo_package_select"
        />
      </Reveal>
    </Band>
  );
}

export function LocalSeoReviews() {
  return <SiteTestimonials eventPrefix="local_seo" />;
}

export function LocalSeoFAQ() {
  return (
    <ServiceFaqSection
      label="Local SEO FAQ"
      title="Questions before choosing a local SEO package"
      titleAccent="local SEO package"
      description="Confirm locations, profile ownership, website access, exact deliverables, review responsibilities, reporting definitions and agreement terms before signing."
      items={content.faqs.map(([q, a]) => ({ q, a }))}
      group="local-seo-faq"
      phoneEvent="local_seo_phone_click"
      headingSize="lg"
      headingMaxWidthClassName=""
      bandAccent="bg-amber"
      tone="mist"
    />
  );
}

/* Not the shared FinalCta: its demo form is for the AI voice agents (client brief, 29 Dec 2026). This page only. */
export function LocalSeoFinalCTA() {
  return (
    <section className="dark-grid bg-inverse text-oninverse">
      <div className="container-omh section-md flex items-center justify-between gap-x-16 gap-y-8 max-lg:flex-col max-lg:items-start">
        <SectionHeader
          inverse
          title="Check where your local SEO needs work"
          accent="local SEO needs work"
          accentClassName="text-amber"
          body="Tell us about your business and the areas you serve. We will look at your Google Business Profile, website and business details, then tell you what to fix first."
          bodyClassName="max-w-3xl"
        />
        <Button href="/book-a-consultation" data-event="local_seo_final_cta_click" className="shrink-0">Check my local visibility</Button>
      </div>
    </section>
  );
}

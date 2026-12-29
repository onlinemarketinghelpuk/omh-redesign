import Link from "next/link";
import { AppWindow, ArrowDown, ArrowRight, CalendarRange, Database, Info, Magnet, MessageSquareQuote, Milestone, Quote, ShieldCheck, ShoppingBag, Star, TrendingUp } from "lucide-react";
import { CaseStudyProjects } from "@/components/case-studies/CaseStudyProjects";
import { Reveal } from "@/components/Reveal";
import { AiUgcGlow } from "@/components/services/AiUgcVideo";
import { LawPpcLead } from "@/components/services/LawFirmPpcSections";
import { ServiceBand } from "@/components/services/ServiceBand";
import { Button } from "@/components/ui/Button";
import { DeckSlider } from "@/components/ui/DeckSlider";
import { FinalCta } from "@/components/ui/FinalCta";
import { GlowCard } from "@/components/ui/GlowCard";
import { Heading } from "@/components/ui/Heading";
import { GoogleMark, TrustpilotMark } from "@/components/ui/Proof";
import Image from "@/components/ui/SiteImage";
import { Split } from "@/components/ui/Split";
import { hubGoals, hubPromise, hubProof, hubSlides, hubStudies } from "@/lib/content/case-studies-hub";
import { caseStudyDetails } from "@/lib/content/case-study-details";

/* The /case-studies hub, redesigned 29 Dec 2026 to sit with /insights and /pricing. The words are the client's brief and
   stay as they are ("you have removed the real content"): the design changes, the copy does not. The hero's slider is the
   one from /insights; the review scores are in the strip under the hero only. The sections below the projects are the
   ones of /ai-ugc-video-ads and /law-firm-ppc (client, same day): offer cards, customer reviews, team, pricing card. */

const detailOf = (slug: string) => caseStudyDetails.find((study) => study.slug === slug)!;
// Picked out here, on the server, so the browser is not sent every project's full copy.
const charts = Object.fromEntries(
  hubStudies.flatMap(({ slug, chartLabel }) => {
    const { evidence } = detailOf(slug);
    return chartLabel && evidence.kind === "semrush" ? [[slug, evidence.chart]] : [];
  }),
);

const slides = hubSlides.map(({ slug, value, label }, i) => {
  const study = hubStudies.find((s) => s.slug === slug)!;
  const { title, results } = detailOf(slug);
  return {
    key: slug,
    title: study.industry,
    href: `/case-studies/${slug}`,
    content: (
      <>
        <span className="relative block aspect-[2/1] overflow-hidden rounded-[10px]">
          <Image src={`/images/case-studies/industry/${study.image}.webp`} alt={study.alt} fill priority={i === 0} sizes="(max-width: 1024px) 100vw, 45vw" className="object-cover transition-transform duration-700 ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-[1.035]" />
        </span>
        <div className="flex flex-1 flex-col px-2 pb-3 pt-6 sm:px-5">
          <Heading size="h3" title={title.join(" ")} />
          <p className="mt-2 text-base text-oninverse/85">{study.industry} · {study.tag}</p>
          <p className="mt-3 text-body leading-relaxed text-oninverse/90">{results[0]}</p>
          <div className="mt-auto flex flex-wrap items-end justify-between gap-x-6 gap-y-4 pt-6">
            <span>
              <span className="block font-sans text-h2 font-semibold leading-none">{value}</span>
              <span className="mt-2 block text-base text-oninverse/90">{label}</span>
            </span>
            <span className="inline-flex items-center gap-2 font-semibold">
              Read the case study
              <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden />
            </span>
          </div>
        </div>
      </>
    ),
  };
});

const tile = "flex shrink-0 items-center justify-center rounded-[10px] bg-soft text-amber-deep dark:bg-oninverse/10 dark:text-oninverse";
const proofMarks = [
  <MessageSquareQuote key="n" className="size-5" strokeWidth={1.75} />,
  <Star key="s" className="size-5" strokeWidth={1.75} />,
  <TrustpilotMark key="t" className="size-5" />,
  <GoogleMark key="g" className="size-5" />,
];

function Hero() {
  return (
    <section className="hero-grid overflow-x-clip bg-warm">
      <div className="container-omh section-hero">
        <div className="rv in rv-now grid items-center gap-x-12 gap-y-10 lg:grid-cols-[3fr_2fr]">
          <div>
            <Heading as="h1" label="Client case studies" title="How we help UK businesses win more customers online" accent="win more customers online" accentClassName="block text-amber-deep" className="tracking-[-0.028em]" />
            <p className="mt-6 max-w-2xl text-lead leading-relaxed text-ink/75">
              See the challenges we solved and the work we delivered with Google Ads, SEO and websites, across a range
              of UK industries.
            </p>
            <p className="mt-5 flex items-start gap-3 text-body font-medium">
              <span className={`${tile} size-7`} aria-hidden><ShieldCheck className="size-4" strokeWidth={1.75} /></span>
              We keep client names confidential, so each project is shown by industry.
            </p>
            <div className="mt-8 flex flex-wrap gap-3.5 max-sm:flex-col">
              <Button href="/book-a-consultation" data-event="case_studies_hero_review_click">
                Get a free marketing review
              </Button>
              <Button href="#projects" variant="secondary" data-event="case_studies_hero_browse_click">
                Browse by industry <ArrowDown className="size-4" aria-hidden />
              </Button>
            </div>
          </div>
          <DeckSlider cards={slides} label="Three client case studies" noun="case study" />
        </div>

        <dl className="mt-12 grid gap-x-6 gap-y-5 rounded-card border border-line bg-surface p-card sm:grid-cols-2 lg:grid-cols-4">
          {hubProof.map((item, i) => (
            <div key={item.label} className="grid grid-cols-[auto_minmax(0,1fr)] items-center gap-x-3.5">
              <dt className="col-start-2 text-body leading-snug text-ink/75">{item.label}</dt>
              <dd className="col-start-2 row-start-1 font-sans text-h4 font-semibold">{item.value}</dd>
              <dd className={`${tile} col-start-1 row-span-2 row-start-1 size-11`} aria-hidden>{proofMarks[i]}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

const GOAL_ICONS = [Magnet, TrendingUp, AppWindow, ShoppingBag];

/* Each card links to the service page for that goal. */
function Goals() {
  return (
    <ServiceBand label="Business goals" tone="white" labelStyle="none">
      <Reveal>
        <Heading label="Business goals" title="Explore results by business goal" accent="business goal" />
        <AiUgcGlow>
          <ul className="ugc-stagger mt-header grid gap-grid md:grid-cols-2">
            {hubGoals.map((goal, i) => (
              <li key={goal.title}>
                <GlowCard i={i} icon={GOAL_ICONS[i]} title={goal.title} tags={goal.industries}>
                  <Button href={goal.href} variant="secondary" data-event="case_studies_goal_click">{goal.link}</Button>
                </GlowCard>
              </li>
            ))}
          </ul>
        </AiUgcGlow>
      </Reveal>
    </ServiceBand>
  );
}

/* The customer reviews band (components/Testimonials.tsx) for one review, so nothing slides or hides. */
function Review() {
  return (
    <ServiceBand label="Client reviews" tone="dark" labelStyle="none">
      <Reveal className="grid gap-x-12 gap-y-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]">
        <div>
          <Heading label="Client reviews" light title="In our clients' words" accent="clients' words" accentClassName="text-amber" />
          {/* Link, not Button: Button drops /case-studies hrefs while CASE_STUDIES_LIVE is false. */}
          <Link href="/case-studies/professional-services" data-event="case_studies_review_click" className="button-motion btn-secondary mt-8">
            Read the case study
          </Link>
        </div>
        <figure className="rounded-card border border-oninverse/12 bg-oninverse/[0.04] p-[clamp(24px,3vw,36px)]">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <Quote className="size-12 rotate-180 fill-amber text-amber" aria-hidden />
            <span className="flex flex-wrap items-center gap-x-4 gap-y-2 text-body font-semibold">
              <span className="flex items-center gap-2.5"><GoogleMark className="size-5" /> Google review</span>
              <span className="flex gap-0.5" role="img" aria-label="Five stars">
                {[0, 1, 2, 3, 4].map((n) => <Star key={n} className="size-4 fill-amber text-amber" aria-hidden />)}
              </span>
            </span>
          </div>
          <blockquote className="mt-6 grid gap-4 font-body text-[clamp(19px,1.3vw,22px)] leading-[1.42] text-oninverse/88">
            <p>
              &ldquo;Since using their SEO services, our website rankings have improved significantly, resulting in much
              greater online visibility and a substantial increase in enquiries and new business leads.&rdquo;
            </p>
            <p>
              &ldquo;We have been working with Online Marketing Help for nearly two years, and we couldn&apos;t be happier
              with the results. The team are professional, knowledgeable, approachable and genuinely committed to
              helping our business succeed.&rdquo;
            </p>
          </blockquote>
          <figcaption className="mt-7 flex flex-wrap items-center gap-x-3 gap-y-1 border-t border-oninverse/12 pt-4 text-body">
            <span className="font-sans font-semibold">Director</span>
            <span className="text-oninverse/62">Professional Services client</span>
          </figcaption>
        </figure>
      </Reveal>
    </ServiceBand>
  );
}

const PROMISE_ICONS = [Milestone, CalendarRange, Database, Info];

/* The pricing card of /law-firm-ppc: the promise on the left, what comes with each number on the right. */
function ReportingPromise() {
  return (
    <ServiceBand label="Our reporting promise" labelStyle="none">
      <Reveal>
        <div className="rounded-card border border-line bg-surface p-10 max-sm:p-5">
          <Split ratio="5/7" gap={10}>
            <div>
              <Heading label="Our reporting promise" title="Every number comes with its context" accent="its context" />
              <p className="mt-5 text-body leading-relaxed text-ink/75">
                Where we share a figure, we show the timeframe and where the data came from, so you can judge it for
                yourself.
              </p>
              <p className="mt-6 border-t border-line pt-5 text-body leading-relaxed text-ink/75">
                Results from one project show past work. They are not a forecast or guarantee for another business.
              </p>
            </div>
            <dl className="grid content-center gap-x-8 gap-y-9 sm:grid-cols-2 lg:h-full lg:border-l lg:border-line lg:pl-10">
              {hubPromise.map(([title, body], i) => {
                const Icon = PROMISE_ICONS[i];
                return (
                  <div key={title}>
                    <dt className="flex items-center gap-3 font-sans text-h4 font-semibold">
                      <span className="flex size-8 shrink-0 items-center justify-center rounded-[8px] bg-soft text-amber-deep dark:bg-oninverse/10 dark:text-oninverse" aria-hidden><Icon className="size-4" strokeWidth={1.75} /></span>
                      {title}
                    </dt>
                    <dd className="mt-3 text-body leading-relaxed text-ink/75">{body}</dd>
                  </div>
                );
              })}
            </dl>
          </Split>
        </div>
      </Reveal>
    </ServiceBand>
  );
}

export function CaseStudyArchive() {
  return (
    <div data-case-archive>
      <Hero />
      <CaseStudyProjects charts={charts} />
      <Goals />
      <Review />
      <LawPpcLead event="case_studies" />
      <ReportingPromise />
      <FinalCta title="Have a similar growth challenge?" titleAccent="growth challenge?" />
    </div>
  );
}

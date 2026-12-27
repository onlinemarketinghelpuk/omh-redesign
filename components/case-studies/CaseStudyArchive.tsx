"use client";

import { useState, type CSSProperties } from "react";
import Image from "@/components/ui/SiteImage";
import Link from "next/link";
import { ArrowDown, Check, LockKeyhole, Star } from "lucide-react";
import { ArrowRight, Button } from "@/components/ui/Button";
import { FinalCta } from "@/components/ui/FinalCta";
import { Eyebrow } from "@/components/ui/Proof";
import {
  hubFeatured,
  hubGoals,
  hubHeroCards,
  hubPromise,
  hubProof,
  hubServices,
  hubStudies,
  type HubService,
  type HubStudy,
} from "@/lib/content/case-studies-hub";

// The /case-studies hub, laid out as the client's anonymised brief (v7, 2 Dec 2026) in the site's colours and type:
// the brief's navy is the site's black (`inverse`), its gold is the one brown accent (`amber`).

const small = "text-[14px]";
const pill = `inline-flex items-center rounded-full px-3 py-1 ${small} font-semibold`;
const lightPill = `${pill} bg-teal/12 text-amber-deep`;
const darkPill = `${pill} bg-oninverse/10 text-oninverse/85`;
const caps = `${small} font-semibold uppercase tracking-[0.16em]`;
const stat = "font-sans text-h2 font-semibold leading-none";
const raised = "shadow-[0_24px_60px_-36px_rgb(0_0_0/0.4)]";
const ring = "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber";
// Entrance delay for each hero card (globals.css .cs-card).
const delay = (seconds: number) => ({ "--d": `${seconds}s` }) as CSSProperties;

function Hero() {
  return (
    <header className="hero-grid overflow-x-clip bg-warm">
      <div className="container-omh section-md">
        <div className="grid items-center gap-x-12 gap-y-12 lg:grid-cols-[minmax(0,1.7fr)_minmax(0,1fr)]">
          <div>
            <Eyebrow>Client case studies</Eyebrow>
            {/* 56px at desktop (the brief's size), so each phrase holds one line beside the cards. */}
            <h1 className="mt-7 font-sans text-[clamp(2.5rem,1.9rem+2.2vw,3.5rem)] font-semibold leading-[1.06]">
              How we help UK businesses <span className="block text-amber-deep">win more customers online</span>
            </h1>
            <p className="mt-6 text-body leading-relaxed text-ink/75">
              See the challenges we solved and the work we delivered with Google Ads, SEO and websites, across a range
              of UK industries.
            </p>
            <p className="mt-5 flex items-center gap-3 text-body text-ink/85">
              <LockKeyhole className="size-5 shrink-0 text-amber-deep" aria-hidden />
              We keep client names confidential, so each project is shown by industry.
            </p>
            <div className="mt-9 flex flex-wrap gap-3.5 max-sm:flex-col">
              <Button href="/book-a-consultation" data-event="case_studies_hero_review_click">
                Get a free marketing review
              </Button>
              <Button href="#projects" variant="secondary" data-event="case_studies_hero_browse_click">
                Browse by industry <ArrowDown className="size-4" aria-hidden />
              </Button>
            </div>
          </div>

          <ul className="grid gap-4" aria-label="Recent client results">
            {hubHeroCards.map((card, i) => (
              <li
                key={card.industry}
                style={delay(0.15 * (i + 1))}
                className={`cs-card flex items-center justify-between gap-4 rounded-card p-6 ${raised} ${
                  i === 0 ? "bg-inverse text-oninverse" : "border border-line bg-surface"
                }`}
              >
                <div>
                  <p className="text-body font-semibold">{card.industry}</p>
                  <p className={`mt-1 ${stat} ${i === 0 ? "text-amber" : "text-amber-deep"}`}>{card.value}</p>
                  <p className={`mt-2 text-body ${i === 0 ? "text-oninverse/75" : "text-ink/70"}`}>{card.label}</p>
                </div>
                <span className={i === 0 ? darkPill : lightPill}>{card.tag}</span>
              </li>
            ))}
          </ul>
        </div>

        <dl className="mt-14 grid overflow-hidden rounded-card bg-inverse text-oninverse sm:grid-cols-2 lg:grid-cols-4">
          {hubProof.map((item) => (
            <div key={item.label} className="flex flex-col border-oninverse/12 px-9 py-8 max-sm:border-t max-sm:first:border-t-0 sm:even:border-l lg:border-l lg:first:border-l-0">
              <dt className="mt-3 text-body text-oninverse/75">{item.label}</dt>
              <dd className={`order-first ${stat} text-amber`}>{item.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </header>
  );
}

function Featured() {
  const f = hubFeatured;
  return (
    <section aria-label="Featured case study" className="container-omh section-md">
      <div className="grid overflow-hidden rounded-card bg-inverse text-oninverse shadow-[0_36px_90px_-48px_rgb(0_0_0/0.6)] lg:grid-cols-2">
        <div className="p-[clamp(28px,4vw,56px)]">
          <div className="flex flex-wrap gap-2.5">
            <span className={`${pill} bg-amber text-white`}>Featured case study</span>
            <span className={darkPill}>{f.tag}</span>
          </div>
          <h2 className="mt-6 font-sans text-h2 font-semibold">{f.industry}</h2>
          <p className={`${caps} mt-6 text-oninverse/60`}>Challenge</p>
          <p className="mt-2 text-body leading-relaxed text-oninverse/85">{f.challenge}</p>
          <p className={`${caps} mt-6 text-oninverse/60`}>What we did</p>
          <p className="mt-2 text-body leading-relaxed text-oninverse/85">{f.did}</p>
          <p className={`${caps} mt-6 text-oninverse/60`}>Result</p>
          <dl className="mt-3 grid grid-cols-2 gap-6 sm:grid-cols-3">
            {f.stats.map((s) => (
              <div key={s.label} className="flex flex-col">
                <dt className="mt-2 text-body leading-snug text-oninverse/75">{s.label}</dt>
                <dd className={`order-first ${stat} text-amber`}>{s.value}</dd>
              </div>
            ))}
          </dl>
          <p className={`mt-6 ${small} text-oninverse/60`}>{f.source}</p>
          <div className="mt-8">
            {/* ponytail: Link, not Button — Button drops /case-studies hrefs while CASE_STUDIES_LIVE is false. */}
            <Link href={`/case-studies/${f.slug}`} data-event="case_studies_featured_click" className="button-motion btn-primary">
              Read the case study
            </Link>
          </div>
        </div>

        <div className="flex flex-col gap-6 bg-oninverse/[0.04] p-[clamp(24px,3.5vw,48px)]">
          <Image
            src={`/images/case-studies/industry/${f.image}.webp`}
            alt={f.alt}
            width={1100}
            height={552}
            sizes="(max-width: 1024px) 100vw, 640px"
            className={`h-auto w-full rounded-[12px] ${raised}`}
          />
          <div className="rounded-[12px] border border-oninverse/12 p-6">
            <div className="flex items-baseline justify-between gap-4">
              <p className="text-body font-semibold">Six months compared</p>
              <p className={`${small} text-oninverse/60`}>Semrush</p>
            </div>
            <dl className="mt-2 grid gap-5">
              {f.compared.map((row) => (
                <div key={row.label}>
                  <dt className="flex justify-between gap-4 text-body font-semibold">
                    {row.label} <span>{row.change}</span>
                  </dt>
                  {[
                    ["Dec 25 to May 26", row.before, row.share, "bg-oninverse/25"],
                    ["Jun to Nov 26", row.after, 1, "bg-amber"],
                  ].map(([period, value, share, fill]) => (
                    <dd key={period as string} className={`mt-1.5 grid grid-cols-[minmax(0,1fr)_3rem] items-center gap-x-3 gap-y-1 sm:grid-cols-[8rem_minmax(0,1fr)_3rem] ${small}`}>
                      <span className="text-oninverse/60 max-sm:col-span-2">{period}</span>
                      <span className="h-3 rounded-full bg-oninverse/8">
                        <span className={`block h-full rounded-full ${fill}`} style={{ width: `${(share as number) * 100}%` }} />
                      </span>
                      <span className="text-right font-semibold">{value}</span>
                    </dd>
                  ))}
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}

export function StudyCard({ study }: { study: HubStudy }) {
  return (
    <article className="relative flex flex-col overflow-hidden rounded-card border border-line bg-surface transition-colors hover:border-ink/40">
      <div className="relative aspect-[2/1] bg-warm">
        <Image
          src={`/images/case-studies/industry/${study.image}.webp`}
          alt={study.alt}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 460px"
          className="object-cover"
        />
      </div>
      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-center justify-between gap-3">
          <span className={lightPill}>{study.tag}</span>
          <span className={`${small} text-muted`}>{study.area}</span>
        </div>
        <h3 className="mt-4 font-sans text-h4 font-semibold">{study.industry}</h3>
        <p className={`${caps} mt-4 text-muted`}>Challenge</p>
        <p className="mt-1.5 text-body leading-snug text-ink/80">{study.challenge}</p>
        <p className={`${caps} mt-4 text-muted`}>What we did</p>
        <ul className="mt-2 grid gap-2">
          {study.did.map((item) => (
            <li key={item} className="flex gap-2.5 text-body leading-snug text-ink/85">
              <Check className="mt-1 size-4 shrink-0 text-amber-deep" aria-hidden />
              {item}
            </li>
          ))}
        </ul>
        <div className="mt-auto pt-6">
          <div className="border-t border-line pt-5">
            <p className={`${caps} text-muted`}>Result</p>
            {study.stats ? (
              <dl className="mt-2 grid grid-cols-2 gap-4">
                {study.stats.map((s) => (
                  <div key={s.label} className="flex flex-col">
                    <dt className="mt-1.5 text-body leading-snug text-ink/70">{s.label}</dt>
                    <dd className="order-first font-sans text-h3 font-semibold leading-none">{s.value}</dd>
                  </div>
                ))}
              </dl>
            ) : (
              <p className="mt-2 text-body leading-snug text-ink">{study.result}</p>
            )}
            <p className={`mt-3 ${small} text-muted`}>{study.note}</p>
          </div>
          {/* The ::after stretches the link over the whole card. */}
          <Link
            href={`/case-studies/${study.slug}`}
            data-event="case_studies_card_click"
            aria-label={`Read the ${study.industry} case study`}
            className={`mt-5 flex min-h-11 items-center justify-between font-semibold after:absolute after:inset-0 hover:text-amber-deep ${ring}`}
          >
            Read the case study <ArrowRight className="size-4" />
          </Link>
        </div>
      </div>
    </article>
  );
}

// Fills whatever is left of the last row: 2 columns from md, 3 from lg.
const mdSpan = ["md:col-span-2", "md:col-span-1"];
const lgSpan = ["lg:col-span-3", "lg:col-span-2", "lg:col-span-1"];

function ClosingCard({ after }: { after: number }) {
  return (
    <div className={`flex flex-col justify-end rounded-card bg-inverse p-[clamp(28px,4vw,56px)] text-oninverse ${mdSpan[after % 2]} ${lgSpan[after % 3]}`}>
      <span className={`${darkPill} self-start`}>Your business next?</span>
      <h3 className="mt-5 font-sans text-h3 font-semibold">Want results like these for your business?</h3>
      <p className="mt-4 text-body leading-relaxed text-oninverse/75">
        We&apos;ll review your website, SEO or Google Ads and show you the quickest wins.
      </p>
      <div className="mt-7">
        <Button href="/book-a-consultation" data-event="case_studies_card_cta_click">
          Get a free review
        </Button>
      </div>
    </div>
  );
}

function Browse() {
  const [service, setService] = useState<HubService | "All">("All");
  const matches = (services: HubService[]) => service === "All" || services.includes(service);
  const studies = hubStudies.filter((s) => matches(s.services));
  const count = studies.length + (matches(hubFeatured.services) ? 1 : 0);

  return (
    <section id="projects" aria-labelledby="project-heading" className="container-omh section-md scroll-mt-24">
      <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-4">
        <div>
          <h2 id="project-heading" className="font-sans text-h2 font-semibold">
            Browse by industry
          </h2>
          <p className="mt-3 text-body text-ink/70">Find projects from businesses like yours.</p>
        </div>
        <p role="status" className="text-body font-semibold text-ink/80">
          {count} client {count === 1 ? "project" : "projects"}
        </p>
      </div>

      <div role="group" aria-label="Filter by service" className="mt-9 flex flex-wrap gap-2.5">
        {(["All", ...hubServices] as const).map((option) => (
          <button
            key={option}
            type="button"
            aria-pressed={service === option}
            onClick={() => setService(option)}
            className={`min-h-11 cursor-pointer rounded-full border px-5 text-body font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber ${
              service === option
                ? "border-inverse bg-inverse text-oninverse"
                : "border-line bg-surface text-ink/75 hover:border-ink/40 hover:text-ink"
            }`}
          >
            {option}
          </button>
        ))}
      </div>

      <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {studies.map((study) => (
          <StudyCard key={study.slug} study={study} />
        ))}
        <ClosingCard after={studies.length} />
      </div>
    </section>
  );
}

function Testimonial() {
  return (
    <section aria-label="Client reviews" className="container-omh section-md">
      <div className="grid gap-10 rounded-card border border-line bg-surface p-[clamp(28px,4vw,56px)] lg:grid-cols-[minmax(0,0.7fr)_minmax(0,1.5fr)] lg:gap-0">
        <div className="lg:border-r lg:border-line lg:pr-12">
          <span className={lightPill}>In our clients&apos; words</span>
          <p className="mt-5 flex flex-wrap items-end gap-x-4 gap-y-1">
            <span className="font-sans text-h1 font-semibold leading-none">96%</span>
            <span className="pb-1 text-body leading-snug text-ink/70">of our 49 reviews are five stars</span>
          </p>
          <ul className="mt-6 grid gap-3 border-t border-line pt-5 text-body">
            {[
              ["Trustpilot", "4.9", 37],
              ["Google", "4.7", 12],
            ].map(([name, score, count]) => (
              <li key={name} className="flex justify-between gap-3">
                <span className="font-semibold">{name}</span>
                <span className="text-ink/70">
                  <span className="font-semibold text-ink">{score}</span> · {count} reviews
                </span>
              </li>
            ))}
          </ul>
          <p className={`mt-5 ${small} text-muted`}>Reviews collected since March 2020</p>
        </div>

        <figure className="lg:pl-12">
          <div className="flex items-center gap-3">
            <span className="flex gap-0.5" role="img" aria-label="Five stars">
              {[0, 1, 2, 3, 4].map((i) => (
                <Star key={i} className="size-5 fill-amber text-amber" aria-hidden />
              ))}
            </span>
            <span className={`${small} text-muted`}>Google review</span>
          </div>
          <blockquote className="mt-6">
            <p className="font-sans text-h3 font-medium leading-snug text-ink">
              &ldquo;Since using their SEO services, our website rankings have improved significantly, resulting in much
              greater online visibility and a substantial increase in enquiries and new business leads.&rdquo;
            </p>
            <p className="mt-5 text-body leading-relaxed text-ink/70">
              &ldquo;We have been working with Online Marketing Help for nearly two years, and we couldn&apos;t be happier
              with the results. The team are professional, knowledgeable, approachable and genuinely committed to
              helping our business succeed.&rdquo;
            </p>
          </blockquote>
          <figcaption className="mt-7 leading-snug">
            <span className="block font-semibold">Director</span>
            <span className="block text-ink/70">Professional Services client</span>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}

export function CaseStudyArchive() {
  return (
    <div data-case-archive>
      <Hero />
      <Featured />
      <Browse />

      <section aria-labelledby="goal-heading" className="bg-surface">
        <div className="container-omh section-md">
          <h2 id="goal-heading" className="font-sans text-h2 font-semibold">
            Explore results by <span className="text-amber-deep">business goal</span>
          </h2>
          <ol className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {hubGoals.map((goal, index) => (
              <li key={goal.title} className="flex flex-col rounded-card border border-line bg-surface p-7">
                <span className="font-sans text-h3 font-semibold leading-none text-amber-deep">0{index + 1}</span>
                <h3 className="mt-5 font-sans text-h4 font-semibold">{goal.title}</h3>
                <p className={`${caps} mt-5 text-muted`}>Industries</p>
                <ul className="mt-3 grid gap-1.5 text-body text-ink/85">
                  {goal.industries.map((name) => (
                    <li key={name}>{name}</li>
                  ))}
                </ul>
                <Link
                  href={goal.href}
                  data-event="case_studies_goal_click"
                  className={`group mt-auto inline-flex min-h-11 items-center gap-2 pt-6 font-semibold text-amber-deep ${ring}`}
                >
                  {goal.link}
                  <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
                </Link>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <Testimonial />

      <section aria-labelledby="reporting-heading" className="bg-surface">
        <div className="container-omh section-md grid items-start gap-x-16 gap-y-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)]">
          <div>
            <Eyebrow>Our reporting promise</Eyebrow>
            <h2 id="reporting-heading" className="mt-6 font-sans text-h2 font-semibold">
              Every number comes with <span className="text-amber-deep">its context</span>
            </h2>
            <p className="mt-6 text-body leading-relaxed text-ink/75">
              Where we share a figure, we show the timeframe and where the data came from, so you can judge it for
              yourself.
            </p>
            <p className={`mt-6 ${small} text-muted`}>
              Results from one project show past work. They are not a forecast or guarantee for another business.
            </p>
          </div>
          <ol className="grid gap-5 sm:grid-cols-2">
            {hubPromise.map(([title, body], index) => (
              <li key={title} className="rounded-card border border-line bg-surface p-7">
                <span className="font-sans text-body font-semibold text-amber-deep">0{index + 1}</span>
                <h3 className="mt-3 font-sans text-h4 font-semibold">{title}</h3>
                <p className="mt-2 text-body leading-relaxed text-ink/70">{body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <FinalCta title="Have a similar growth challenge?" titleAccent="growth challenge?" />
    </div>
  );
}

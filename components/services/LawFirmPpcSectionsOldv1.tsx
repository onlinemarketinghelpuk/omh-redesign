/* oldv1 copy for /law-firm-ppc-oldv1 (10 Dec 2026). Frozen: do not edit. */
import Link from "next/link";
import { Reveal } from "@/components/Reveal";
import Image from "@/components/ui/SiteImage";
import { ServiceBand as Band } from "@/components/services/ServiceBand";
import { CheckIcon as Check, ServiceSectionIntro as Intro } from "@/components/services/ServicePrimitives";
import { Split } from "@/components/ui/Split";
import { ShowMore } from "@/components/ui/ShowMore";
import { PageHero } from "@/components/ui/PageHero";
import { Star } from "lucide-react";
import { REVIEW_PROOF } from "@/components/ui/Proof";
import { siteTestimonials } from "@/lib/content/testimonials";
import { Button } from "@/components/ui/Button";
import { company } from "@/lib/content/nav";
import { about } from "@/lib/content/about";
import { lawFirmPpc as c } from "@/lib/content/law-firm-ppc-oldv1";
import {
  LawPpcAuditForecast,
  LawPpcEnquiryForm,
  LawPpcJourneyRing,
  LawPpcPracticeExplorer,
  LawPpcServiceTabs,
} from "@/components/services/LawFirmPpcInteractiveOldv1";

/* Sections of /law-firm-ppc in the brief's order (PDF page 1). One label style on the page: "dot". */
const L = "dot" as const;

export function LawPpcHero() {
  return (
    <PageHero
      eyebrow={c.hero.eyebrow}
      title={c.hero.title}
      titleSize="h1"
      body={
        <>
          <p>{c.hero.body}</p>
          <ul className="mt-6 grid gap-2.5">
            {c.hero.points.map((p) => (
              <li key={p} className="flex gap-3 text-body font-semibold text-ink">
                <Check className="mt-1 size-4 shrink-0 text-amber-deep" />
                {p}
              </li>
            ))}
          </ul>
        </>
      }
      actions={
        <>
          <Button href="/book-a-consultation" data-event="law_ppc_hero_book">Book a strategy call</Button>
          <Button href={company.phoneHref} variant="secondary" data-event="law_ppc_hero_call">Call {company.phoneDisplay}</Button>
          {/* basis-full puts the strip on its own row under the buttons, inside the hero's left column. */}
          <LawPpcTrustStrip />
        </>
      }
      media={<LawPpcEnquiryForm />}
    />
  );
}

/* The hero's trust strip: two company facts, then reviewer initials, stars and the company-level review count.
   Initials come from the published reviews, and the count is REVIEW_PROOF, never a per-service rating. */
function LawPpcTrustStrip() {
  const initials = siteTestimonials.slice(0, 3).map((t) => t.name.split(/[\s-]+/).map((w) => w[0]).slice(0, 2).join(""));
  return (
    <div className="basis-full rounded-card border border-line bg-surface px-6 py-5 max-sm:px-5">
      <ul className="flex flex-wrap items-center gap-x-6 gap-y-3">
        {c.trust.facts.map(([v, l], i) => (
          <li key={v} className={`flex items-baseline gap-2 ${i > 0 ? "sm:border-l sm:border-line sm:pl-6" : ""}`}>
            <strong className="font-sans text-base font-semibold">{v}</strong>
            <span className="text-bsm text-muted">{l}</span>
          </li>
        ))}
      </ul>
      <div className="mt-4 flex items-center gap-3.5">
        <span className="flex shrink-0 -space-x-2.5" aria-hidden="true">
          {initials.map((x, i) => (
            <span key={x} className={`flex size-9 items-center justify-center rounded-full border-2 border-surface font-sans text-sm font-semibold ${["bg-inverse text-oninverse", "bg-amber text-white", "bg-soft text-amber-deep"][i]}`}>{x}</span>
          ))}
        </span>
        <span>
          <span className="flex gap-0.5 text-amber" aria-hidden="true">
            {Array.from({ length: 5 }, (_, i) => (
              <Star key={i} className="size-3.5 fill-current" />
            ))}
          </span>
          <span className="mt-0.5 block text-bsm text-ink/75">{REVIEW_PROOF}</span>
        </span>
      </div>
    </div>
  );
}

export function LawPpcProblem() {
  const s = c.problem.split;
  const bars = [
    { ...s.wasted, fill: "w-[40%] bg-oninverse/45", tone: "text-oninverse" },
    { ...s.qualified, note: undefined, fill: "w-[60%] bg-amber", tone: "text-[var(--accent-light)]" },
  ];
  return (
    <Band label={c.problem.label} labelStyle={L}>
      <Reveal>
        <Split ratio="5/7" align="center" gap={10}>
          <Intro title={c.problem.title} accent={c.problem.accent} body={c.problem.body} />
          <figure className="rounded-card bg-inverse p-9 text-oninverse max-sm:p-5">
            <figcaption className="eyebrow text-oninverse/55">{s.title}</figcaption>
            <p className="mt-3 font-sans text-h4 font-semibold">Monthly ad spend</p>
            <dl className="mt-7 grid gap-8">
              {bars.map((bar) => (
                <div key={bar.label}>
                  <div className="flex flex-wrap items-baseline justify-between gap-x-4">
                    <dt className="text-body text-oninverse/80">{bar.label}</dt>
                    <dd className={`font-sans text-h3 font-semibold tabular-nums ${bar.tone}`}>{bar.value}</dd>
                  </div>
                  <div className="mt-3 h-4 overflow-hidden rounded-full bg-oninverse/10" aria-hidden="true">
                    <span className={`block h-full rounded-full ${bar.fill}`} />
                  </div>
                  {bar.note && <p className="mt-2.5 text-bsm text-oninverse/55">{bar.note}</p>}
                </div>
              ))}
            </dl>
            <p className="mt-8 text-body text-oninverse/70">{s.goal}</p>
          </figure>
        </Split>
      </Reveal>
    </Band>
  );
}

export function LawPpcServices() {
  return (
    <Band label={c.services.label} tone="dark" labelStyle={L}>
      <Reveal>
        <Intro title={c.services.title} accent={c.services.accent} body={c.services.body} inverse accentClassName="text-amber" />
        <LawPpcServiceTabs />
      </Reveal>
    </Band>
  );
}

export function LawPpcPractice() {
  return (
    <Band label={c.practice.label} tone="white" labelStyle={L}>
      <Reveal>
        <Intro title={c.practice.title} accent={c.practice.accent} body={c.practice.body} />
        <LawPpcPracticeExplorer />
      </Reveal>
    </Band>
  );
}

export function LawPpcOffer() {
  return (
    <Band label={c.offer.label} labelStyle={L}>
      <Reveal>
        <Intro title={c.offer.title} accent={c.offer.accent} body={c.offer.body} />
        <LawPpcAuditForecast />
      </Reveal>
    </Band>
  );
}

/* "How it works" with the PDF page-4 effect: steps on a ring around a faded photo, auto-rotating (LawPpcJourneyRing).
   From 1024px only; phones and tablets get the same steps as a numbered list. The band label is centred to sit over the
   centred title, so the band draws its own label. */
export function LawPpcJourney() {
  const steps = c.journey.steps;
  return (
    <Band label={c.journey.label} tone="white" labelStyle="none">
      <Reveal>
        <p className="eyebrow mb-label flex items-center justify-center gap-3 text-muted">
          <span aria-hidden className="size-2 shrink-0 rounded-full bg-amber" />
          {c.journey.label}
        </p>
        <Intro title={c.journey.title} accent={c.journey.accent} body={c.journey.body} align="center" className="mx-auto" />
        <LawPpcJourneyRing />
        <ol className="mt-10 grid gap-3 sm:grid-cols-2 lg:hidden">
          {steps.map(([t, body], i) => (
            <li key={t} className="flex gap-4 rounded-card border border-line bg-surface p-5">
              <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-inverse font-sans text-base font-semibold text-oninverse">{i + 1}</span>
              <span>
                <span className="block font-sans text-h4 font-semibold">{t}</span>
                <span className="mt-1 block text-body text-ink/70">{body}</span>
              </span>
            </li>
          ))}
        </ol>
      </Reveal>
    </Band>
  );
}

export function LawPpcPricing() {
  const p = c.pricing;
  return (
    <Band label={p.label} tone="dark" labelStyle={L}>
      <Reveal>
        <Split ratio="7/5">
          <div>
            <Intro title={p.title} accent={p.accent} body={p.body} inverse accentClassName="text-amber" />
            <p className="eyebrow mt-10 text-oninverse/55">Starts from</p>
            <p className="mt-2 flex items-baseline gap-3">
              <span className="font-sans text-display font-semibold leading-none text-amber">{p.from}</span>
              <span className="text-body text-oninverse/75">{p.per}</span>
            </p>
            <p className="mt-4 text-bsm leading-relaxed text-oninverse/60">{p.note}</p>
            <div className="mt-8 flex flex-wrap gap-3 text-oninverse max-sm:flex-col">
              <Button href="/book-a-consultation" data-event="law_ppc_pricing_book">Book a strategy call</Button>
              <Button href="/contact-us" variant="secondary" data-event="law_ppc_pricing_quote">Request a written quote</Button>
            </div>
          </div>
          <div className="rounded-card border border-oninverse/15 bg-oninverse/[0.05] p-8 max-sm:p-5">
            <h3 className="font-sans text-h4 font-semibold">Included as standard</h3>
            <ul className="mt-5 grid gap-3.5">
              {p.included.map((item) => (
                <li key={item} className="flex gap-3 text-body leading-snug text-oninverse/85">
                  <Check className="mt-0.5 size-4 shrink-0 text-[var(--accent-light)]" />
                  {item}
                </li>
              ))}
            </ul>
            <div className="mt-7 flex items-center gap-4 rounded-[10px] bg-oninverse/[0.07] p-4 max-sm:flex-col max-sm:items-start">
              <Image src="/images/about/Melissa.webp" alt="Melissa, CEO at OMH" width={48} height={48} className="size-12 shrink-0 rounded-full object-cover" />
              <p className="text-bsm leading-snug text-oninverse/75">
                <strong className="block text-base text-oninverse">{p.access[0]}</strong>
                {p.access[1]}
              </p>
            </div>
          </div>
        </Split>
      </Reveal>
    </Band>
  );
}

/* "Everything we do for law firm brands" (PDF page 3): image cards in a native scroll-snap row. */
export function LawPpcOtherServices() {
  const o = c.otherServices;
  return (
    <Band label={o.label} tone="white" labelStyle={L}>
      <Reveal>
        <Intro title={o.title} accent={o.accent} body={o.body} />
        <ul className="-mx-1 mt-10 flex snap-x snap-mandatory gap-5 overflow-x-auto px-1 pb-2">
          {o.items.map((s) => (
            <li key={s.href} className="w-[290px] shrink-0 snap-start max-sm:w-[78%]">
              <Link href={s.href} data-event="law_ppc_other_service" className="group relative block aspect-[4/5] overflow-hidden rounded-media bg-inverse">
                <Image src={s.image} alt="" fill sizes="290px" className="object-cover transition-transform duration-700 group-hover:scale-[1.04]" />
                <span className="absolute inset-0 bg-[linear-gradient(180deg,rgb(0_0_0/0.55),transparent_35%,transparent_55%,rgb(0_0_0/0.9))]" />
                <span className="absolute left-5 right-5 top-5 font-sans text-h4 font-semibold text-white">{s.title}</span>
                <span className="absolute inset-x-5 bottom-5 flex flex-wrap gap-1.5">
                  {s.tags.map((t) => (
                    <span key={t} className="rounded-full bg-white/15 px-2.5 py-1 text-sm font-semibold text-white backdrop-blur-sm">{t}</span>
                  ))}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </Reveal>
    </Band>
  );
}

/* Team row (PDF page 3): round portraits from the About page roster. */
export function LawPpcTeam() {
  const t = c.team;
  const people = t.names.map((n) => about.team.members.find((m) => m.name === n)).filter((m) => m !== undefined);
  return (
    <Band label={t.label} labelStyle={L}>
      <Reveal>
        <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-6">
          <Intro title={t.title} accent={t.accent} body={t.body} className="min-w-0 flex-1 basis-[36rem]" />
          <div>
            <Button href="/about-us" variant="secondary" data-event="law_ppc_team">Meet the whole team</Button>
          </div>
        </div>
        <ShowMore as="ul" limit={4} noun="team members" className="mt-12 grid grid-cols-5 gap-x-5 gap-y-8 max-lg:grid-cols-4 max-sm:grid-cols-2">
          {people.map((m) => (
            <li key={m.name} className="text-center">
              <span className="relative mx-auto block aspect-square w-full max-w-[150px] overflow-hidden rounded-full border border-line bg-soft">
                <Image src={m.photo} alt={`${m.name}, ${m.role} at Online Marketing Help`} fill sizes="150px" className="object-cover" />
              </span>
              <p className="mt-3 font-sans text-base font-semibold">{m.name}</p>
              <p className="text-bsm text-muted">{m.role}</p>
            </li>
          ))}
        </ShowMore>
      </Reveal>
    </Band>
  );
}

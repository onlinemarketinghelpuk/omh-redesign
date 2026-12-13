import { Reveal } from "@/components/Reveal";
import Image from "@/components/ui/SiteImage";
import { ServiceBand as Band } from "@/components/services/ServiceBand";
import { CheckIcon as Check, ServiceSectionIntro as Intro } from "@/components/services/ServicePrimitives";
import { Split } from "@/components/ui/Split";
import { ShowMore } from "@/components/ui/ShowMore";
import { PageHero } from "@/components/ui/PageHero";
import { HighlightedText } from "@/components/ui/SectionHeader";
import { Star } from "lucide-react";
import { REVIEW_PROOF } from "@/components/ui/Proof";
import { Button, TextLink } from "@/components/ui/Button";
import { about } from "@/lib/content/about";
import { lawFirmPpc as c } from "@/lib/content/law-firm-ppc";
import {
  LawPpcEnquiryForm,
  LawPpcForecast,
  LawPpcJourneyRing,
  LawPpcPracticeExplorer,
  LawPpcServiceTabs,
} from "@/components/services/LawFirmPpcInteractive";

/* Sections of /law-firm-ppc v2 in the order of the client's second draft. One label style on the page: "dot".
   The page as it was is at /law-firm-ppc-oldv1 (LawFirmPpcSectionsOldv1.tsx). */
const L = "dot" as const;

/* Hero: no buttons in the left column (the form is the action), so the partner badges and the trust strip take
   the actions slot. */
export function LawPpcHero() {
  return (
    <PageHero
      eyebrow={c.hero.eyebrow}
      title={<HighlightedText text={c.hero.title} highlight={c.hero.accent} />}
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
          <ul className="flex flex-wrap items-center gap-4" aria-label="Partner status">
            {c.hero.badges.map((b, i) => (
              <li key={b.src} className={`rounded-card border border-line bg-surface px-5 py-3.5 ${i ? "rotate-[1.5deg]" : "-rotate-[1.5deg]"}`}>
                <Image src={b.src} alt={b.alt} width={b.width} height={b.height} className="h-11 w-auto" />
              </li>
            ))}
          </ul>
          <LawPpcTrustStrip />
        </>
      }
      media={<LawPpcEnquiryForm />}
    />
  );
}

/* Hero trust strip: two company facts, then stars and the company-level review count (never a per-service rating). */
function LawPpcTrustStrip() {
  return (
    <div className="basis-full rounded-card border border-line bg-surface px-6 py-4 max-sm:px-5">
      <ul className="flex flex-wrap items-center gap-x-6 gap-y-3">
        {c.trust.facts.map(([v, l], i) => (
          <li key={v} className={`flex items-baseline gap-2 ${i > 0 ? "sm:border-l sm:border-line sm:pl-6" : ""}`}>
            <strong className="font-sans text-base font-semibold">{v}</strong>
            <span className="text-bsm text-muted">· {l}</span>
          </li>
        ))}
        <li className="flex items-center gap-2 sm:border-l sm:border-line sm:pl-6">
          <span className="flex gap-0.5 text-amber" aria-hidden="true">
            {Array.from({ length: 5 }, (_, i) => (
              <Star key={i} className="size-3.5 fill-current" />
            ))}
          </span>
          <span className="text-bsm text-ink/75">{REVIEW_PROOF}</span>
        </li>
      </ul>
    </div>
  );
}

/* Stats and trust tags (draft section 2). */
export function LawPpcCredentials() {
  const k = c.credentials;
  return (
    <section className="bg-surface section-md">
      <div className="container-omh">
        <Reveal>
          <dl className="grid gap-8 md:grid-cols-3">
            {k.stats.map(([v, l]) => (
              <div key={l} className="flex flex-col-reverse">
                <dt className="mt-2 text-body font-semibold text-ink">{l}</dt>
                <dd className="font-sans text-h2 font-semibold leading-none text-amber-deep">{v}</dd>
              </div>
            ))}
          </dl>
          <ul className="mt-10 flex flex-wrap gap-3">
            {k.tags.map((t) => (
              <li key={t} className="flex items-center gap-2.5 rounded-full border border-line bg-warm px-4 py-2 text-bsm font-semibold">
                <span aria-hidden className="size-2 shrink-0 rounded-full bg-amber" />
                {t}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}

/* Problem: copy beside the client's statement graphic (not cropped: it has lettering), then four numbered cards. */
export function LawPpcProblem() {
  const p = c.problem;
  return (
    <Band label={p.label} labelStyle={L}>
      <Reveal>
        <Split ratio="6/6" align="center" gap={10}>
          <div>
            <Intro title={p.title} accent={p.accent} />
            {p.body.map((t) => (
              <p key={t} className="mt-5 text-body leading-relaxed text-ink/75">{t}</p>
            ))}
            <div className="mt-6">
              <TextLink href="#enquire" data-event="law_ppc_waste_audit">{p.cta}</TextLink>
            </div>
          </div>
          <div className="mx-auto w-full max-w-[600px] -rotate-2 overflow-hidden rounded-[22px] transition-transform duration-300 hover:rotate-0 max-sm:rounded-[14px]">
            <Image src={p.statement.src} alt={p.statement.alt} width={p.statement.width} height={p.statement.height} sizes="(min-width: 1024px) 680px, 100vw" className="h-auto w-full" />
          </div>
        </Split>
        <ol className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {p.cards.map(([t, body], i) => (
            <li key={t} className="rounded-card border border-line bg-surface p-6">
              <span className="flex size-10 items-center justify-center rounded-[10px] bg-soft font-sans text-base font-semibold text-amber-deep">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="mt-5 font-sans text-h4 font-semibold">{t}</h3>
              <p className="mt-2 text-body leading-relaxed text-ink/75">{body}</p>
            </li>
          ))}
        </ol>
      </Reveal>
    </Band>
  );
}

/* "How it works": steps on a ring around a faded photo from 1024px; a numbered list below that. The band label is
   centred over the centred title, so the band draws its own label. */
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
    <Band label={c.practice.label} labelStyle={L}>
      <Reveal>
        <Intro title={c.practice.title} accent={c.practice.accent} body={c.practice.body} />
        <LawPpcPracticeExplorer />
      </Reveal>
    </Band>
  );
}

/* "What you get": the audit deliverables beside a mock of the audit pack, then the lead forecast. */
export function LawPpcOffer() {
  const o = c.offer;
  const k = o.pack;
  return (
    <Band label={o.label} tone="white" labelStyle={L}>
      <Reveal>
        <Split ratio="6/6" align="center" gap={10}>
          <div>
            <Intro title={o.title} accent={o.accent} body={o.body} />
            <ul className="mt-6 grid gap-3">
              {o.receive.map((r) => (
                <li key={r} className="flex gap-3 text-body font-semibold leading-snug">
                  <Check className="mt-0.5 size-4 shrink-0 text-amber-deep" />
                  {r}
                </li>
              ))}
            </ul>
            <div className="mt-8">
              <Button href="#enquire" data-event="law_ppc_audit_click">{o.cta}</Button>
            </div>
          </div>

          <div data-mock className="rounded-card border border-line bg-warm p-6 max-sm:p-4" aria-hidden="true">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="font-sans text-h4 font-semibold">{k.title}</p>
                <p className="text-bsm text-muted">{k.sub}</p>
              </div>
              <span className="shrink-0 rounded-full border border-line bg-surface px-3 py-1 text-sm font-semibold text-amber-deep">{k.files}</span>
            </div>
            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              <div className="flex flex-col justify-between rounded-[10px] border border-line bg-surface p-4">
                <div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="rounded bg-soft px-2 py-0.5 font-semibold uppercase tracking-[0.08em] text-amber-deep">{k.pdf.tag}</span>
                    <span className="text-muted">{k.pdf.pages}</span>
                  </div>
                  <p className="mt-3 font-sans text-h3 font-semibold leading-none">{k.pdf.stat}</p>
                  <p className="mt-1 text-sm text-muted">{k.pdf.statLabel}</p>
                  <div className="mt-3 flex h-12 items-end gap-1.5">
                    {["h-4 bg-soft", "h-6 bg-amber/40", "h-9 bg-amber/70", "h-12 bg-amber"].map((x) => (
                      <span key={x} className={`flex-1 rounded-t ${x}`} />
                    ))}
                  </div>
                </div>
                <div className="mt-3 border-t border-line pt-2.5 text-sm">
                  <p className="font-semibold">{k.pdf.name}</p>
                  <p className="text-muted">{k.pdf.note}</p>
                </div>
              </div>
              <div className="flex flex-col justify-between rounded-[10px] bg-inverse p-4 text-oninverse">
                <div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="rounded bg-oninverse/10 px-2 py-0.5 font-semibold uppercase tracking-[0.08em]">{k.video.tag}</span>
                    <span className="font-mono text-oninverse/70">{k.video.time}</span>
                  </div>
                  <div className="relative mt-3 rounded-[8px] bg-oninverse/[0.08] p-3 pr-12">
                    <p className="font-sans text-h4 font-semibold leading-none">{k.video.stat}</p>
                    <p className="mt-1 text-sm text-oninverse/70">{k.video.statLabel}</p>
                    <span className="absolute bottom-2.5 right-2.5 flex size-8 items-center justify-center rounded-full bg-amber text-white">
                      <svg className="ml-0.5 size-3.5" fill="currentColor" viewBox="0 0 20 20"><path d="M6.3 2.841A1.5 1.5 0 004 4.11V15.89a1.5 1.5 0 002.3 1.269l9.344-5.89a1.5 1.5 0 000-2.538L6.3 2.84z" /></svg>
                    </span>
                  </div>
                  <div className="mt-3 h-1 overflow-hidden rounded-full bg-oninverse/15">
                    <span className="block h-full w-2/5 bg-amber" />
                  </div>
                </div>
                <div className="mt-3 border-t border-oninverse/15 pt-2.5 text-sm">
                  <p className="font-semibold">{k.video.name}</p>
                  <p className="text-oninverse/65">{k.video.note}</p>
                </div>
              </div>
            </div>
            <p className="mt-4 rounded-[8px] border border-line bg-surface px-4 py-2.5 text-center text-sm font-semibold text-muted">{k.footer}</p>
          </div>
        </Split>
        <LawPpcForecast />
      </Reveal>
    </Band>
  );
}

/* Pricing: one card, fee and ownership note on the left, what's included on the right. */
export function LawPpcPricing() {
  const p = c.pricing;
  return (
    <Band label={p.label} labelStyle={L}>
      <Reveal>
        <div className="rounded-card border border-line bg-surface p-10 max-sm:p-5">
          <Split ratio="5/7" gap={10}>
            <div>
              <p className="flex flex-wrap items-baseline gap-2">
                <span className="font-sans text-display font-semibold leading-none">{p.from}</span>
                <span className="text-body text-muted">{p.per}</span>
              </p>
              <p className="mt-5 text-body leading-relaxed text-ink/75">{p.body}</p>
              <p className="mt-6 rounded-[10px] border border-line bg-warm p-4 text-body font-semibold leading-relaxed">{p.ownership}</p>
            </div>
            <div className="lg:border-l lg:border-line lg:pl-10">
              <h2 className="font-sans text-h3 font-semibold">{p.includedTitle}</h2>
              <ul className="mt-6 grid gap-3.5 sm:grid-cols-2">
                {p.included.map((item) => (
                  <li key={item} className="flex gap-3 text-body leading-snug">
                    <Check className="mt-0.5 size-4 shrink-0 text-amber-deep" />
                    {item}
                  </li>
                ))}
              </ul>
              <div className="mt-8">
                <Button href="#enquire" data-event="law_ppc_pricing_quote">{p.cta}</Button>
              </div>
            </div>
          </Split>
        </div>
      </Reveal>
    </Band>
  );
}

/* Team: the draft's heading and copy over the real team (round portraits from the About page roster). */
export function LawPpcTeam() {
  const t = c.team;
  const people = t.names.map((n) => about.team.members.find((m) => m.name === n)).filter((m) => m !== undefined);
  return (
    <Band label={t.label} tone="white" labelStyle={L}>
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
        <p className="mt-10 flex flex-wrap gap-x-3 gap-y-1 rounded-card border border-line bg-warm px-5 py-3 text-body text-muted">
          <strong className="text-ink">Also available in-house:</strong>
          {t.also.map((x, i) => (
            <span key={x}>{i > 0 && <span aria-hidden className="mr-3">·</span>}{x}</span>
          ))}
        </p>
      </Reveal>
    </Band>
  );
}

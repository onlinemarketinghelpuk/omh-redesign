import { Fragment, type CSSProperties } from "react";
import { Reveal } from "@/components/Reveal";
import Image from "@/components/ui/SiteImage";
import { ServiceBand as Band } from "@/components/services/ServiceBand";
import { CheckIcon as Check, ServiceSectionIntro as Intro } from "@/components/services/ServicePrimitives";
import { Split } from "@/components/ui/Split";
import { PageHero } from "@/components/ui/PageHero";
import { CalendarCheck, LayoutGrid, UserRound, UsersRound } from "lucide-react";
import { REVIEW_PROOF } from "@/components/ui/Proof";
import { Button, TextLink } from "@/components/ui/Button";
import { lawFirmPpc as c } from "@/lib/content/law-firm-ppc-oldv2";
import {
  LawPpcEnquiryForm,
  LawPpcForecast,
  LawPpcJourneyRing,
  LawPpcPracticeExplorer,
  LawPpcServiceTabs,
  LawPpcStatement,
} from "@/components/services/LawFirmPpcInteractiveOldv2";

/* Sections of /law-firm-ppc v2 in the order of the client's second draft. One label style on the page: "dot".
   The page as it was is at /law-firm-ppc-oldv1 (LawFirmPpcSectionsOldv1.tsx). */
const L = "dot" as const;

/* Hero: no buttons in the left column (the form is the action), so the partner badges and the trust strip take
   the actions slot. */
export function LawPpcHero() {
  return (
    <PageHero
      className="law-hero"
      /* The client's photo behind the whole hero, under a dark scrim; the copy column turns light over it (.law-hero
         in globals.css) and the form card stays as it is (client, 14 Dec 2026). Decorative, so alt is empty. */
      backdrop={
        <>
          <Image
            src={c.hero.photo.src}
            alt=""
            fill
            sizes="100vw"
            loading="eager"
            fetchPriority="high"
            className="law-hero__photo object-cover"
            style={{ objectPosition: c.hero.photo.position }}
          />
          <div className="law-hero__scrim" />
          <div className="law-hero__glow" />
        </>
      }
      title={<LawHeroTitle text={c.hero.title} accent={c.hero.accent} />}
      titleSize="h1"
      body={
        <>
          <p className="law-up text-ink/90" style={rise(380)}>{c.hero.body}</p>
          <ul className="mt-5 grid gap-2.5">
            {c.hero.points.map((p, i) => (
              <li key={p} className="law-up flex items-start gap-3 text-body font-medium leading-snug text-ink/90" style={rise(480 + i * 70)}>
                {/* The tick in a small tinted ring, so the list reads as features rather than a block of text. */}
                <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-amber-deep/15 ring-1 ring-amber-deep/45">
                  <Check className="size-3 text-amber-deep" />
                </span>
                {p}
              </li>
            ))}
          </ul>
        </>
      }
      actions={
        <>
          <ul className="law-up flex flex-wrap items-center gap-5" style={rise(860)} aria-label="Partner status">
            {c.hero.badges.map((b) => (
              <LawPpcPartnerBadge key={b.name} {...b} />
            ))}
          </ul>
          <LawPpcTrustStrip />
        </>
      }
      media={<LawPpcEnquiryForm />}
    />
  );
}

/* Entrance delay for one hero element (.law-up in globals.css). */
const rise = (ms: number) => ({ "--d": `${ms}ms` }) as CSSProperties;

/* The hero headline, word by word: each word rises out of its own mask, one after another, as the AI pages' headings
   do (client, 14 Dec 2026). Server-rendered spans and a CSS animation, so the words are in the HTML from the first
   paint and nothing waits for hydration. The accent phrase stays on one line and carries a slow light sweep. */
function LawHeroTitle({ text, accent }: { text: string; accent: string }) {
  const at = text.indexOf(accent);
  if (at < 0) return <>{text}</>;
  const groups = [
    { words: text.slice(0, at).trim().split(/\s+/), accent: false },
    { words: accent.split(/\s+/), accent: true },
    { words: text.slice(at + accent.length).trim().split(/\s+/).filter(Boolean), accent: false },
  ];
  const starts = groups.map((_, g) => groups.slice(0, g).reduce((n, x) => n + x.words.length, 0));
  const word = (w: string, i: number, isAccent: boolean) => (
    <span className="law-w">
      <span className={isAccent ? "law-accent text-amber-deep" : undefined} style={{ "--i": i } as CSSProperties}>
        {w}
      </span>
    </span>
  );
  return (
    <>
      {groups.map((g, gi) =>
        g.words.length === 0 ? null : (
          <Fragment key={gi}>
            {gi > 0 && " "}
            <span className={g.accent ? "whitespace-nowrap" : undefined}>
              {g.words.map((w, k) => (
                <Fragment key={k}>
                  {k > 0 && " "}
                  {word(w, starts[gi] + k, g.accent)}
                </Fragment>
              ))}
            </span>
          </Fragment>
        ),
      )}
    </>
  );
}

/* Hero trust strip: three company facts, each with an icon, then reviewer avatars and the company-level review count
   (never a per-service rating). On a dark panel of its own so it stays readable over the bright desk in the photo; no
   divider lines (client, 14 Dec 2026). The avatars are placeholders until the client sends photos. */
const FACT_ICONS = [CalendarCheck, UsersRound, LayoutGrid];

function LawPpcTrustStrip() {
  return (
    <div className="law-up law-trust basis-full rounded-card px-4 py-3.5" style={rise(960)}>
      <ul className="grid grid-cols-3 gap-3 max-sm:grid-cols-1">
        {c.trust.facts.map(([v, l], i) => {
          const Icon = FACT_ICONS[i % FACT_ICONS.length];
          return (
            <li key={v} className="flex min-w-0 items-center gap-2.5">
              <span className="law-trust__icon flex size-9 shrink-0 items-center justify-center rounded-[10px]" aria-hidden>
                <Icon className="size-5" strokeWidth={1.75} />
              </span>
              <span className="min-w-0 leading-snug">
                <strong className="block whitespace-nowrap font-sans text-base font-semibold">{v}</strong>
                <span className="block text-base text-muted">{l}</span>
              </span>
            </li>
          );
        })}
      </ul>
      <p className="mt-3 flex items-center gap-3 border-t border-line pt-3">
        <span className="flex shrink-0 -space-x-2.5" aria-hidden="true">
          {["bg-inverse text-oninverse", "bg-amber text-white", "bg-soft text-amber-deep"].map((tone) => (
            <span key={tone} className={`law-trust__avatar flex size-8 items-center justify-center rounded-full border-2 ${tone}`}>
              <UserRound className="size-4" />
            </span>
          ))}
        </span>
        <span className="text-bsm font-medium text-ink/90">{REVIEW_PROOF}</span>
      </p>
    </div>
  );
}

/* Partner badge, ticket style as in the client's HTML (14 Dec 2026): the mark, a column of perforation dots in the
   brand colour, then the name. The notches top and bottom are real cut-outs (a CSS mask), so the hero photo shows
   through them. Tilted -1.5deg /
   +1.5deg, straightens and lifts on hover (.ticket-badge in globals.css). Text, not an image, so it stays sharp. */
function LawPpcPartnerBadge({ logo, name, label }: (typeof c.hero.badges)[number]) {
  return (
    <li className={`ticket-badge ticket-badge--${logo}`}>
      {logo === "google" ? (
        <svg className="size-9 shrink-0" viewBox="0 0 48 48" fill="none" aria-hidden>
          <path d="M18.6 9.5L5.8 31.8C3.9 35.1 5.1 39.3 8.4 41.2C11.7 43.1 15.9 41.9 17.8 38.6L30.6 16.3C32.5 13 31.3 8.8 28 6.9C24.7 5 20.5 6.2 18.6 9.5Z" fill="#FBBC04" />
          <path d="M42.2 31.8L29.4 9.5C27.5 6.2 23.3 5 20 6.9C16.7 8.8 15.5 13 17.4 16.3L30.2 38.6C32.1 41.9 36.3 43.1 39.6 41.2C42.9 39.3 44.1 35.1 42.2 31.8Z" fill="#4285F4" />
          <circle cx="11.8" cy="35.2" r="6.8" fill="#34A853" />
        </svg>
      ) : (
        <svg className="size-9 shrink-0" viewBox="0 0 48 48" fill="none" aria-hidden>
          <path d="M13.5 16C8.5 16 5 20.5 5 25.5C5 30.2 8.2 33 11.8 33C15.8 33 18.6 29.6 21.8 24.4L24 20.8C27.2 15.8 30.2 13 34.4 13C39.8 13 43 17.5 43 22.8C43 28.4 39.4 33 34.2 33C30.3 33 27.5 30.1 24.6 25.6" stroke="#0081FB" strokeWidth="4.2" strokeLinecap="round" />
          <path d="M13.5 16C17.4 16 20.2 18.9 23.2 23.6L25.4 27C28.4 31.3 31.1 33 34.2 33" stroke="#0064E0" strokeWidth="4.2" strokeLinecap="round" />
        </svg>
      )}
      <span className="ticket-badge__dots" aria-hidden>
        {Array.from({ length: 6 }, (_, i) => (
          <span key={i} />
        ))}
      </span>
      <span className="leading-tight">
        <span className="block font-sans text-base font-bold tracking-tight text-ink">{name}</span>
        <span className="block text-sm font-medium text-muted">{label}</span>
      </span>
    </li>
  );
}

/* Problem: copy beside the client's statement graphic (LawPpcStatement). The four numbered cards were removed
   (client, 13 Dec 2026). */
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
          <LawPpcStatement />
        </Split>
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

/* Pricing: one card, fee and ownership row on the left, what's included on the right. */
export function LawPpcPricing() {
  const p = c.pricing;
  return (
    <Band label={p.label} labelStyle={L}>
      <Reveal>
        <div className="rounded-card border border-line bg-surface p-10 max-sm:p-5">
          <Split ratio="5/7" gap={10}>
            <div>
              <p className="flex flex-wrap items-baseline gap-2">
                {/* "From" in ink, the amount in the brand brown (client, 14 Dec 2026). */}
                <span className="font-sans text-display font-semibold leading-none">
                  {p.from.replace(/\s*£.*$/, "")}{" "}
                  <span className="text-amber">{p.from.slice(p.from.indexOf("£"))}</span>
                </span>
                <span className="text-body text-muted">{p.per}</span>
              </p>
              <p className="mt-5 text-body leading-relaxed text-ink/75">{p.body}</p>
              {/* Ownership row: a round photo of Melissa (face centred, zoomed past the portrait's headroom) beside the
                  ownership note, set off by a hairline (client, 14 Dec 2026). */}
              <div className="mt-7 flex items-center gap-4 border-t border-line pt-6 max-sm:items-start">
                <span className="relative size-16 shrink-0 overflow-hidden rounded-full border-2 border-amber/70 bg-warm max-sm:size-14">
                  <Image
                    src={p.ownership.photo}
                    alt={p.ownership.alt}
                    fill
                    sizes="128px"
                    className="scale-[1.6] object-cover"
                    style={{ objectPosition: "50% 33%", transformOrigin: "57% 50%" }}
                  />
                </span>
                <p className="text-body font-semibold leading-relaxed">{p.ownership.text}</p>
              </div>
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


import { Fragment, type CSSProperties } from "react";
import { Reveal } from "@/components/Reveal";
import Image from "@/components/ui/SiteImage";
import { ServiceBand as Band } from "@/components/services/ServiceBand";
import { CheckIcon as Check, ServiceSectionIntro as Intro } from "@/components/services/ServicePrimitives";
import { Split } from "@/components/ui/Split";
import { PageHero } from "@/components/ui/PageHero";
import Link from "next/link";
import { ArrowRight, Award, BadgeCheck, Ban, MousePointerClick, ShieldCheck, Target, CalendarCheck, FileText, LayoutGrid, LineChart, PhoneCall, Search, UsersRound } from "lucide-react";
import { REVIEW_PROOF } from "@/components/ui/Proof";
import { Button, TextLink } from "@/components/ui/Button";
import { lawFirmPpc as c } from "@/lib/content/law-firm-ppc";
import {
  LawPpcEnquiryForm,
  LawPpcJourneyRing,
  LawPpcPracticeExplorer,
  LawPpcStatement,
} from "@/components/services/LawFirmPpcInteractive";
import { getInsightsIndex } from "@/lib/sanity/insights";
import { archiveHref, insightHref } from "@/lib/content/insights-types";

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
            {c.hero.points.map((p, i) => {
              /* One Lucide icon per point in a small tinted ring (client, 17 Dec 2026: a different icon for each). */
              const Icon = HERO_POINT_ICONS[i % HERO_POINT_ICONS.length];
              return (
                <li key={p} className="law-up flex items-start gap-3 text-body font-medium leading-snug text-ink/90" style={rise(480 + i * 70)}>
                  <span className="-mt-0.5 flex size-7 shrink-0 items-center justify-center rounded-full bg-amber-deep/15 ring-1 ring-amber-deep/45">
                    <Icon className="size-3.5 text-amber-deep" strokeWidth={2} aria-hidden />
                  </span>
                  {p}
                </li>
              );
            })}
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

/* Icons for the hero points, in order: experience, targeting, SRA sign-off, landing pages. */
const HERO_POINT_ICONS = [Award, Target, ShieldCheck, MousePointerClick];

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
        {/* Review platform marks in place of the placeholder avatars (client PDF v2, 17 Dec 2026). Third-party logos keep
            their own colours. Clutch links to the agency's Clutch profile. */}
        <span className="flex shrink-0 items-center gap-1.5">
          <span className="law-trust__logo" title="Google reviews">
            <svg viewBox="0 0 48 48" className="size-4.5" aria-label="Google">
              <path fill="#EA4335" d="M24 9.5c3.5 0 6.6 1.2 9.1 3.6l6.8-6.8C35.8 2.4 30.3 0 24 0 14.6 0 6.6 5.4 2.6 13.3l7.9 6.1C12.4 13.6 17.7 9.5 24 9.5z" />
              <path fill="#4285F4" d="M46.1 24.6c0-1.6-.1-3.1-.4-4.6H24v9h12.4c-.5 2.9-2.2 5.3-4.6 6.9l7.4 5.7c4.3-4 6.9-9.9 6.9-17z" />
              <path fill="#FBBC05" d="M10.5 28.6c-.5-1.4-.8-3-.8-4.6s.3-3.2.8-4.6l-7.9-6.1C.9 16.6 0 20.2 0 24s.9 7.4 2.6 10.7l7.9-6.1z" />
              <path fill="#34A853" d="M24 48c6.5 0 11.9-2.1 15.9-5.8l-7.4-5.7c-2.1 1.4-4.8 2.3-8.5 2.3-6.3 0-11.6-4.1-13.5-9.9l-7.9 6.1C6.6 42.6 14.6 48 24 48z" />
            </svg>
          </span>
          <span className="law-trust__logo" title="Trustpilot reviews">
            <svg viewBox="0 0 24 24" className="size-4.5" aria-label="Trustpilot">
              <path fill="#00B67A" d="M12 1.5l2.6 7.9h8.3l-6.7 4.9 2.6 7.9L12 17.3l-6.8 4.9 2.6-7.9-6.7-4.9h8.3z" />
            </svg>
          </span>
          <a className="law-trust__logo" href="https://clutch.co/profile/online-marketing-help" target="_blank" rel="noopener" data-event="law_ppc_clutch_click" title="Online Marketing Help on Clutch">
            <svg viewBox="0 0 24 24" className="size-4.5" aria-label="Clutch">
              <path fill="#17313B" d="M15.6 15.4a4.9 4.9 0 1 1 .1-6.8l2.6-2.4A8.4 8.4 0 1 0 18.2 18z" />
              <circle cx="12.1" cy="12" r="2.2" fill="#EF4335" />
            </svg>
          </a>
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

/* Services as a grid of cards, each with a small drawn picture of the service on top, then the title and what we do
   (client PDF v2, 17 Dec 2026: "present it a different way", after a Google Ads formats page). Replaces the tab list. */
export function LawPpcServices() {
  return (
    <Band label={c.services.label} tone="dark" labelStyle={L}>
      <Reveal>
        <Intro title={c.services.title} accent={c.services.accent} body={c.services.body} inverse accentClassName="text-amber" />
        <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {c.services.items.map((s, i) => {
            const { icon: Icon, mock: Mock } = SERVICE_ART[i];
            return (
              <li key={s.title} className="flex flex-col overflow-hidden rounded-card bg-surface text-ink">
                <div data-mock aria-hidden="true" className="flex aspect-[16/10] items-center justify-center bg-soft p-5">
                  <Mock />
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <h3 className="flex items-center gap-3 font-sans text-h4 font-semibold">
                    <span className="flex size-8 shrink-0 items-center justify-center rounded-[8px] bg-soft text-amber-deep">
                      <Icon className="size-4" aria-hidden />
                    </span>
                    {s.title}
                  </h3>
                  <p className="mt-3 text-body leading-relaxed text-ink/70">{s.body}</p>
                </div>
              </li>
            );
          })}
        </ul>
        <div className="mt-10 flex justify-center">
          <Button href="/book-a-consultation" data-event="law_ppc_services_click">Get a free proposal</Button>
        </div>
      </Reveal>
    </Band>
  );
}

/* The drawn pictures, one per service, in the order of c.services.items. Decorative (aria-hidden on the frame). */
const mockCard = "w-full max-w-[300px] rounded-[10px] border border-line bg-surface p-3.5 text-sm shadow-[0_18px_40px_-28px_rgb(0_0_0/0.45)]";
const bar = (w: string) => <span className={`block h-1.5 rounded-full bg-ink/10 ${w}`} />;

const SERVICE_ART = [
  {
    icon: Search,
    mock: () => (
      <div className={mockCard}>
        <p className="flex items-center gap-2 rounded-full border border-line px-3 py-1.5 text-ink/80">
          <Search className="size-3.5 text-muted" /> divorce solicitor near me
        </p>
        <div className="mt-3 rounded-[8px] border border-amber/40 p-2.5">
          <p className="font-semibold">Sponsored</p>
          <p className="mt-1 font-semibold text-amber-deep">Family Law Solicitors | Book a Call</p>
          <div className="mt-2 grid gap-1">{bar("w-full")}{bar("w-3/4")}</div>
        </div>
      </div>
    ),
  },
  {
    icon: LayoutGrid,
    mock: () => (
      <div className={`${mockCard} p-0`}>
        <div className="flex gap-1 border-b border-line px-3 py-2">
          {[0, 1, 2].map((k) => <span key={k} className="size-1.5 rounded-full bg-ink/20" />)}
        </div>
        <div className="grid grid-cols-[1fr_88px] gap-3 p-3">
          <div className="grid content-start gap-1.5">
            <span className="block h-2.5 w-4/5 rounded-full bg-ink/70" />
            <span className="block h-2.5 w-3/5 rounded-full bg-amber" />
            <span className="mt-1.5">{bar("w-full")}</span>
            {bar("w-2/3")}
            <span className="mt-2 block h-5 w-20 rounded-[6px] bg-amber" />
          </div>
          <div className="grid content-start gap-1.5 rounded-[6px] border border-line p-2">
            {[0, 1, 2].map((k) => <span key={k} className="block h-3 rounded-[3px] border border-line" />)}
            <span className="block h-3.5 rounded-[3px] bg-inverse" />
          </div>
        </div>
      </div>
    ),
  },
  {
    icon: PhoneCall,
    mock: () => (
      <div className={`${mockCard} grid gap-2`}>
        {[
          ["Call · 4m 12s", "Family law ad"],
          ["Form enquiry", "Conveyancing ad"],
          ["Call · 2m 48s", "Wills ad"],
        ].map(([what, src]) => (
          <p key={what} className="flex items-center gap-2.5 rounded-[8px] bg-warm px-2.5 py-2">
            <PhoneCall className="size-3.5 shrink-0 text-amber-deep" />
            <span className="min-w-0 flex-1 truncate font-semibold">{what}</span>
            <span className="truncate text-muted">{src}</span>
          </p>
        ))}
      </div>
    ),
  },
  {
    icon: Ban,
    mock: () => (
      <div className={`${mockCard} flex flex-wrap gap-1.5`}>
        {["free legal advice", "legal aid", "diy divorce form", "citizens advice", "template"].map((x) => (
          <span key={x} className="inline-flex items-center gap-1 rounded-full border border-line px-2.5 py-1 text-muted line-through">
            <Ban className="size-3 text-error" /> {x}
          </span>
        ))}
        <span className="inline-flex items-center gap-1 rounded-full border border-amber/50 bg-amber/10 px-2.5 py-1 font-semibold">
          <Check className="size-3 text-amber-deep" /> divorce solicitor
        </span>
      </div>
    ),
  },
  {
    icon: FileText,
    mock: () => (
      <div className={mockCard}>
        <p className="font-semibold text-amber-deep">Probate Solicitors | Local Support</p>
        <div className="mt-2 grid gap-1">{bar("w-full")}{bar("w-5/6")}</div>
        <p className="mt-3 flex items-center gap-1.5 border-t border-line pt-2.5 font-semibold">
          <BadgeCheck className="size-4 text-success" /> Signed off by your partner
        </p>
      </div>
    ),
  },
  {
    icon: LineChart,
    mock: () => (
      <div className={`${mockCard} grid gap-2`}>
        <div className="flex items-center gap-1.5 text-center font-semibold">
          {["Enquiry", "Consult", "Signed"].map((x, k) => (
            <span key={x} className={`flex-1 rounded-[6px] px-1.5 py-1.5 ${k === 2 ? "bg-amber text-white" : "bg-warm"}`}>{x}</span>
          ))}
        </div>
        <p className="flex items-center justify-center gap-1.5 text-muted">
          <ArrowRight className="size-3.5 rotate-90 text-amber-deep" /> sent back to Google Ads
        </p>
        <p className="rounded-[6px] border border-line px-2.5 py-1.5 text-center font-semibold">Smart Bidding: signed cases</p>
      </div>
    ),
  },
] as const;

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


/* Blog band in place of the closing CTA (client PDF v2, 17 Dec 2026). Posts about law firms come first (law, lawyer,
   solicitor or legal in the title or a category; summaries gave false matches); while there are fewer than three, the newest Google Ads
   posts fill the row. "Browse all" opens /insights filtered to the topic of the posts shown. Cards as in "Related
   insights" on the article pages (object-contain covers, design rule 11). */
const LAW_POST = /\b(law|lawyers?|solicitors?|legal)\b/i;

export async function LawPpcBlog() {
  const posts = await getInsightsIndex();
  const law = posts.filter((p) => LAW_POST.test([p.title, ...p.categories.map((x) => x.name)].join(" ")));
  const ads = posts.filter((p) => !law.includes(p) && p.topic?.slug === "paid-advertising" && /google/i.test(p.title));
  const picks = [...law, ...ads].slice(0, 3);
  if (!picks.length) return null;
  const b = c.blog;
  const topic = picks[0].topic;
  return (
    <Band label={b.label} tone="white" labelStyle={L}>
      <Reveal>
        <div className="flex items-end justify-between gap-8 max-lg:block">
          <Intro title={b.title} accent={b.accent} />
          <div className="max-lg:mt-5">
            <TextLink href={topic ? `${archiveHref({ topic: topic.slug })}#archive` : "/insights"} data-event="law_ppc_blog_browse">
              {topic ? `Browse all ${topic.name} articles` : "Browse all articles"}
            </TextLink>
          </div>
        </div>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 sm:max-lg:[&>:last-child:nth-child(odd)]:col-span-2">
          {picks.map((item) => (
            <Link key={item.slug} href={insightHref(item)} data-event="law_ppc_blog_click" className="surface-card group flex flex-col overflow-hidden rounded-card border border-line bg-surface">
              <span className="relative block aspect-[1200/630] overflow-hidden border-b border-line bg-soft">
                {item.featuredImage && (
                  <Image src={item.featuredImage.src} alt="" fill sizes="(max-width: 1024px) 100vw, 33vw" className="object-contain transition-transform duration-700 group-hover:scale-[1.03]" />
                )}
              </span>
              <div className="flex flex-1 flex-col p-7">
                <p className="font-sans text-[14px] font-semibold uppercase tracking-[0.14em] text-amber-deep">{item.topic.name}</p>
                <h3 className="mt-4 font-sans text-h4 font-semibold leading-snug text-balance">{item.title}</h3>
                <span className="mt-auto inline-flex items-center gap-2 pt-7 text-body font-semibold text-amber-deep">
                  Read article
                  <ArrowRight className="size-4 transition-transform duration-500 group-hover:translate-x-1" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </Reveal>
    </Band>
  );
}

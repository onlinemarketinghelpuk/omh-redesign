import { Fragment, type CSSProperties } from "react";
import { Reveal } from "@/components/Reveal";
import Image from "@/components/ui/SiteImage";
import { ServiceBand as Band } from "@/components/services/ServiceBand";
import { ServiceSectionIntro as Intro } from "@/components/services/ServicePrimitives";
import { Split } from "@/components/ui/Split";
import { PageHero } from "@/components/ui/PageHero";
import Link from "next/link";
import {
  ChevronDown,
  ArrowRight, Award, BadgeCheck, Ban, CalendarCheck, ChartLine, FileText, LayoutGrid, LayoutTemplate, LineChart, MousePointerClick, PhoneCall, Search, SearchX, Send,
  ShieldCheck, SlidersHorizontal, Target, UserRoundCheck, UsersRound,
} from "lucide-react";
import { Button, TextLink } from "@/components/ui/Button";
import { lawFirmPpc as c } from "@/lib/content/law-firm-ppc";
import { about } from "@/lib/content/about";
import {
  LawPpcEnquiryForm,
  LawPpcJourneyRing,
  LawPpcPracticeExplorer,
  LawPpcServicesBelt,
  LawPpcStatement,
  LawPpcTeamMarquee,
} from "@/components/services/LawFirmPpcInteractive";
import { getInsightsIndex } from "@/lib/sanity/insights";
import { archiveHref, insightHref } from "@/lib/content/insights-types";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Heading } from "@/components/ui/Heading";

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
          <ul className="law-up flex items-center gap-2 max-sm:justify-center sm:flex-wrap sm:gap-3" style={rise(860)} aria-label="Partner status">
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

/* Hero trust strip: three company facts, each with an icon, then the review line. On a
   dark panel of its own so it stays readable over the bright desk in the photo (client, 14 Dec 2026). */
const FACT_ICONS = [CalendarCheck, UsersRound, LayoutGrid];

/* Also on /ai-ugc-video-ads (client, 22 Dec 2026: "exact same" as this page); `className` adds its placement there. */
export function LawPpcTrustStrip({ className = "" }: { className?: string }) {
  return (
    <div className={`law-up law-trust basis-full rounded-card px-4 py-3.5 ${className}`} style={rise(960)}>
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
      {/* Overlapping portraits, the count, then the three platform logos on white pills (their lettering is dark). Clutch
          links to the agency's profile. */}
      <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-2.5 border-t border-line pt-3">
        <span className="flex shrink-0 -space-x-2.5" aria-hidden>
          {c.trust.avatars.map((src) => (
            <Image key={src} src={src} alt="" width={36} height={36} className="size-9 rounded-full border-2 border-white object-cover" />
          ))}
        </span>
        <span className="text-bsm font-medium text-ink/90">{c.trust.reviews}</span>
        <span className="flex flex-wrap items-center gap-1.5">
          {c.trust.logos.map((l) => {
            const img = <Image src={l.src} alt={l.name} width={l.width} height={l.height} className="h-auto" style={{ width: l.show }} />;
            return "href" in l ? (
              <a key={l.name} className="law-trust__logo" href={l.href} target="_blank" rel="noopener" data-event="law_ppc_clutch_click" title="Online Marketing Help on Clutch">{img}</a>
            ) : (
              <span key={l.name} className="law-trust__logo">{img}</span>
            );
          })}
        </span>
      </div>
    </div>
  );
}

/* Partner badge: a frosted white card with the mark on its own white tile, as in the client's reference (20 Dec 2026;
   .law-badge in globals.css). The earlier ticket style is on /law-firm-ppc-oldv2. Text, not an image, so it stays sharp. */
function LawPpcPartnerBadge({ logo, name, label }: (typeof c.hero.badges)[number]) {
  return (
    <li className="law-badge">
      <span className="law-badge__mark">
      {logo === "google" ? (
        <svg className="size-6" viewBox="0 0 48 48" fill="none" aria-hidden>
          <path d="M18.6 9.5L5.8 31.8C3.9 35.1 5.1 39.3 8.4 41.2C11.7 43.1 15.9 41.9 17.8 38.6L30.6 16.3C32.5 13 31.3 8.8 28 6.9C24.7 5 20.5 6.2 18.6 9.5Z" fill="#FBBC04" />
          <path d="M42.2 31.8L29.4 9.5C27.5 6.2 23.3 5 20 6.9C16.7 8.8 15.5 13 17.4 16.3L30.2 38.6C32.1 41.9 36.3 43.1 39.6 41.2C42.9 39.3 44.1 35.1 42.2 31.8Z" fill="#4285F4" />
          <circle cx="11.8" cy="35.2" r="6.8" fill="#34A853" />
        </svg>
      ) : (
        /* Cut from the client's Meta Business Partner artwork (20 Dec 2026). */
        <Image src="/images/law-firm-ppc/meta-mark.webp" alt="" width={167} height={111} className="h-auto w-7" />
      )}
      </span>
      <span className="leading-tight">
        <span className="block font-sans text-base font-semibold tracking-tight">{name}</span>
        <span className="block text-sm font-medium">{label}</span>
      </span>
    </li>
  );
}

/* Problem: copy beside the client's statement graphic (LawPpcStatement). The four numbered cards were removed
   (client, 13 Dec 2026). */
export function LawPpcProblem() {
  const p = c.problem;
  return (
    <Band label={p.label} labelStyle="none">
      <Reveal>
        <Split ratio="6/6" align="center" gap={10}>
          <div>
            <Eyebrow>{p.label}</Eyebrow>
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
        <div className="mb-label text-center"><Eyebrow>{c.journey.label}</Eyebrow></div>
        <Intro title={c.journey.title} accent={c.journey.accent} body={c.journey.body} align="center" className="mx-auto" />
        <LawPpcJourneyRing />
        {/* Under 1024px: an accordion, so each step's picture shows (client, 22 Dec 2026). Native <details> sharing
            one name, so opening a step closes the other; the first starts open. The round chevron button marks every
            row as tappable, and the open row takes the accent border and number. */}
        <ol className="mx-auto mt-10 grid max-w-2xl gap-3 lg:hidden">
          {steps.map(([t, body, src], i) => (
            <li key={t}>
              <details name="law-ppc-steps" open={i === 0} className="group rounded-card border border-line bg-surface transition-colors open:border-amber">
                <summary className="flex cursor-pointer list-none items-center gap-4 p-4 [&::-webkit-details-marker]:hidden" data-event="law_ppc_step_toggle">
                  <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-inverse font-sans text-base font-semibold text-oninverse transition-colors group-open:bg-amber group-open:text-white">{i + 1}</span>
                  <span className="flex-1 font-sans text-h4 font-semibold">{t}</span>
                  <span className="flex size-9 shrink-0 items-center justify-center rounded-full border border-line bg-soft text-amber-deep" aria-hidden>
                    <ChevronDown className="size-5 transition-transform group-open:rotate-180" />
                  </span>
                </summary>
                <div className="px-4 pb-4">
                  <p className="text-body text-ink/70">{body}</p>
                  <div className="relative mx-auto mt-4 aspect-square max-w-md overflow-hidden rounded-[12px] bg-soft">
                    <Image src={src} alt="" fill sizes="(min-width: 480px) 448px, 92vw" className="object-contain" />
                  </div>
                </div>
              </details>
            </li>
          ))}
        </ol>
      </Reveal>
    </Band>
  );
}

/* Services as a slider of cards: the old v2 image of the service, large on a brand gradient, then the title and what we do
   (client, 20 Dec 2026: the drawn pictures are gone). The button sits beside the heading. */
export function LawPpcServices() {
  return (
    <Band label={c.services.label} tone="dark" labelStyle={L}>
      <Reveal>
        <div className="flex items-end justify-between gap-8 max-md:block">
          <Intro title={c.services.title} accent={c.services.accent} body={c.services.body} inverse accentClassName="text-amber" />
          <div className="shrink-0 max-md:mt-6">
            <Button href="#enquire" data-event="law_ppc_services_click">Get a free proposal</Button>
          </div>
        </div>
        <LawPpcServicesBelt label={c.services.label}>
          {c.services.items.map((s, i) => {
            const Icon = SERVICE_ICONS[i];
            return (
              <li key={s.title} className="flex flex-col overflow-hidden rounded-card bg-surface text-ink">
                {/* The panel is 3:2; the frame takes the image's own shape inside it (widest that fits, centred), so no
                    image is cropped whatever its ratio (client, 21 Dec 2026: the 16:9 and square ones were cut off). */}
                <div className="law-art relative aspect-[3/2]">
                  <div className="absolute inset-[5%] flex items-center justify-center">
                    <div
                      className={`relative ${"bare" in s.media ? "" : "overflow-hidden rounded-[12px] bg-white shadow-[0_24px_48px_-20px_rgb(0_0_0/0.45)]"}`}
                      style={frameFit(s.media.width, s.media.height)}
                    >
                      <Image src={s.media.src} alt={s.media.alt} fill draggable={false} sizes="(min-width: 640px) 640px, 88vw" className="object-cover" />
                    </div>
                  </div>
                </div>
                <div className="flex flex-1 flex-col p-7 max-sm:p-6">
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
        </LawPpcServicesBelt>
      </Reveal>
    </Band>
  );
}

/* One icon per service, in the order of c.services.items. */
const SERVICE_ICONS = [Search, LayoutGrid, PhoneCall, Ban, FileText, LineChart];

/* Size of an image frame inside the 3:2 service-card panel: full width for images wider than 3:2, full height for
   narrower ones, so the whole image shows. */
const frameFit = (w: number, h: number): CSSProperties =>
  w / h >= 3 / 2 ? { width: "100%", aspectRatio: `${w} / ${h}` } : { height: "100%", aspectRatio: `${w} / ${h}` };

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

/* About us and our team (client, 21 Dec 2026, after a reference layout): Melissa's photo on an offset accent block, a short
   introduction, three facts, then buttons to /about-us and to its team section. Copy is a first version from facts
   already on the site; the client will replace it. */
/* Everyone on the About page roster but Melissa, who has the big photo. */
const TEAM = about.team.members.filter((m) => m.name !== "Melissa");

/** Also on /case-studies (client, 29 Dec 2026). */
export function LawPpcLead({ event = "law_ppc" }: { event?: string }) {
  const p = c.lead;
  return (
    <Band label={p.label} labelStyle="none">
      <Reveal>
                <div className="grid items-center gap-x-16 gap-y-12 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] max-lg:gap-x-10">
          <div className="relative w-full max-w-[440px] pb-4 pr-4 max-md:mx-auto">
            <span aria-hidden className="absolute inset-0 left-4 top-4 rounded-[20px] bg-amber" />
            <div className="relative aspect-[7/8] overflow-hidden rounded-[20px] bg-warm">
              <Image src={p.photo} alt={p.alt} fill sizes="(min-width: 768px) 440px, 100vw" className="object-cover" style={{ objectPosition: "50% 80%" }} />
            </div>
            {/* Name card over the photo: Melissa and her role (client, 21 Dec 2026; replaced the "real talk" tag and the pill
                under the heading). */}
            <p className="absolute bottom-10 left-4 flex items-center gap-3 rounded-[14px] bg-surface/95 py-2.5 pl-2.5 pr-5 shadow-[0_18px_36px_-16px_rgb(0_0_0/0.45)] backdrop-blur max-sm:bottom-8">
              <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-amber text-white">
                <BadgeCheck className="size-5" strokeWidth={1.75} aria-hidden />
              </span>
              <span className="leading-tight">
                <span className="block font-sans text-base font-semibold text-ink">{p.role.split(", ")[0]}</span>
                <span className="mt-0.5 block text-sm text-muted">{p.role.split(", ").slice(1).join(", ")}</span>
              </span>
            </p>
          </div>
          <div className="min-w-0">
            <Heading label={p.label} title={p.title} accent={p.accent} />
            {p.body.map((t) => (
              <p key={t} className="mt-5 text-body leading-relaxed text-ink/75">{t}</p>
            ))}
            {/* One card: "Meet our team" with a link to the About page roster, then the team drifting past in circles
                (client, 21 Dec 2026). */}
            <div className="mt-8 flex items-center overflow-hidden rounded-card border border-line bg-surface shadow-[0_18px_40px_-28px_rgb(0_0_0/0.35)] max-sm:flex-col max-sm:items-stretch">
              <div className="flex shrink-0 items-center gap-3.5 px-5 py-4 sm:border-r sm:border-line max-sm:border-b max-sm:border-line">
                <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-amber/12 text-amber-deep">
                  <UsersRound className="size-5" strokeWidth={1.75} aria-hidden />
                </span>
                <span className="leading-tight">
                  <span className="block font-sans text-base font-semibold">{p.teamTitle}</span>
                  <Link href="/about-us#team" data-event={`${event}_about_team`} className="mt-1 inline-flex items-center gap-1 text-sm font-medium text-amber-deep hover:underline">
                    See everyone <ArrowRight className="size-3.5" aria-hidden />
                  </Link>
                </span>
              </div>
              <div className="min-w-0 flex-1 py-3.5">
                <LawPpcTeamMarquee people={TEAM} />
              </div>
            </div>
          </div>
        </div>
      </Reveal>
    </Band>
  );
}

/* Icons for the "everything included" list, in the order of c.pricing.included. */
const INCLUDED_ICONS = [SlidersHorizontal, LayoutTemplate, PhoneCall, SearchX, ShieldCheck, Send, ChartLine, UserRoundCheck];

/* Pricing: one card, fee and ownership row on the left, what's included on the right. */
export function LawPpcPricing() {
  const p = c.pricing;
  return (
    <Band label={p.label} labelStyle="none">
      <Reveal>
        <div className="rounded-card border border-line bg-surface p-10 max-sm:p-5">
          <Split ratio="5/7" gap={10}>
            <div>
              {/* Inside the card, over the price it names (client, 28 Dec 2026). Closer letters keep it on one line on phones. */}
              <Eyebrow className="max-sm:tracking-normal">{p.label}</Eyebrow>
              <p className="mt-label flex flex-wrap items-baseline gap-2">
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
              <Heading size="h3" title={p.includedTitle} />
              {/* One Lucide icon per item (client, 20 Dec 2026). */}
              <ul className="mt-6 grid gap-x-5 gap-y-4 sm:grid-cols-2">
                {p.included.map((item, i) => {
                  const Icon = INCLUDED_ICONS[i % INCLUDED_ICONS.length];
                  return (
                    <li key={item} className="flex items-center gap-3 text-body leading-snug">
                      <span className="flex size-7 shrink-0 items-center justify-center rounded-[8px] bg-soft text-amber-deep">
                        <Icon className="size-3.5" strokeWidth={1.75} aria-hidden />
                      </span>
                      {item}
                    </li>
                  );
                })}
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

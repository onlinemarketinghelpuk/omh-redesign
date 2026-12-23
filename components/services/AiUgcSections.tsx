import { Fragment, type CSSProperties, type ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  AppWindow, ArrowRight, ArrowUpRight, BatteryFull, Bookmark, Check, Clapperboard, Cpu, Dumbbell, Gem, Heart, House, LayoutGrid, Link2, Menu,
  MessageCircle, MicVocal, Package, Plus, Search, Send, ShieldCheck, Shirt, ShoppingBag, Signal, Sparkles, ThumbsUp, Timer, UserRound, Wifi, X, Zap,
  type LucideIcon,
} from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { AiUgcCanvas, AiUgcIndustryReel, AiUgcPath, AiUgcShowcaseVideo, AiUgcTilt, AiUgcTrail, AiUgcVideo } from "@/components/services/AiUgcVideo";
import { LawPpcServicesSlider } from "@/components/services/LawFirmPpcInteractive";
import { ServiceBand as Band } from "@/components/services/ServiceBand";
import { ServiceFaqSection } from "@/components/services/ServiceFaqSection";
import { ServiceSectionIntro as Intro } from "@/components/services/ServicePrimitives";
import { SiteTestimonials } from "@/components/Testimonials";
import { Button, TextLink } from "@/components/ui/Button";
import { CheckList } from "@/components/ui/CheckList";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { FinalCta } from "@/components/ui/FinalCta";
import { LawPpcTrustStrip } from "@/components/services/LawFirmPpcSections";
import { Split } from "@/components/ui/Split";
import { aiUgcMedia as media, aiUgcVideoAds as page } from "@/lib/content/ai-ugc-video-ads";

/* /ai-ugc-video-ads. Rebuilt section by section with the client in Dec 2026; the last pass is their "AI ugc draft V2" PDF
   (23 Dec 2026), and the page before it is at /ai-ugc-video-ads-oldv1. The client asked for the look of /law-firm-ppc:
   every section is a ServiceBand on white or black only, turn and turn about, headings are the shared intro (44px), cards
   are rounded-card with a hairline and icons sit in small tinted tiles. The section ideas come from their reference
   sites, named above each one. Motion is in globals.css (.ugc-*). The footage is stand-in stock: see `reel` in
   lib/content/ai-ugc-video-ads.ts. */

const event = "ai_ugc";
const reel = page.reel;
const L = "dot" as const;
const tile = "flex shrink-0 items-center justify-center rounded-[10px] bg-soft text-amber-deep";

/* A 9:16 clip with its format chip. */
function Clip({ index, hd = false, chip = true, className = "" }: { index: number; hd?: boolean; chip?: boolean | string; className?: string }) {
  const item = reel[index % reel.length];
  return (
    <div className={`relative aspect-[9/16] overflow-hidden bg-inverse ${className}`}>
      <AiUgcVideo src={hd ? item.hd : item.src} poster={item.poster} label={`Sample ${item.tag.toLowerCase()} video ad`} />
      {chip && <span className="absolute left-3 top-3 rounded-full bg-black/65 px-3 py-1 text-sm font-semibold text-white backdrop-blur-sm">{chip === true ? item.tag : chip}</span>}
    </div>
  );
}

const OFFER_ICONS: Record<string, LucideIcon> = { video: Clapperboard, hooks: Zap };

/* Hero: words over a wall of silent clips, as on yulivanai.com (client, 22 Dec 2026). The wall is never narrower than
   1200px, so phones see the middle of it at a readable size; clips cut off by the hero never load.
   The title's last words change one by one and the buttons are free offers, as on convrt.studio (client, 23 Dec 2026).
   The changing words are drawn by CSS (.ugc-words); the one real copy, all three in a row, is for screen readers and
   search engines, and is what people who ask for reduced motion see. */
export function AiUgcHero() {
  const h = page.hero;
  return (
    <section suppressHydrationWarning className="law-hero ugc-hero relative isolate overflow-clip">
      <div className="absolute inset-0 -z-10 overflow-hidden" aria-hidden>
        {/* The wall stops 8px short, under the solid end of the fade: flush with the edge, its tiles showed as a thin line on scaled screens. */}
        <div className="absolute inset-x-0 bottom-2 top-0 overflow-hidden">
          <div className="absolute left-1/2 top-0 grid w-full min-w-[1200px] -translate-x-1/2 gap-[7px]">
            {media.hero.map((tiles, row) => (
              <div key={row} className="flex gap-[7px]">
                {tiles.map(([clip, ratio], i) => (
                  <div key={i} className="min-w-0 overflow-hidden rounded-lg bg-white/5" style={{ flex: `${ratio} 1 0px`, aspectRatio: ratio }}>
                    <AiUgcVideo {...clip} label="" className="object-[50%_30%]" />
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
        <div className="ugc-hero__scrim" />
      </div>
      {/* .law-hero slides under the see-through header (85px) and pads its own container for it; this hero has its
          own structure, so the offset is added here. The copy sits one level inside .hero-in: the law page's phone
          rules reorder and reset the direct children of .hero-in. */}
      <div className="section-hero" style={{ paddingTop: "calc(var(--hero-pt) + 85px)" }}>
        <div className="container-omh text-center"><div className="hero-in"><div>
          <Eyebrow light>{h.eyebrow}</Eyebrow>
          <h1 className="mx-auto mt-7 max-w-4xl font-sans text-h1 font-semibold">
            {h.title}{" "}
            <span className="text-amber-deep motion-safe:sr-only">{h.titleWords.map((word, i) => <Fragment key={word}>{i > 0 && ", "}<span className="whitespace-nowrap">{word}</span></Fragment>)}</span>
            <span className="block text-amber-deep motion-reduce:hidden" aria-hidden>
              <span className="ugc-words">{h.titleWords.map((word, i) => <span key={word} data-word={word} style={{ "--i": i } as CSSProperties} />)}</span>
            </span>
          </h1>
          <p className="mx-auto mt-6 max-w-3xl text-lead leading-relaxed text-ink/90">{h.body}</p>
          <div className="mt-9 flex flex-wrap items-center justify-center gap-3.5 max-sm:flex-col max-sm:items-stretch">
            <Button href={h.primary.href} data-event={`${event}_hero_cta_click`}>{h.primary.label}</Button>
            <Button href={h.secondary.href} variant="secondary" data-event={`${event}_explore_videos_click`}>{h.secondary.label}</Button>
          </div>
          <p className="mt-8 text-body text-ink/80">{h.offersIntro}</p>
          <ul className="mx-auto mt-4 grid max-w-3xl gap-3 text-left sm:grid-cols-2">
            {h.offers.map((offer) => {
              const Icon = OFFER_ICONS[offer.icon];
              return (
                <li key={offer.icon}>
                  <Link href={offer.href} data-event={`${event}_offer_${offer.icon}_click`} className="ugc-offer group flex h-full gap-4 rounded-card p-5 transition-colors duration-300">
                    <span className="law-trust__icon flex size-11 shrink-0 items-center justify-center rounded-[10px]" aria-hidden><Icon className="size-5" strokeWidth={1.75} /></span>
                    <span className="min-w-0">
                      <span className="block font-sans text-h4 font-semibold">{offer.count} <span className="text-amber-deep">free</span> {offer.name}</span>
                      <span className="mt-1 block text-body leading-snug text-ink/80">{offer.body}</span>
                      <span className="mt-2.5 flex items-center gap-1.5 font-semibold text-amber-deep">{offer.cta}<ArrowUpRight className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden /></span>
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
          {/* The law firm page's trust strip (client, 22 Dec 2026), both rows centred here (client, 23 Dec 2026). */}
          <LawPpcTrustStrip className="mx-auto mt-3 max-w-3xl text-left [&>div]:justify-center [&>ul]:flex [&>ul]:justify-center [&>ul]:gap-x-12 max-sm:[&>ul]:mx-auto max-sm:[&>ul]:w-fit max-sm:[&>ul]:flex-col" />
        </div></div></div>
      </div>
    </section>
  );
}

/* Service video: one film in a frame, straight after the hero (client, 22 and 23 Dec 2026; reference:
   higgsfield.ai/marketing-studio-intro). */
export function AiUgcShowcase() {
  const s = media.showcase;
  return (
    <Band label={s.eyebrow} tone="dark" labelStyle="centered">
      <Reveal><AiUgcShowcaseVideo clip={s.clip} label={s.label} /></Reveal>
    </Band>
  );
}

/* The creator problem: the client's copy beside a tilted "creator quote" card with the admin floating round it, in the
   manner of the law firm page's statement graphic. Its rows are the draft's own figures. */
const bold = (text: string) => text.split("**").map((part, i) => (i % 2 ? <strong key={i} className="font-semibold text-ink">{part}</strong> : part));

export function AiUgcProblems() {
  const p = page.problems;
  const rows = page.comparison.rows;
  const chips = ["-left-10 top-2", "-right-4 top-16 xl:-right-12", "-left-8 -bottom-2", "-right-2 -bottom-4 xl:-right-8"];
  return (
    <Band label={p.eyebrow} labelStyle={L}>
      <Reveal>
        <Split ratio="6/6" align="center" gap={10}>
          <div>
            <Intro title={p.title} accent={p.titleAccent} />
            <div className="mt-6 grid gap-5 text-lead leading-relaxed text-ink/75">
              {p.body.map((text) => <p key={text}>{bold(text)}</p>)}
            </div>
            <p className="mt-7 font-sans text-h3 font-semibold text-balance">{p.closing}</p>
          </div>

          <div className="relative mx-auto w-full max-w-[440px] py-8">
            <AiUgcTilt>
              <div data-mock className="rounded-card border border-line bg-surface p-card-lg shadow-[0_40px_80px_-40px_rgb(0_0_0/0.5)]">
                <div className="flex items-center justify-between gap-4 border-b border-line pb-5">
                  <div>
                    <p className="eyebrow text-muted">Creator quote</p>
                    <p className="mt-1.5 font-sans text-h4 font-semibold">Traditional UGC, one video</p>
                  </div>
                  <span className={`${tile} size-11`} aria-hidden><Clapperboard className="size-5" strokeWidth={1.75} /></span>
                </div>
                <dl className="divide-y divide-line">
                  {rows.slice(0, 4).map(([label, theirs]) => (
                    <div key={label} className="flex items-baseline justify-between gap-4 py-3.5">
                      <dt className="text-body text-ink/65">{label}</dt>
                      <dd className="font-sans text-h4 font-semibold">{theirs}</dd>
                    </div>
                  ))}
                </dl>
                <p className="mt-2 flex items-center justify-between gap-4 rounded-[10px] bg-soft px-4 py-3 font-sans text-body font-semibold">
                  Works for about <span className="text-h4 text-amber-deep">{p.lifespan}</span>
                </p>
              </div>
            </AiUgcTilt>
            <ul aria-hidden className="max-sm:hidden">
              {p.admin.map((item, i) => (
                <li key={item} className={`ugc-float absolute ${chips[i]} flex items-center gap-1.5 whitespace-nowrap rounded-full border border-line bg-surface px-3.5 py-1.5 text-sm font-semibold text-ink/80 shadow-[0_10px_24px_-16px_rgb(0_0_0/0.35)]`} style={{ animationDelay: `${i * -1.4}s` }}>
                  <X className="size-3.5 text-amber-deep" strokeWidth={3} />{item}
                </li>
              ))}
            </ul>
          </div>
        </Split>
      </Reveal>
    </Band>
  );
}

/* What we offer (client's PDF, 23 Dec 2026; reference: convrt.studio): four black cards, each lit from another corner,
   with a ghost number. The line under the title sits on the right from 1024px because the client's brief says so. */
const OFFER_CARD_ICONS: Record<string, LucideIcon> = { ads: Clapperboard, app: AppWindow, presenter: MicVocal, social: LayoutGrid };
const GLOW_FROM = ["0% 0%", "100% 0%", "0% 100%", "100% 100%"];

export function AiUgcOffer() {
  const o = page.offer;
  return (
    <Band label={o.eyebrow} tone="white" labelStyle={L} id="services">
      <Reveal>
        <div className="flex items-end justify-between gap-12 max-lg:flex-col max-lg:items-start max-lg:gap-5">
          <Intro title={o.title} accent={o.titleAccent} />
          <p className="text-lead leading-relaxed text-ink/75 lg:max-w-md lg:text-right">{o.body}</p>
        </div>
        <ul className="ugc-stagger mt-header grid gap-grid md:grid-cols-2">
          {o.cards.map((card, i) => {
            const Icon = OFFER_CARD_ICONS[card.icon];
            const Tag = card.href.startsWith("#") ? "a" : Link;
            return (
              <li key={card.title}>
                <Tag href={card.href} data-event={`${event}_offer_${card.icon}_card_click`} className="ugc-glow group relative flex h-full flex-col overflow-hidden rounded-card border border-oninverse/15 bg-inverse p-card-lg text-oninverse transition-colors duration-500 hover:border-amber" style={{ "--from": GLOW_FROM[i] } as CSSProperties}>
                  <span className="pointer-events-none absolute -bottom-5 right-5 select-none font-sans text-9xl font-bold leading-none text-oninverse/[0.08]" aria-hidden>0{i + 1}</span>
                  <span className="flex items-center justify-between" aria-hidden>
                    <span className="flex size-14 items-center justify-center rounded-card bg-amber text-white"><Icon className="size-6" strokeWidth={1.75} /></span>
                    <span className="flex size-11 items-center justify-center rounded-full border border-oninverse/25 transition-colors duration-500 group-hover:border-amber group-hover:bg-amber group-hover:text-white"><ArrowUpRight className="size-5" /></span>
                  </span>
                  <h3 className="mt-7 font-sans text-h3 font-semibold">{card.title}</h3>
                  <span className="mt-3 block max-w-lg text-body leading-relaxed text-oninverse/75">{card.body}</span>
                  <span className="mt-5 flex flex-wrap gap-2">{card.tags.map((t) => <span key={t} className="rounded-full border border-oninverse/20 bg-oninverse/[0.07] px-3 py-1 text-sm font-semibold text-oninverse/90">{t}</span>)}</span>
                  <span className="relative mt-auto pt-9"><span className="btn-secondary">{card.cta}</span></span>
                </Tag>
              </li>
            );
          })}
        </ul>
        <div className="mt-5 flex items-center justify-between gap-6 rounded-card border border-line p-card max-md:flex-col max-md:items-start">
          <div>
            <h3 className="font-sans text-h4 font-semibold">{o.note.title}</h3>
            <p className="mt-1 text-body text-ink/75">{o.note.body}</p>
          </div>
          <Button href={o.note.cta.href} className="shrink-0" data-event={`${event}_offer_call_click`}>{o.note.cta.label}</Button>
        </div>
      </Reveal>
    </Band>
  );
}

/* The ten ad formats on black, as the law firm page's services slider: white cards, footage on top, moving on by
   itself. */
export function AiUgcFormats() {
  const f = page.formats;
  return (
    <Band label={f.eyebrow} tone="dark" labelStyle={L} id="formats">
      <Reveal>
        <div className="flex items-end justify-between gap-8 max-md:block">
          <Intro title={f.title} accent={f.titleAccent} body={f.body} inverse accentClassName="text-amber" />
          <div className="shrink-0 max-md:mt-6">
            <Button href="/book-a-consultation" data-event={`${event}_formats_click`}>Book a call</Button>
          </div>
        </div>
        <LawPpcServicesSlider label={f.eyebrow} noun="formats" eventPrefix={`${event}_formats`} cols={4}>
          {f.items.map(([title, body], index) => (
            <li key={title} className="flex flex-col overflow-hidden rounded-card bg-surface text-ink">
              <div className="relative aspect-[4/5] bg-inverse">
                <AiUgcVideo src={reel[index].src} poster={reel[index].poster} label={`Sample ${reel[index].tag.toLowerCase()} video ad`} />
                <span className="absolute left-4 top-4 rounded-full bg-black/65 px-3 py-1 text-sm font-semibold text-white backdrop-blur-sm">{reel[index].industry}</span>
              </div>
              <div className="flex flex-1 flex-col p-7 max-sm:p-6">
                <h3 className="flex items-center gap-3 font-sans text-h4 font-semibold">
                  <span className={`${tile} size-8 rounded-[8px] text-sm tabular-nums`}>{String(index + 1).padStart(2, "0")}</span>
                  {title}
                </h3>
                <p className="mt-3 text-body leading-relaxed text-ink/70">{body}</p>
              </div>
            </li>
          ))}
        </LawPpcServicesSlider>
      </Reveal>
    </Band>
  );
}

/* How it works (client's PDF, 22 Dec 2026; references: sparkugc.com/how-it-works and the dentist page's step path).
   Five steps zig-zag down the page, each a text card beside a picture of what happens in it, joined by the law firm
   page's dashed line and travelling arrow (AiUgcPath), which light each card as the scroll brings them to it. The pictures are small mock-ups made of the step's own `panel` words. */
const chip = "rounded-full border border-line bg-surface px-3 py-1.5 text-sm font-semibold";
const doc = "rounded-[14px] border border-line bg-surface p-5 shadow-[0_24px_48px_-30px_rgb(0_0_0/0.4)] max-sm:p-4";

function Still({ src, className = "" }: { src: string; className?: string }) {
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={src} alt="" loading="lazy" decoding="async" className={`object-cover ${className}`} />;
}

const stepPictures: ((panel: string[]) => ReactNode)[] = [
  // Brief: the form, filled in.
  ([url, photos, audience]) => (
    <div className={`${doc} w-full min-w-0 max-w-[400px] space-y-4`}>
      <div>
        <p className="text-sm font-semibold text-muted">{url}</p>
        <p className="mt-1.5 flex items-center gap-2 rounded-[10px] border border-line px-3 py-2 text-sm"><Link2 className="size-4 shrink-0 text-amber-deep" /><span className="truncate">yourstore.co.uk/products/glow-mask</span></p>
      </div>
      <div>
        <p className="text-sm font-semibold text-muted">{photos}</p>
        <div className="mt-1.5 grid grid-cols-4 gap-2">
          {[0, 1, 2].map((i) => <Still key={i} src={media.productPhotos[i]} className="aspect-square w-full rounded-[10px]" />)}
          <span className="flex aspect-square items-center justify-center rounded-[10px] border border-dashed border-ink/30 text-amber-deep"><Plus className="size-5" /></span>
        </div>
      </div>
      <div>
        <p className="text-sm font-semibold text-muted">{audience}</p>
        <div className="mt-1.5 flex flex-wrap gap-2">{["Skincare buyers", "25–40", "UK"].map((t) => <span key={t} className={chip}>{t}</span>)}</div>
      </div>
    </div>
  ),
  // Script & hooks: versions to approve.
  (panel) => (
    <ul className="w-full max-w-[400px] space-y-3">
      {panel.slice(0, 3).map((name, i) => (
        <li key={name} className={`${doc} flex items-center gap-4 p-4! ${["", "sm:ml-6", "sm:ml-12"][i]}`}>
          <span className={`flex size-8 shrink-0 items-center justify-center rounded-full ${i < 2 ? "bg-amber text-white" : "border border-ink/25"}`}>{i < 2 && <Check className="size-4" strokeWidth={3} />}</span>
          <span className="min-w-0">
            <span className="block text-sm font-semibold text-muted">{name}</span>
            <span className="block font-sans text-bsm font-semibold">“{page.process.hooks[i]}”</span>
          </span>
        </li>
      ))}
    </ul>
  ),
  // Avatar selection: a casting grid with one picked.
  (panel) => (
    <ul className="grid w-full max-w-[340px] grid-cols-3 gap-3">
      {panel.map((name, i) => (
        <li key={name} className={`relative overflow-hidden rounded-[12px] ${i === 0 ? "ring-3 ring-amber ring-offset-3 ring-offset-soft" : ""}`}>
          <Still src={media.avatars.images[i]} className="aspect-[4/5] w-full object-[50%_20%]" />
          {i === 0 && <span className="absolute right-2 top-2 flex size-6 items-center justify-center rounded-full bg-amber text-white"><Check className="size-3.5" strokeWidth={3} /></span>}
        </li>
      ))}
    </ul>
  ),
  // Production: the clip and its tracks.
  (panel) => (
    <div className="flex w-full max-w-[440px] items-center gap-4">
      <div className="aspect-[9/16] w-[32%] shrink-0 overflow-hidden rounded-[14px] bg-inverse"><AiUgcVideo src={reel[2].src} poster={reel[2].poster} label="" /></div>
      <div className={`${doc} relative min-w-0 flex-1 overflow-hidden`}>
        <ul className="space-y-2.5">
          {panel.map((name, i) => (
            <li key={name} className="text-sm font-semibold">
              {name}
              <span className="mt-1 block h-2.5 rounded-full bg-amber" style={{ marginLeft: `${[0, 22, 6, 0, 0][i]}%`, width: `${[92, 46, 78, 100, 100][i]}%`, opacity: [1, 0.75, 0.6, 0.45, 0.3][i] }} />
            </li>
          ))}
        </ul>
        <span className="ugc-playhead absolute inset-y-3 left-1/2 w-0.5 rounded-full bg-ink" />
      </div>
    </div>
  ),
  // Delivery: one ad in its three shapes.
  (panel) => (
    <div className="flex w-full max-w-[460px] items-end justify-center gap-3">
      {(["9/16", "1/1", "16/9"] as const).map((ratio, i) => (
        <div key={ratio} style={{ width: ["22%", "30%", "42%"][i] }}>
          <div className="overflow-hidden rounded-[10px] bg-inverse" style={{ aspectRatio: ratio }}><AiUgcVideo src={reel[0].src} poster={reel[0].poster} label="" className="object-[50%_18%]" /></div>
          <p className="mt-2 text-sm font-semibold leading-snug">{panel[i].split(" · ")[0]}<span className="block font-normal text-ink/70">{panel[i].split(" · ")[1]}</span></p>
        </div>
      ))}
    </div>
  ),
];

export function AiUgcProcess() {
  const p = page.process;
  return (
    <Band label={p.eyebrow} labelStyle="centered" id="how-it-works">
      <Reveal>
        <Intro title={p.title} accent={p.titleAccent} body={p.body} align="center" className="mx-auto" />
        <ul className="mt-8 flex flex-wrap justify-center gap-3">
          {p.timeline.replace(/\.$/, "").split(". ").map((part) => (
            <li key={part} className="flex items-center gap-2.5 rounded-[10px] border border-line px-4 py-2.5 font-sans text-body font-semibold">
              <Timer className="size-4 text-amber-deep" strokeWidth={1.75} aria-hidden />{part}
            </li>
          ))}
        </ul>
      </Reveal>
      <AiUgcPath>
        {p.steps.map((step, i) => (
          <li key={step.title} className="group/step not-first:mt-20 lg:not-first:mt-28">
            <Reveal>
              <div className="grid grid-cols-[minmax(0,1fr)] gap-5 lg:grid-cols-12">
                <div data-stop className={`group/card flex flex-col justify-center rounded-card border-2 border-line bg-surface p-10 shadow-[0_24px_60px_-36px_rgb(0_0_0/0.35)] transition-[border-color,box-shadow] duration-500 ease-out hover:border-amber group-data-on/step:border-amber group-data-on/step:shadow-[0_24px_60px_-30px_color-mix(in_srgb,var(--accent)_55%,transparent)] max-lg:p-8 max-sm:p-6 lg:col-span-7 ${i % 2 ? "lg:order-2" : ""}`}>
                  <p className="eyebrow text-amber-deep">{step.who}</p>
                  <h3 className="mt-3 flex items-center gap-4 font-sans text-h2 font-semibold leading-tight">
                    <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-inverse text-h4 text-oninverse transition-colors duration-500 ease-out group-hover/card:bg-amber group-hover/card:text-white group-data-on/step:bg-amber group-data-on/step:text-white">{i + 1}</span>{step.title}
                  </h3>
                  <p className="mt-4 text-body leading-relaxed text-ink/75">{step.body}</p>
                  <CheckList items={step.points} className="mt-6" />
                </div>
                <div data-mock aria-hidden className="flex min-h-[360px] items-center justify-center rounded-card bg-soft p-8 max-sm:min-h-0 max-sm:p-5 lg:col-span-5">{stepPictures[i](step.panel)}</div>
              </div>
            </Reveal>
          </li>
        ))}
      </AiUgcPath>
      <div className="mt-12 text-center"><Button href="/book-a-consultation" data-event={`${event}_process_click`}>{p.cta}</Button></div>
    </Band>
  );
}

/* The lines between two columns of nodes: from every height in `from` to every height in `to` (percent of the diagram),
   with a light running along them. Below 1024px the diagram stands up, so the same lines are drawn with x and y swapped. */
function Wires({ from, to, delay }: { from: number[]; to: number[]; delay: number }) {
  const d = from.flatMap((a) => to.map((b) => {
    const r = Math.sign(b - a) * 6;
    return r ? `M0 ${a}H40Q50 ${a} 50 ${a + r}V${b - r}Q50 ${b} 60 ${b}H100` : `M0 ${a}H100`;
  }));
  const lines = (className: string) => d.map((path) => <path key={path} d={path} className={className} style={{ animationDelay: `${delay}s` }} vectorEffect="non-scaling-stroke" />);
  return (
    <svg viewBox="0 0 100 100" preserveAspectRatio="none" fill="none" aria-hidden className="ugc-wires h-14 w-full lg:h-full">
      <g className="hidden lg:inline">{lines("")}{lines("ugc-wires__light")}</g>
      <g className="lg:hidden" transform="matrix(0 1 1 0 0 0)">{lines("")}{lines("ugc-wires__light")}</g>
    </svg>
  );
}

// The two marks, drawn from their owners' own shapes: they name where the ads run.
const PLATFORM_MARKS = {
  Meta: "M6.915 4.03c-1.968 0-3.683 1.28-4.871 3.113C.704 9.208 0 11.883 0 14.449c0 .706.07 1.369.21 1.973a6.624 6.624 0 0 0 .265.86 5.297 5.297 0 0 0 .371.761c.696 1.159 1.818 1.927 3.593 1.927 1.497 0 2.633-.671 3.965-2.444.76-1.012 1.144-1.626 2.663-4.32l.756-1.339.186-.325c.061.1.121.196.183.3l2.152 3.595c.724 1.21 1.665 2.556 2.47 3.314 1.046.987 1.992 1.22 3.06 1.22 1.075 0 1.876-.355 2.455-.843a3.743 3.743 0 0 0 .81-.973c.542-.939.861-2.127.861-3.745 0-2.72-.681-5.357-2.084-7.45-1.282-1.912-2.957-2.93-4.716-2.93-1.047 0-2.088.467-3.053 1.308-.652.57-1.257 1.29-1.82 2.05-.69-.875-1.335-1.547-1.958-2.056-1.182-.966-2.315-1.303-3.454-1.303zm10.16 2.053c1.147 0 2.188.758 2.992 1.999 1.132 1.748 1.647 4.195 1.647 6.4 0 1.548-.368 2.9-1.839 2.9-.58 0-1.027-.23-1.664-1.004-.496-.601-1.343-1.878-2.832-4.358l-.617-1.028a44.908 44.908 0 0 0-1.255-1.98c.07-.109.141-.224.211-.327 1.12-1.667 2.118-2.602 3.358-2.602zm-10.201.553c1.265 0 2.058.791 2.675 1.446.307.327.737.871 1.234 1.579l-1.02 1.566c-.757 1.163-1.882 3.017-2.837 4.338-1.191 1.649-1.81 1.817-2.486 1.817-.524 0-1.038-.237-1.383-.794-.263-.426-.464-1.13-.464-2.046 0-2.221.63-4.535 1.66-6.088.454-.687.964-1.226 1.533-1.533a2.264 2.264 0 0 1 1.088-.285z",
  TikTok: "M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z",
};

/* From an approved video to a live ad, right after "How it works" (client's PDF, 23 Dec 2026; reference: noovid's
   integrations section). Three approved clips run into OMH, out to Meta and TikTok, and back as results. */
export function AiUgcLaunch() {
  const l = page.launch;
  const faces = media.avatars.images.slice(0, 3);
  const node = "flex items-center justify-center rounded-card bg-oninverse text-inverse shadow-[0_18px_40px_-20px_rgb(var(--accent-rgb)/0.9)]";
  const column = "flex justify-around lg:flex-col lg:items-center"; // no gap: it would move the nodes off the lines
  return (
    <Band label={l.eyebrow} tone="dark" labelStyle="centered">
      <Reveal>
        <Intro title={l.title} accent={l.titleAccent} body={l.body} align="center" inverse accentClassName="text-amber" className="mx-auto" />
        <div data-mock aria-hidden className="ugc-glow mt-header grid grid-cols-[minmax(0,1fr)] rounded-card border border-oninverse/15 p-12 [--from:50%_0%] max-lg:mx-auto max-lg:max-w-md max-sm:p-6 lg:h-[400px] lg:grid-cols-[auto_1fr_auto_1fr_auto_1fr_auto]">
          <div className={column}>
            {faces.map((src) => (
              <span key={src} className="relative size-20 max-sm:size-16">
                <Still src={src} className="size-full rounded-full border-2 border-oninverse object-[50%_20%]" />
                <span className="absolute -bottom-0.5 -right-0.5 flex size-6 items-center justify-center rounded-full bg-amber text-white"><Check className="size-3.5" strokeWidth={3} /></span>
              </span>
            ))}
          </div>
          <Wires from={[100 / 6, 50, 500 / 6]} to={[50]} delay={0} />
          <div className={column}><span className={`${node} px-7 py-6`}><Image src="/images/logo-dark.png" alt="" width={140} height={36} className="h-auto w-[120px]" /></span></div>
          <Wires from={[50]} to={[25, 75]} delay={0.9} />
          <div className={column}>
            {(["Meta", "TikTok"] as const).map((name) => (
              <span key={name} className={`${node} w-40 gap-2.5 py-5 font-sans text-h4 font-semibold max-sm:w-[46%] max-sm:text-body`}>
                <svg viewBox="0 0 24 24" fill="currentColor" className="size-6 shrink-0"><path d={PLATFORM_MARKS[name]} /></svg>{name}
              </span>
            ))}
          </div>
          <Wires from={[25, 75]} to={[50]} delay={1.8} />
          <div className={column}>
            <div className={`${node} w-64 flex-col items-stretch! gap-3.5 p-5`}>
              <p className="font-sans text-body font-semibold">{l.results.title}</p>
              {faces.map((src, i) => (
                <div key={src} className="flex items-center gap-3">
                  <Still src={src} className="size-8 shrink-0 rounded-full object-[50%_20%]" />
                  <span className="h-2 flex-1 overflow-hidden rounded-full bg-inverse/10"><span className="ugc-bar block h-full rounded-full bg-amber" style={{ width: ["100%", "62%", "38%"][i], opacity: [1, 0.7, 0.45][i] }} /></span>
                  {i === 0 && <span className="rounded-full bg-amber px-2.5 py-0.5 text-sm font-semibold text-white">{l.results.winner}</span>}
                </div>
              ))}
            </div>
          </div>
        </div>
        <ol className="mt-10 grid gap-x-6 gap-y-8 text-center lg:grid-cols-[1fr_auto_1fr_auto_1fr]">
          {l.steps.flatMap(([title, body], i) => [
            i > 0 && <li key={`${title}-arrow`} aria-hidden className="mt-1 text-oninverse/50 max-lg:hidden"><ArrowRight className="size-5" /></li>,
            <li key={title}>
              <h3 className="font-sans text-h4 font-semibold">{title}</h3>
              <p className="mx-auto mt-2 max-w-sm text-body leading-relaxed text-oninverse/75">{body}</p>
            </li>,
          ])}
        </ol>
        <div className="mt-10 text-center"><Button href={l.cta.href} data-event={`${event}_launch_click`}>{l.cta.label}</Button></div>
      </Reveal>
    </Band>
  );
}

const industryIcons: Record<string, LucideIcon> = { sparkles: Sparkles, shirt: Shirt, cpu: Cpu, dumbbell: Dumbbell, gem: Gem, package: Package, app: AppWindow };

/* Who it is for: industry tabs over a reel of phone-shaped clips (client's PDF; reference: billo.app). */
export function AiUgcIndustries() {
  const s = page.industries;
  return (
    <section id="industries" suppressHydrationWarning className="overflow-x-clip bg-inverse text-oninverse">
      <div className="section-md">
        <div className="container-omh text-center">
          <Eyebrow light>{s.eyebrow}</Eyebrow>
          <Intro title={s.title} accent={s.titleAccent} body={s.body} align="center" inverse accentClassName="text-amber" className="mx-auto mt-label" />
        </div>
        <AiUgcIndustryReel
          groups={s.items.map((item) => {
            const Icon = industryIcons[item.icon];
            return { name: item.name, clips: item.clips, icon: <Icon className="size-4 shrink-0" strokeWidth={1.75} aria-hidden /> };
          })}
        />
      </div>
    </section>
  );
}

/* One placement on the canvas: a phone with the app drawn round the clip. A mock-up, so it is hidden from screen readers;
   the words about each placement are in the panel under the canvas. */
type Placement = (typeof page.platforms.placements)[number];

function PlacementPhone({ item, hook }: { item: Placement; hook: string }) {
  const status = <span className="flex items-center justify-between px-5 pt-3 text-xs font-semibold">9:41<span className="flex items-center gap-1"><Signal className="size-3" /><Wifi className="size-3" /><BatteryFull className="size-4" /></span></span>;
  const island = <span className="absolute left-1/2 top-2.5 z-10 h-5 w-20 -translate-x-1/2 rounded-full bg-black" />;
  const frame = "relative flex h-[560px] w-[270px] flex-col overflow-hidden rounded-[42px] border-[7px] border-black shadow-[0_30px_60px_-30px_rgb(0_0_0/0.6)]";
  const video = <AiUgcVideo {...item.clip} label="" />;

  if (item.screen === "full") {
    return (
      <div className={`${frame} bg-black text-white`}>
        {island}
        <div className="absolute inset-0">{video}</div>
        <div className="absolute inset-0 bg-linear-to-b from-black/45 via-transparent via-35% to-black/80" />
        <div className="relative flex flex-1 flex-col">
          {status}
          <p className="mt-4 text-center text-sm font-semibold">{item.bar}</p>
          <div className="mt-auto flex items-end gap-3 px-4 pb-4">
            <div className="min-w-0 flex-1">
              <p className="font-semibold leading-tight">@yourbrand</p>
              <p className="text-xs text-white/80">Sponsored</p>
              <p className="mt-1.5 text-sm leading-snug">“{hook}”</p>
              <p className="mt-3 flex items-center justify-between rounded-[8px] bg-amber px-3 py-2 text-sm font-semibold">{item.button}<ArrowRight className="size-3.5" /></p>
            </div>
            <span className="flex flex-col gap-5 pb-1"><Heart className="size-6" /><MessageCircle className="size-6" /><Bookmark className="size-6" /><Send className="size-6" /></span>
          </div>
          <span className="flex justify-around bg-black py-3.5"><House className="size-5" /><Search className="size-5" /><Plus className="size-5" /><MessageCircle className="size-5" /><UserRound className="size-5" /></span>
        </div>
      </div>
    );
  }

  const search = item.bar === "Search";
  const lines = (widths: string[]) => widths.map((w) => <span key={w} className="mt-2 block h-2 rounded-full bg-ink/15" style={{ width: w }} />);
  return (
    <div className={`${frame} bg-surface text-ink`}>
      {island}
      {status}
      <div className="flex items-center gap-2.5 px-4 pb-3 pt-4">
        {search ? (
          <span className="flex flex-1 items-center gap-2 rounded-full border border-line px-3 py-2 text-sm text-muted"><Search className="size-4" />Search</span>
        ) : (
          <><Menu className="size-5" /><span className="flex-1 font-sans font-semibold">{item.bar}</span><Search className="size-5" />{item.screen === "store" ? <ShoppingBag className="size-5" /> : <MessageCircle className="size-5" />}</>
        )}
      </div>
      {item.screen === "store" ? null : (
        <div className="flex items-center gap-2.5 px-4 pb-3">
          <span className="flex size-9 items-center justify-center rounded-full bg-amber text-white"><Sparkles className="size-4" /></span>
          <span className="text-sm font-semibold leading-tight">Your brand<span className="block text-xs font-normal text-muted">Sponsored</span></span>
        </div>
      )}
      <div className="w-full shrink-0 overflow-hidden bg-black" style={{ aspectRatio: item.ratio }}>{video}</div>
      {item.screen === "feed" ? (
        <p className="flex items-center justify-between px-4 pt-3 font-sans text-sm font-semibold">Your product<span className="rounded-[8px] bg-amber px-3 py-1.5 text-white">{item.button}</span></p>
      ) : (
        <div className="px-4 pt-3.5">
          <p className="font-sans text-sm font-semibold">Your product</p>
          {lines(item.screen === "shop" ? ["94%", "70%", "46%"] : ["80%"])}
          <p className="mt-4 rounded-[8px] bg-amber py-2.5 text-center text-sm font-semibold text-white">{item.button}</p>
        </div>
      )}
      {item.screen === "feed" && <span className="mt-auto flex justify-around px-4 pb-4 pt-2 text-muted"><ThumbsUp className="size-5" /><MessageCircle className="size-5" /><Send className="size-5" /></span>}
      {item.screen === "shop" && (
        <div className="grid grid-cols-2 gap-3 px-4 pt-5">{["55%", "65%"].map((w) => <span key={w}><span className="block aspect-square rounded-[10px] bg-ink/8" />{lines([w])}</span>)}</div>
      )}
    </div>
  );
}

/* Where it runs: every placement on one canvas you can drag and zoom (client's PDF, 23 Dec 2026; reference: vibiz's
   "Every ad, on one canvas"). */
export function AiUgcPlatforms() {
  const p = page.platforms;
  return (
    <Band label={p.eyebrow} tone="white" labelStyle="centered">
      <Reveal>
        <Intro title={p.title} accent={p.titleAccent} body={p.body} align="center" className="mx-auto" />
        <AiUgcCanvas
          label="Ad placements"
          {...p.canvas}
          items={p.placements.map((item, i) => ({
            name: item.name,
            phone: <PlacementPhone item={item} hook={page.process.hooks[i % 3]} />,
            panel: (
              <>
                <p className="mx-auto max-w-3xl text-lead leading-relaxed text-ink/75">{item.body}</p>
                <ul className="mt-4 flex flex-wrap justify-center gap-2">{item.chips.map((t) => <li key={t} className={chip}>{t}</li>)}</ul>
              </>
            ),
          }))}
        />
      </Reveal>
    </Band>
  );
}

/* Three ways we help you sell (client's PDF, 23 Dec 2026): it replaced the table comparing us with other agencies. */
export function AiUgcWays() {
  const w = page.ways;
  return (
    <Band label={w.eyebrow} tone="dark" labelStyle="centered">
      <Reveal>
        <Intro title={w.title} accent={w.titleAccent} align="center" inverse accentClassName="text-amber" className="mx-auto" />
        <ul className="ugc-stagger mt-header grid gap-grid lg:grid-cols-3">
          {w.cards.map(([title, points], i) => (
            <li key={title} className="ugc-glow rounded-card border border-oninverse/15 p-card-lg" style={{ "--from": ["0% 0%", "50% 0%", "100% 0%"][i] } as CSSProperties}>
              <h3 className="font-sans text-h3 font-semibold">{title}</h3>
              <ul className="mt-6 grid gap-3.5">
                {points.map((point) => (
                  <li key={point} className="flex gap-3.5 text-body leading-relaxed text-oninverse/80"><span className="mt-[0.65em] size-2 shrink-0 rounded-full bg-amber" aria-hidden />{point}</li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </Reveal>
    </Band>
  );
}

/* AI or a human creator: the draft's own table, back on the page in the shape of the client's PDF (creatify.ai). */
export function AiUgcComparison() {
  const c = page.comparison;
  return (
    <Band label={c.eyebrow} tone="white" labelStyle={L}>
      <Reveal>
        <Split ratio="5/7" gap={12} align="center">
          <div>
            <Intro title={c.title} accent={c.titleAccent} body={c.body} />
            <div className="mt-7"><TextLink href="/book-a-consultation" data-event={`${event}_comparison_click`}>Book a call</TextLink></div>
          </div>
          <div className="overflow-hidden rounded-card border-[6px] border-soft">
            <table className="w-full table-fixed border-collapse text-center text-body leading-snug max-sm:text-bsm">
              <caption className="sr-only">{c.title}</caption>
              <thead>
                <tr className="font-sans max-sm:text-sm">
                  <td className="w-[28%] max-sm:w-[34%]" />
                  <th scope="col" className="bg-inverse px-3 py-5 font-semibold text-oninverse max-sm:px-1.5">{c.columns[2]}</th>
                  <th scope="col" className="px-3 py-5 font-semibold max-sm:px-1.5">{c.columns[1]}</th>
                </tr>
              </thead>
              <tbody>
                {c.rows.map(([label, theirs, ours]) => (
                  <tr key={label} className="border-t border-line">
                    <th scope="row" className="px-5 py-4 text-left font-semibold max-sm:px-2.5">{label}</th>
                    <td className="bg-soft px-3 py-4 font-semibold">{ours}</td>
                    <td className="px-3 py-4 text-ink/70">{theirs}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Split>
      </Reveal>
    </Band>
  );
}

/* "Is AI UGC allowed in ads?" (client's PDF) on black: the two rules, then what is covered, beside a clip wearing its
   AI labels. */
export function AiUgcCompliance() {
  const c = page.compliance;
  return (
    <Band label={c.eyebrow} tone="dark" labelStyle={L}>
      <Reveal>
        <Split ratio="7/5" gap={10} align="center">
          <div>
            <Intro title={c.title} accent={c.titleAccent} body={c.body} inverse accentClassName="text-amber" />
            <ol className="ugc-stagger mt-8 grid gap-5 sm:grid-cols-2">
              {c.rules.map(([title, body], i) => (
                <li key={title} className="rounded-card border border-oninverse/15 bg-oninverse/[0.06] p-6">
                  <span className="flex size-9 items-center justify-center rounded-full bg-amber font-sans text-base font-semibold text-white" aria-hidden>{i + 1}</span>
                  <h3 className="mt-4 font-sans text-h4 font-semibold">{title}</h3>
                  <p className="mt-2 text-body leading-relaxed text-oninverse/80">{body}</p>
                </li>
              ))}
            </ol>
            <CheckList items={c.points} inverse cols={2} className="mt-8" />
          </div>
          <div className="relative mx-auto w-full max-w-[300px]">
            <Clip index={0} hd chip={false} className="rounded-card border border-oninverse/15" />
            <span className="ugc-float absolute left-4 top-4 flex items-center gap-1.5 rounded-full bg-white px-3 py-1.5 font-sans text-sm font-semibold text-black shadow-lg"><Sparkles className="size-3.5" aria-hidden />AI spokesperson</span>
            <span className="ugc-float absolute -right-6 bottom-10 flex items-center gap-2 rounded-full bg-amber px-4 py-2 font-sans text-sm font-semibold text-white shadow-lg max-sm:right-2" style={{ animationDelay: "-3s" }}><ShieldCheck className="size-4" aria-hidden />Disclosure built in</span>
          </div>
        </Split>
      </Reveal>
    </Band>
  );
}

export function AiUgcTestimonials() {
  return <SiteTestimonials eventPrefix={event} labelStyle={L} />;
}

export function AiUgcFAQ() {
  const f = page.faq;
  return <ServiceFaqSection label={f.eyebrow} title={f.title} titleAccent={f.titleAccent} items={f.items} group="ai-ugc-faq" labelStyle={L} />;
}

export function AiUgcFinalCTA() {
  const f = page.final;
  return <FinalCta title={f.title} titleAccent={f.titleAccent} />;
}

/* Last section before the footer (client's PDF, 23 Dec 2026): the avatar pictures that follow the mouse, now behind the
   free-video offer. */
export function AiUgcFreeVideo() {
  const a = media.avatars;
  return (
    <section suppressHydrationWarning className="bg-surface">
      <AiUgcTrail images={a.images}>
        <div className="container-omh flex min-h-[720px] flex-col items-center justify-center py-20 text-center">
          <div className="ugc-halo px-20 py-12 max-md:-mx-12 max-md:px-12 max-md:py-6">
            {/* The chip's tint is see-through; the solid ground keeps it readable over the pictures. */}
            <span className="inline-block rounded-full bg-surface"><Eyebrow as="span">{a.eyebrow}</Eyebrow></span>
            <h2 className="mt-6 font-sans text-h1 font-semibold">
              {a.title}{" "}
              <span className="mt-2 block w-fit rounded-[10px] bg-inverse px-5 pb-2.5 pt-1.5 text-oninverse max-sm:px-4 mx-auto">{a.titleAccent}</span>
            </h2>
            <p className="mx-auto mt-6 max-w-xl text-lead leading-relaxed text-ink/80">{a.body}</p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5 max-sm:flex-col max-sm:items-stretch">
              <Button href={a.primary.href} data-event={`${event}_free_video_click`}>{a.primary.label}</Button>
              <Button href={a.secondary.href} variant="secondary" className="bg-surface!" data-event={`${event}_free_video_question_click`}>{a.secondary.label}</Button>
            </div>
          </div>
        </div>
      </AiUgcTrail>
    </section>
  );
}

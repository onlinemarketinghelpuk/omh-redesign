import { Fragment, type CSSProperties, type ReactNode } from "react";
import Image from "@/components/ui/SiteImage";
import {
  AppWindow, ArrowRight, CalendarX2, Check, Clapperboard, ClipboardList, Cpu, Dumbbell, Gem, LayoutGrid, Link2, MicVocal, Package, PenLine, Plus, ReceiptText, Send, Shirt, Sparkles, TriangleAlert, Trophy, UserCheck,
  type LucideIcon,
} from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { PlacementPhone, SHORTS_MARK } from "@/components/services/AiUgcPhones";
import { AiUgcCanvas, AiUgcGlow, AiUgcIndustryReel, AiUgcShowcaseVideo, AiUgcSteps, AiUgcTrail, AiUgcVideo } from "@/components/services/AiUgcVideo";
import { ServiceBand as Band } from "@/components/services/ServiceBand";
import { ServiceFaqSection } from "@/components/services/ServiceFaqSection";
import { ServiceSectionIntro as Intro } from "@/components/services/ServicePrimitives";
import { SiteTestimonials } from "@/components/Testimonials";
import { Button } from "@/components/ui/Button";
import { Eyebrow, OrbitMark } from "@/components/ui/Eyebrow";
import { LawPpcTrustStrip } from "@/components/services/LawFirmPpcSections";
import { Split } from "@/components/ui/Split";
import { aiUgcMedia as media, aiUgcVideoAds as page } from "@/lib/content/ai-ugc-video-ads";
import { Heading } from "@/components/ui/Heading";

/* /ai-ugc-video-ads. Rebuilt section by section with the client in Dec 2026; the last pass is their "AI ugc draft V2" PDF
   (23 Dec 2026), and the page before it is at /ai-ugc-video-ads-oldv1. The client asked for the look of /law-firm-ppc:
   every section is a ServiceBand on white or black only, turn and turn about, headings are the shared intro (44px), cards
   are rounded-card with a hairline and icons sit in small tinted tiles. The section ideas come from their reference
   sites, named above each one. Motion is in globals.css (.ugc-*). The footage is stand-in stock: see `reel` in
   lib/content/ai-ugc-video-ads.ts. */

const event = "ai_ugc";
const reel = page.reel;
const L = "dot" as const;

// The platforms' marks, drawn from their owners' own shapes: they name where the ads run.
const PLATFORM_MARKS = {
  Meta: "M6.915 4.03c-1.968 0-3.683 1.28-4.871 3.113C.704 9.208 0 11.883 0 14.449c0 .706.07 1.369.21 1.973a6.624 6.624 0 0 0 .265.86 5.297 5.297 0 0 0 .371.761c.696 1.159 1.818 1.927 3.593 1.927 1.497 0 2.633-.671 3.965-2.444.76-1.012 1.144-1.626 2.663-4.32l.756-1.339.186-.325c.061.1.121.196.183.3l2.152 3.595c.724 1.21 1.665 2.556 2.47 3.314 1.046.987 1.992 1.22 3.06 1.22 1.075 0 1.876-.355 2.455-.843a3.743 3.743 0 0 0 .81-.973c.542-.939.861-2.127.861-3.745 0-2.72-.681-5.357-2.084-7.45-1.282-1.912-2.957-2.93-4.716-2.93-1.047 0-2.088.467-3.053 1.308-.652.57-1.257 1.29-1.82 2.05-.69-.875-1.335-1.547-1.958-2.056-1.182-.966-2.315-1.303-3.454-1.303zm10.16 2.053c1.147 0 2.188.758 2.992 1.999 1.132 1.748 1.647 4.195 1.647 6.4 0 1.548-.368 2.9-1.839 2.9-.58 0-1.027-.23-1.664-1.004-.496-.601-1.343-1.878-2.832-4.358l-.617-1.028a44.908 44.908 0 0 0-1.255-1.98c.07-.109.141-.224.211-.327 1.12-1.667 2.118-2.602 3.358-2.602zm-10.201.553c1.265 0 2.058.791 2.675 1.446.307.327.737.871 1.234 1.579l-1.02 1.566c-.757 1.163-1.882 3.017-2.837 4.338-1.191 1.649-1.81 1.817-2.486 1.817-.524 0-1.038-.237-1.383-.794-.263-.426-.464-1.13-.464-2.046 0-2.221.63-4.535 1.66-6.088.454-.687.964-1.226 1.533-1.533a2.264 2.264 0 0 1 1.088-.285z",
  TikTok: "M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z",
  Shorts: SHORTS_MARK,
};

/* Hero: words over a wall of silent clips, as on yulivanai.com (client, 22 Dec 2026). The wall is never narrower than
   1200px, so phones see the middle of it at a readable size; clips cut off by the hero never load.
   Above the title, "Experts in" and the platforms' marks, as on billo.app (client, 23 Dec 2026), small and on glossy
   glass like the trust strip (.ugc-glass; client, 27 Dec 2026).
   The title's last words change one by one, as on convrt.studio (client, 23 Dec 2026).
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
                    <AiUgcVideo {...clip} label="" className="object-[50%_30%]" hero />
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
          <p className="mx-auto flex w-fit items-center justify-center gap-x-3.5 whitespace-nowrap ugc-glass rounded-full px-4 py-2 font-sans text-sm font-semibold max-sm:gap-x-2.5 max-sm:px-3 max-[359px]:text-xs">
            <span className="font-normal text-ink/90">{h.expertsIn}</span>
            {h.platforms.map((name) => <span key={name} className="inline-flex items-center gap-1.5"><PlatformLogo name={name} />{name}</span>)}
          </p>
          <Heading as="h1" className="mx-auto mt-6 max-w-4xl" title={<>{h.title[0]}{" "}
            <span className="sm:block">
              {h.title[1]}{" "}
              <span className="text-amber-deep motion-safe:sr-only">{h.titleWords.map((word, i) => <Fragment key={word}>{i > 0 && ", "}<span className="whitespace-nowrap">{word}</span></Fragment>)}</span>
              <span className="text-amber-deep max-sm:block motion-reduce:hidden" aria-hidden>
                <span className="ugc-words">{h.titleWords.map((word, i) => <span key={word} data-word={word} style={{ "--i": i } as CSSProperties} />)}</span>
              </span>
            </span></>} />
          <p className="mx-auto mt-6 max-w-3xl text-lead leading-relaxed text-ink/90">{h.body}</p>
          <div className="mt-9 flex flex-wrap items-center justify-center gap-3.5 max-sm:flex-col max-sm:items-stretch">
            <Button href={h.primary.href} data-event={`${event}_hero_cta_click`}>{h.primary.label}</Button>
            <Button href={h.secondary.href} variant="secondary" data-event={`${event}_explore_videos_click`}>{h.secondary.label}</Button>
          </div>
          {/* The law firm page's trust strip (client, 22 Dec 2026), both rows centred here (client, 23 Dec 2026). */}
          <LawPpcTrustStrip className="ugc-glass mx-auto mt-10 max-w-3xl text-left [&>div]:justify-center [&>div>span:last-child]:justify-center max-sm:[&>div>span:last-child>*]:w-22! [&>ul]:flex [&>ul]:justify-center [&>ul]:gap-x-12 max-sm:[&>ul]:mx-auto max-sm:[&>ul]:w-fit max-sm:[&>ul]:flex-col" />
        </div></div></div>
      </div>
    </section>
  );
}

/* Service video: one film in a frame, straight after the hero (client, 22 and 23 Dec 2026; reference:
   higgsfield.ai/marketing-studio-intro). It starts small and grows to full width as it scrolls up the screen, as there
   (.ugc-grow in globals.css). */
export function AiUgcShowcase() {
  const s = media.showcase;
  return (
    <Band label={s.eyebrow} tone="dark" labelStyle="centered">
      <div className="ugc-grow"><AiUgcShowcaseVideo clip={s.clip} label={s.label} /></div>
    </Band>
  );
}

/* The creator problem: the client's copy beside the client's picture, with everything that is piling up on her floating round
   it (28 Dec 2026). All fifteen of the client's SVGs as they came looked a mess, four alerts too calm: so two layers. In front
   the alerts, one card shape in the site's own type, red where it is urgent; behind them the papers and videos, tilted and
   out of focus. Sizes are in em of --u (globals.css), so the crowd shrinks with the picture. None is over her face. */
const alertMark = "size-[2.5em] shrink-0";
const alertTile = `${alertMark} flex items-center justify-center rounded-full text-white`;
const ALERT_ICONS: Record<string, ReactNode> = {
  facebook: <svg viewBox="0 0 24 24" className={alertMark}><circle cx="12" cy="12" r="12" fill="#1877f2" /><path fill="#fff" d="M16.67 15.47 17.2 12h-3.33V9.75c0-.95.47-1.87 1.96-1.87h1.51V4.93s-1.37-.24-2.68-.24c-2.74 0-4.53 1.66-4.53 4.67V12H7.08v3.47h3.05v8.38a12.1 12.1 0 0 0 3.74 0v-8.38z" /></svg>,
  slack: <svg viewBox="-4 -4 32 32" className={alertMark}>
    <path fill="#e01e5a" d="M5.042 15.165a2.528 2.528 0 0 1-2.52 2.523A2.528 2.528 0 0 1 0 15.165a2.527 2.527 0 0 1 2.522-2.52h2.52v2.52zM6.313 15.165a2.527 2.527 0 0 1 2.521-2.52 2.527 2.527 0 0 1 2.521 2.52v6.313A2.528 2.528 0 0 1 8.834 24a2.528 2.528 0 0 1-2.521-2.522v-6.313z" />
    <path fill="#36c5f0" d="M8.834 5.042a2.528 2.528 0 0 1-2.521-2.52A2.528 2.528 0 0 1 8.834 0a2.528 2.528 0 0 1 2.521 2.522v2.52H8.834zM8.834 6.313a2.528 2.528 0 0 1 2.521 2.521 2.528 2.528 0 0 1-2.521 2.521H2.522A2.528 2.528 0 0 1 0 8.834a2.528 2.528 0 0 1 2.522-2.521h6.312z" />
    <path fill="#2eb67d" d="M18.956 8.834a2.528 2.528 0 0 1 2.522-2.521A2.528 2.528 0 0 1 24 8.834a2.528 2.528 0 0 1-2.522 2.521h-2.522V8.834zM17.688 8.834a2.528 2.528 0 0 1-2.523 2.521 2.527 2.527 0 0 1-2.52-2.521V2.522A2.527 2.527 0 0 1 15.165 0a2.528 2.528 0 0 1 2.523 2.522v6.312z" />
    <path fill="#ecb22e" d="M15.165 18.956a2.528 2.528 0 0 1 2.523 2.522A2.528 2.528 0 0 1 15.165 24a2.527 2.527 0 0 1-2.52-2.522v-2.522h2.52zM15.165 17.688a2.527 2.527 0 0 1-2.52-2.523 2.526 2.526 0 0 1 2.52-2.52h6.313A2.527 2.527 0 0 1 24 15.165a2.528 2.528 0 0 1-2.522 2.523h-6.313z" />
  </svg>,
  gmail: <svg viewBox="-7 -10 60 60" className={alertMark} fill="none" strokeWidth="6.5" strokeLinecap="round" strokeLinejoin="round"><path stroke="#ea4335" d="M5 9l18 13L41 9" /><path stroke="#4285f4" d="M5 32V9" /><path stroke="#34a853" d="M41 32V9" /><path stroke="#fbbc05" d="M41 9l-7 5" /></svg>,
  tiktok: <span className={`${alertTile} bg-inverse`}><svg viewBox="0 0 24 24" className="size-[1.25em]" fill="currentColor"><path d={PLATFORM_MARKS.TikTok} /></svg></span>,
  saas: <span className={`${alertTile} bg-amber`}><AppWindow className="size-[1.25em]" strokeWidth={1.75} /></span>,
  overdue: <span className={`${alertTile} bg-error`}><CalendarX2 className="size-[1.25em]" strokeWidth={1.75} /></span>,
  reminder: <span className={`${alertTile} bg-error`}><TriangleAlert className="size-[1.25em]" strokeWidth={1.75} /></span>,
  invoice: <span className={`${alertTile} bg-error`}><ReceiptText className="size-[1.25em]" strokeWidth={1.75} /></span>,
};
// Each piece bobs at its own speed, already under way, so no two move together.
const bob = (i: number) => ({ animationDuration: `${4.5 + ((i * 7) % 5) * 0.6}s`, animationDelay: `${-i * 1.3}s` });
const bold = (text: string) => text.split("**").map((part, i) => (i % 2 ? <strong key={i} className="font-semibold text-ink">{part}</strong> : part));

export function AiUgcProblems() {
  const p = page.problems;
  return (
    <Band label={p.eyebrow} labelStyle="none">
      <Reveal>
        <Split ratio="5/7" align="center" gap={12}>
          <div>
            <Eyebrow>{p.eyebrow}</Eyebrow>
            <Intro title={p.title} accent={p.titleAccent} />
            <div className="mt-6 grid gap-5 text-lead leading-relaxed text-ink/75">
              {p.body.map((text) => <p key={text}>{bold(text)}</p>)}
            </div>
          </div>

          <div className="ugc-desk relative">
            <Image src={p.image.src} alt={p.image.alt} width={2304} height={1728} sizes="(min-width: 1024px) 58vw, (min-width: 640px) 100vw, 150vw" className="aspect-[4/3] w-full rounded-card object-cover object-[56%_50%] max-sm:aspect-[4/5]" />
            <span aria-hidden className="ugc-desk__shade absolute inset-0 rounded-card" />
            <ul aria-hidden className="max-sm:hidden">
              {p.behind.map(({ file, at, w, tilt }, i) => (
                <li key={file} className="absolute blur-[1.5px] brightness-[0.72]" style={{ inset: at, width: `${w}%`, rotate: `${tilt}deg` }}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={`/images/ai-ugc/floating/${file}.svg`} alt="" loading="lazy" decoding="async" className="ugc-float w-full" style={bob(i + 3)} />
                </li>
              ))}
            </ul>
            <ul aria-hidden className="ugc-stagger">
              {p.alerts.map(({ icon, title, text, at, phone, size, urgent, count }, i) => (
                <li key={title} className="ugc-alert absolute" style={{ "--at": at, "--phone": phone, "--size": size } as CSSProperties}>
                  <div className="ugc-float" style={bob(i)}>
                    <div className={`relative flex items-center gap-[0.75em] rounded-[0.9em] bg-oninverse py-[0.7em] pl-[0.75em] pr-[1.2em] text-inverse shadow-[0_1.2em_2.6em_-0.9em_rgb(0_0_0/0.7)] ${urgent ? "ugc-buzz" : ""}`} style={{ animationDelay: `${i * 0.9}s` }}>
                      {ALERT_ICONS[icon]}
                      <span className="whitespace-nowrap leading-snug"><span className={`block font-sans text-[1.06em] font-semibold ${urgent ? "text-error" : ""}`}>{title}</span><span className="block text-[0.9em] text-inverse/75">{text}</span></span>
                      {count && <span className="absolute -right-[0.55em] -top-[0.55em] flex size-[1.55em] items-center justify-center rounded-full bg-error text-[0.85em] font-semibold text-white">{count}</span>}
                    </div>
                  </div>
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
   with a ghost number. Only the button is a link: the client had the card link and its corner arrow removed (23 Dec
   2026). The line under the title sits on the right from 1024px because the client's brief says so. */
const OFFER_CARD_ICONS: Record<string, LucideIcon> = { ads: Clapperboard, app: AppWindow, presenter: MicVocal, social: LayoutGrid };
const glowFrom = (x: string, y = "0%") => ({ "--from-x": x, "--from-y": y }) as CSSProperties;
const GLOW_FROM = [glowFrom("0%"), glowFrom("100%"), glowFrom("0%", "100%"), glowFrom("100%", "100%")];

export function AiUgcOffer() {
  const o = page.offer;
  return (
    <Band label={o.eyebrow} tone="white" labelStyle={L} id="services">
      <Reveal>
        <Intro title={o.title} accent={o.titleAccent} />
        <AiUgcGlow><ul className="ugc-stagger mt-header grid gap-grid md:grid-cols-2">
          {o.cards.map((card, i) => {
            const Icon = OFFER_CARD_ICONS[card.icon];
            return (
              <li key={card.title}>
                <div className="ugc-glow relative flex h-full flex-col overflow-hidden rounded-card border border-oninverse/15 bg-inverse p-card-lg text-oninverse" style={GLOW_FROM[i]}>
                  <span className="pointer-events-none absolute -bottom-5 right-5 select-none font-sans text-9xl font-bold leading-none text-oninverse/[0.08]" aria-hidden>0{i + 1}</span>
                  <span className="flex size-14 items-center justify-center rounded-card bg-amber text-white" aria-hidden><Icon className="size-6" strokeWidth={1.75} /></span>
                  <h3 className="mt-7 font-sans text-h3 font-semibold">{card.title}</h3>
                  <span className="mt-3 block max-w-lg text-body leading-relaxed text-oninverse/75">{card.body}</span>
                  <span className="mt-5 flex flex-wrap gap-2">{card.tags.map((t) => <span key={t} className="rounded-full border border-oninverse/20 bg-oninverse/[0.07] px-3 py-1 text-sm font-semibold text-oninverse/90">{t}</span>)}</span>
                  <div className="relative mt-auto pt-9"><Button href={card.href} variant="secondary" data-event={`${event}_offer_${card.icon}_card_click`}>{card.cta}</Button></div>
                </div>
              </li>
            );
          })}
        </ul></AiUgcGlow>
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

/* How we work: the client's own five steps, in the panels of the law firm page's "Call scenarios" (28 Dec 2026; it was a
   zig-zag path). Beside the words, a picture of what happens in the step: a small mock-up made of its own `panel` words. */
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
  // Research + hook scripting: versions to compare.
  (panel) => (
    <ul className="w-full max-w-[400px] space-y-3">
      {panel.map((name, i) => (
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
  // Your decision: a script approved, and a casting grid with one picked.
  ([script, approved]) => (
    <div className="w-full max-w-[340px] space-y-4">
      <p className={`${doc} flex items-center gap-3 p-4! text-sm font-semibold`}>
        <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-amber text-white"><Check className="size-3.5" strokeWidth={3} /></span>
        <span className="flex-1">{script}</span><span className="text-muted">{approved}</span>
      </p>
      <ul className="grid grid-cols-3 gap-3">
        {media.avatars.images.slice(0, 6).map((src, i) => (
          <li key={src} className={`relative overflow-hidden rounded-[12px] ${i === 0 ? "ring-3 ring-amber ring-offset-3 ring-offset-soft" : ""}`}>
            <Still src={src} className="aspect-[4/5] w-full object-[50%_20%]" />
            {i === 0 && <span className="absolute right-2 top-2 flex size-6 items-center justify-center rounded-full bg-amber text-white"><Check className="size-3.5" strokeWidth={3} /></span>}
          </li>
        ))}
      </ul>
    </div>
  ),
  // Editing & production: the clip and its tracks.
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
  // Review + publish: one ad in its three shapes.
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

const STEP_ICONS = [ClipboardList, PenLine, UserCheck, Clapperboard, Send];
const STEP_STILLS = [media.productPhotos[2], reel[3].poster, media.avatars.images[0], reel[2].poster, reel[7].poster];

export function AiUgcProcess() {
  const p = page.process;
  return (
    <Band label={p.eyebrow} labelStyle="centered" id="how-it-works">
      <Reveal>
        <Intro title={p.title} accent={p.titleAccent} accentClassName="text-amber-deep sm:whitespace-nowrap" body={p.body} align="center" className="mx-auto" />
        <AiUgcSteps
          steps={p.steps.map((step, i) => {
            const Icon = STEP_ICONS[i];
            return { ...step, still: STEP_STILLS[i], icon: <Icon className="size-5" strokeWidth={1.75} />, picture: stepPictures[i](step.panel) };
          })}
        />
        <div className="mt-10 text-center"><Button href="/book-a-consultation" data-event={`${event}_process_click`}>{p.cta}</Button></div>
      </Reveal>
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

// The same marks in their owners' colours, for the black hero.
function PlatformLogo({ name }: { name: keyof typeof PLATFORM_MARKS }) {
  const d = PLATFORM_MARKS[name];
  return (
    <svg viewBox="0 0 24 24" className="size-4 shrink-0 overflow-visible" aria-hidden>
      {name === "Meta" && <path d={d} fill="#0081fb" />}
      {name === "TikTok" && <><path d={d} fill="#25f4ee" transform="translate(-1 -1)" /><path d={d} fill="#fe2c55" transform="translate(1 1)" /><path d={d} fill="#fff" /></>}
      {name === "Shorts" && <><path d="M9 8h7v8H9z" fill="#fff" /><path d={d} fill="#f03" /></>}
    </svg>
  );
}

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
        <AiUgcGlow><div data-mock aria-hidden className="ugc-glow mt-header grid grid-cols-[minmax(0,1fr)] rounded-card border border-oninverse/15 p-12 [--from-x:50%] max-lg:mx-auto max-lg:max-w-md max-sm:p-6 lg:h-[400px] lg:grid-cols-[auto_1fr_auto_1fr_auto_1fr_auto]">
          <div className={column}>
            {faces.map((src) => (
              <span key={src} className="relative size-20 max-sm:size-16">
                <Still src={src} className="size-full rounded-full border-2 border-oninverse object-[50%_20%]" />
                <span className="absolute -bottom-0.5 -right-0.5 flex size-6 items-center justify-center rounded-full bg-amber text-white"><Check className="size-3.5" strokeWidth={3} /></span>
              </span>
            ))}
          </div>
          <Wires from={[100 / 6, 50, 500 / 6]} to={[50]} delay={0} />
          <div className={column}><span className={`${node} px-7 py-6`}><Image src="/images/logo-dark.webp" alt="" width={140} height={36} className="h-auto w-[120px]" /></span></div>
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
            {/* Read top to bottom: which ad sold most, and that ad three times over in the next batch. Every bar has the same
                track (the old "Winner" pill shortened the winner's, so it looked like the loser; client, 28 Dec 2026). */}
            <div className={`${node} w-64 flex-col items-stretch! gap-2.5 p-5`}>
              <p className="flex items-baseline justify-between font-sans text-body font-semibold">{l.results.title}<span className="text-sm font-normal text-inverse/70">{l.results.measure}</span></p>
              {faces.map((src, i) => (
                <div key={src} className={`-mx-2 flex items-center gap-3 rounded-[10px] px-2 ${i === 0 ? "bg-amber/[0.12] py-2.5" : "py-0.5"}`}>
                  <Still src={src} className={`shrink-0 rounded-full object-[50%_20%] ${i === 0 ? "size-10" : "size-8 mx-1 opacity-60"}`} />
                  <span className="grow">
                    {i === 0 && <span className="mb-1.5 flex items-center gap-1.5 text-sm font-semibold leading-none text-amber"><Trophy className="size-3.5" strokeWidth={2.25} />{l.results.winner}</span>}
                    <span className="block h-2 overflow-hidden rounded-full bg-inverse/10"><span className={`ugc-bar block h-full rounded-full ${i === 0 ? "bg-amber" : "bg-inverse/30"}`} style={{ width: ["100%", "45%", "25%"][i] }} /></span>
                  </span>
                </div>
              ))}
              <p className="mt-1 flex items-center justify-between border-t border-inverse/15 pt-3.5 font-sans text-body font-semibold">
                {l.results.next}
                <span className="flex items-center"><ArrowRight className="mr-2.5 size-4 text-amber" />{[0, 1, 2].map((i) => <Still key={i} src={faces[0]} className="-ml-1.5 size-8 rounded-full border-2 border-oninverse object-[50%_20%]" />)}</span>
              </p>
            </div>
          </div>
        </div></AiUgcGlow>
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

/* Where it runs: ten ads on vibiz's canvas, sliding without end (client, 27 Dec 2026). The phones are pictures, so screen
   readers get the list of placements instead. */
export function AiUgcPlatforms() {
  const p = page.platforms;
  return (
    <Band label={p.eyebrow} tone="white" labelStyle="centered" id="platforms">
      <Reveal>
        <Intro title={p.title} accent={p.titleAccent} body={p.body} align="center" className="mx-auto" />
        <ul className="sr-only">{p.placements.map((item) => <li key={item.name}>{item.name}</li>)}</ul>
        <AiUgcCanvas {...p.canvas} items={p.placements.map((item) => ({ tag: item.tag, phone: <PlacementPhone item={item} /> }))} />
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
        <AiUgcGlow><ul className="ugc-stagger mt-header grid gap-grid lg:grid-cols-3">
          {w.cards.map(([title, points], i) => (
            <li key={title}><div className="ugc-glow h-full rounded-card border border-oninverse/15 p-card-lg" style={glowFrom(["0%", "50%", "100%"][i])}>
              <h3 className="font-sans text-h3 font-semibold">{title}</h3>
              <ul className="mt-6 grid gap-3.5">
                {points.map((point) => (
                  <li key={point} className="flex gap-3.5 text-body leading-relaxed text-oninverse/80"><span className="mt-[0.65em] size-2 shrink-0 rounded-full bg-amber" aria-hidden />{point}</li>
                ))}
              </ul>
            </div></li>
          ))}
        </ul></AiUgcGlow>
      </Reveal>
    </Band>
  );
}

/* AI or a human creator: the draft's own comparison, word for word, as two cards in the shape of the client's reference
   (28 Dec 2026; it was a table). The name sits in a corner cut out of the card, and our card has the button in a second one
   (.ugc-notch). "Best for" leads, the cost closes, and the other rows are the bullet list between them. */
export function AiUgcComparison() {
  const c = page.comparison;
  const [, theirName, ourName] = c.columns;
  const cost = c.rows[0], bestFor = c.rows[c.rows.length - 1], rest = c.rows.slice(1, -1);
  return (
    <Band label={c.eyebrow} tone="white" labelStyle="centered">
      <Reveal>
        <Intro title={c.title} accent={c.titleAccent} body={c.body} align="center" className="mx-auto" bodyClassName="text-balance" />
        <AiUgcGlow><ul className="ugc-stagger mt-header grid gap-grid max-lg:gap-y-10 lg:grid-cols-2">
          {([[ourName, 2], [theirName, 1]] as const).map(([name, col]) => {
            const ours = col === 2;
            const [title, note] = name.replace(")", "").split(" (");
            const label = `text-sm font-normal ${ours ? "text-oninverse/70" : "text-ink/70"}`;
            return (
              <li key={name}>
                <div className={`ugc-glow relative flex h-full flex-col rounded-card p-card-lg pt-0 outline-none! ${ours ? "bg-inverse text-oninverse" : "ugc-glow--soft bg-soft"}`} style={glowFrom("100%")}>
                  <h3 className="ugc-notch relative -ml-[var(--card-pad-lg)] flex min-h-14 w-fit items-center gap-3 whitespace-nowrap pb-4 pl-[var(--card-pad-lg)] pr-5 font-sans text-h3 font-semibold text-ink max-sm:min-h-12 max-sm:gap-2 max-sm:pr-4 max-sm:pb-3">
                    {title}
                    {note && <span className="rounded-full border border-ink/25 px-3.5 py-1 text-body font-medium max-sm:px-2.5 max-sm:text-sm">{note}</span>}
                  </h3>
                  <dl className="mb-9 mt-7 grid gap-3.5 max-sm:mt-5 max-sm:gap-3">
                    <div className="mb-3">
                      <dt className={label}>{bestFor[0]}</dt>
                      <dd className="mt-1 text-balance font-sans text-h4 font-semibold">{bestFor[col]}</dd>
                    </div>
                    {rest.map((row) => (
                      <div key={row[0]} className="flex text-body leading-snug">
                        <dt className={`flex w-36 shrink-0 items-start gap-3 max-sm:w-32 max-sm:gap-2.5 ${ours ? "text-oninverse/70" : "text-ink/70"}`}><OrbitMark still className={`mt-[0.2em] size-4 ${ours ? "text-oninverse/80" : "text-amber"}`} />{row[0]}</dt>
                        <dd className="text-balance font-semibold">{row[col]}</dd>
                      </div>
                    ))}
                  </dl>
                  <dl className={`mt-auto ${ours ? "max-[374px]:mb-12" : ""}`}>
                    <dt className={label}>{cost[0]}</dt>
                    <dd className="mt-2 font-sans text-h2 font-semibold leading-none">{cost[col]}</dd>
                  </dl>
                  {ours && <div className="ugc-notch ugc-notch--end absolute bottom-0 right-0"><Button href="/book-a-consultation" className="max-sm:px-4!" data-event={`${event}_comparison_click`}>Book a call</Button></div>}
                </div>
              </li>
            );
          })}
        </ul></AiUgcGlow>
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

/* After "What we do" (client, 27 Dec 2026; it was the last section before): the avatar pictures that follow the mouse, now behind the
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
            <Heading size="h1" title={`${a.title} ${a.titleAccent}`} accent={a.titleAccent} accentClassName="mt-2 block w-fit rounded-[10px] bg-inverse px-5 pb-2.5 pt-1.5 text-oninverse max-sm:px-4 mx-auto" className="mt-label" />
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

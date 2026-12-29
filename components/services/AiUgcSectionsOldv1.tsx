/* oldv1 copy for /ai-ugc-video-ads-oldv1 (23 Dec 2026), the page before the client's "AI ugc draft V2" PDF. Frozen: do not edit. */
import type { ReactNode } from "react";
import {
  AppWindow, BadgeCheck, Check, Clapperboard, Clock, Cpu, Dumbbell, FlaskConical, Gem, Languages, Link2, Minus, Package, Plus, PoundSterling,
  ShieldCheck, Shirt, Sofa, Sparkles, Timer, TrendingDown, X, type LucideIcon,
} from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { AiUgcIndustryReel, AiUgcPath, AiUgcRing, AiUgcShowcaseVideo, AiUgcTabs, AiUgcTilt, AiUgcTrail, AiUgcVideo } from "@/components/services/AiUgcVideoOldv1";
import { LawPpcServicesSlider } from "@/components/services/LawFirmPpcInteractive";
import { ServiceBand as Band } from "@/components/services/ServiceBand";
import { ServiceFaqSection } from "@/components/services/ServiceFaqSection";
import { HighlightedText, ServiceSectionIntro as Intro } from "@/components/services/ServicePrimitives";
import { SiteTestimonials } from "@/components/Testimonials";
import { Button, TextLink } from "@/components/ui/Button";
import { CheckList } from "@/components/ui/CheckList";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { FinalCta } from "@/components/ui/FinalCta";
import { LawPpcTrustStrip } from "@/components/services/LawFirmPpcSections";
import { Split } from "@/components/ui/Split";
import { aiUgcMedia as media, aiUgcVideoAds as page } from "@/lib/content/ai-ugc-video-ads-oldv1";

/* /ai-ugc-video-ads. Fourth build (22 Dec 2026), then restructured the same day: the first four sections (hero wall,
   curved slider, single video, avatar preview) come from the client's reference sites and read `aiUgcMedia`. For the
   rest, the client asked for the look of /law-firm-ppc: so every section is
   a ServiceBand on white or black only, headings are the shared intro (44px), cards are rounded-card with a hairline,
   icons sit in small tinted tiles, and the same slider, tab and tilted-card patterns are used. The section ideas still
   come from the three reference sites (video reel: influee.co; hook diagram and phone hero: convrt.studio; media rows
   and numbered steps: ltx.io). Motion is in globals.css (.ugc-*). The footage is stand-in stock: see `reel` in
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

/* Hero (client, 22 Dec 2026): the same words over a wall of silent clips, as on yulivanai.com. The wall is never
   narrower than 1200px, so phones see the middle of it at a readable size; clips cut off by the hero never load. */
export function AiUgcHero() {
  const h = page.hero;
  return (
    <section suppressHydrationWarning className="law-hero ugc-hero relative isolate overflow-clip">
      <div className="absolute inset-0 -z-10 overflow-hidden" aria-hidden>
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
        <div className="ugc-hero__scrim" />
      </div>
      {/* .law-hero slides under the see-through header (85px) and pads its own container for it; this hero has its
          own structure, so the offset is added here. The copy sits one level inside .hero-in: the law page's phone
          rules reorder and reset the direct children of .hero-in. */}
      <div className="section-hero" style={{ paddingTop: "calc(var(--hero-pt) + 85px)" }}>
        <div className="container-omh text-center"><div className="hero-in"><div>
          <Eyebrow light>{h.eyebrow}</Eyebrow>
          <h1 className="mx-auto mt-7 max-w-4xl font-sans text-h1 font-semibold">
            <HighlightedText text={h.title} highlight={h.titleAccent} />
          </h1>
          <p className="mx-auto mt-6 max-w-3xl text-lead leading-relaxed text-ink/90">{h.body}</p>
          <div className="mt-9 flex flex-wrap items-center justify-center gap-3.5 max-sm:flex-col max-sm:items-stretch">
            <Button href={h.primary.href} data-event={`${event}_hero_cta_click`}>{h.primary.label}</Button>
            <Button href={h.secondary.href} variant="secondary" data-event={`${event}_view_packages_click`}>{h.secondary.label}</Button>
          </div>
          {/* The law firm page's trust strip, as is (client, 22 Dec 2026): company facts, then reviews and platforms. */}
          <LawPpcTrustStrip className="mx-auto mt-10 max-w-3xl text-left" />
        </div></div></div>
      </div>
    </section>
  );
}

/* Curved, endless, draggable slider of clips (client, 22 Dec 2026; reference: higgsfield.ai/marketing-studio-intro). */
export function AiUgcSlider() {
  const s = media.slider;
  // -mb-px: the next section is black too, and a part-pixel gap between them showed the white page as a hairline.
  return (
    <section suppressHydrationWarning className="-mb-px overflow-x-clip bg-inverse text-oninverse">
      <div className="section-md">
        <div className="container-omh text-center">
          <Eyebrow light>{s.eyebrow}</Eyebrow>
          <Intro title={s.title} accent={s.titleAccent} body={s.body} align="center" inverse accentClassName="text-amber" className="mx-auto mt-label" />
          <div className="mt-8"><Button href={s.cta.href} data-event={`${event}_slider_cta_click`}>{s.cta.label}</Button></div>
        </div>
        <div className="mt-10"><AiUgcRing label={s.eyebrow} clips={s.clips} /></div>
      </div>
    </section>
  );
}

/* One video in a frame (client, 22 Dec 2026; reference: the same page, the section under its slider). */
export function AiUgcShowcase() {
  const s = media.showcase;
  return (
    <Band label={s.eyebrow} tone="dark" labelStyle="centered">
      <Reveal><AiUgcShowcaseVideo clip={s.clip} label={s.label} /></Reveal>
    </Band>
  );
}

/* Avatar preview: pictures follow the mouse behind the words (client, 22 Dec 2026; reference: sparkugc.com). */
export function AiUgcAvatars() {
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
            <div className="mt-8"><Button href={a.cta.href} data-event={`${event}_avatars_cta_click`}>{a.cta.label}</Button></div>
          </div>
        </div>
      </AiUgcTrail>
    </section>
  );
}

/* Problem: copy and the five pain points beside a tilted "creator quote" card with the admin floating round it,
   in the manner of the law firm page's statement graphic. Its rows are the draft's own figures. */
const PROBLEM_ICONS = [Clock, PoundSterling, TrendingDown, Languages, FlaskConical];

export function AiUgcProblems() {
  const p = page.problems;
  const rows = page.comparison.rows;
  const chips = ["-left-10 top-2", "-right-4 top-16 xl:-right-12", "-left-8 -bottom-2", "-right-2 -bottom-4 xl:-right-8"];
  return (
    <Band label={p.eyebrow} labelStyle={L}>
      <Reveal>
        <Split ratio="6/6" align="center" gap={10}>
          <div>
            <Intro title={p.title} accent={p.titleAccent} body={p.body} />
            <ul className="ugc-stagger mt-8 grid gap-5">
              {p.items.map(([figure, title, body], i) => {
                const Icon = PROBLEM_ICONS[i];
                return (
                  <li key={title} className="flex gap-4">
                    <span className={`${tile} size-10`} aria-hidden><Icon className="size-5" strokeWidth={1.75} /></span>
                    <div>
                      <h3 className="font-sans text-h4 font-semibold">{title} <span className="whitespace-nowrap text-amber-deep">· {figure}</span></h3>
                      <p className="mt-1 text-body leading-relaxed text-ink/70">{body}</p>
                    </div>
                  </li>
                );
              })}
            </ul>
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
                  Works for about <span className="text-h4 text-amber-deep">{p.items[2][0]}</span>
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

/* What AI makes possible: three tabs (as the law firm page's practice-area explorer), each a video composition
   beside its copy and one headline figure. */
export function AiUgcCapabilities() {
  const c = page.capabilities;
  return (
    <Band label={c.eyebrow} tone="white" labelStyle={L}>
      <Reveal>
        <Intro title={c.title} accent={c.titleAccent} />
        <AiUgcTabs label="What AI makes possible" tabs={c.rows.map((row) => row.tab)}>
          {c.rows.map((row) => (
            <Split key={row.kind} ratio="6/6" gap={10} align="center">
              <div>
                {row.kind === "product" && (
                  <div className="mx-auto grid w-full max-w-[460px] grid-cols-2 gap-4">
                    <Clip index={2} hd chip="Product in hand" className="rounded-card" />
                    <Clip index={1} hd chip="Unboxing" className="mt-10 rounded-card" />
                  </div>
                )}
                {"hooks" in row && row.hooks && (
                  <div className="mx-auto w-full max-w-[500px]">
                    <p className="mx-auto w-fit rounded-full bg-inverse px-5 py-2.5 font-sans text-body font-semibold text-oninverse">One script, one avatar, one offer</p>
                    <div className="mx-auto h-6 w-px bg-ink/30" aria-hidden />
                    <div className="mx-[16.6%] h-px bg-ink/30" aria-hidden />
                    <ul className="grid grid-cols-3 gap-3">
                      {row.hooks.map((hook, i) => (
                        <li key={hook} className="flex flex-col items-center">
                          <span className="h-5 w-px bg-ink/30" aria-hidden />
                          <Clip index={[0, 7, 5][i]} chip={`Hook ${"ABC"[i]}`} className={`w-full rounded-[14px] ${i === 1 ? "ugc-pulse ring-2 ring-amber" : ""}`} />
                          <p className="mt-3 text-center text-sm font-semibold text-ink/75">“{hook}”</p>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
                {"languages" in row && row.languages && (
                  <div className="mx-auto flex w-full max-w-[460px] items-center gap-5">
                    <Clip index={7} hd chip={false} className="w-[52%] shrink-0 rounded-card" />
                    <ul className="grid flex-1 gap-2" aria-label="Example languages">
                      {row.languages.slice(0, 6).map((language, i) => (
                        <li key={language} className={`flex items-center justify-between gap-3 rounded-[10px] border px-4 py-2.5 font-sans text-bsm font-semibold ${i === 0 ? "border-inverse bg-inverse text-oninverse" : "border-line bg-surface"}`}>
                          {language}
                          <span className={`size-2 rounded-full ${i === 0 ? "bg-amber" : "bg-ink/20"}`} aria-hidden />
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
              <div>
                <p className="eyebrow text-muted">{row.stat[0]}</p>
                <p className="mt-2 font-sans text-h2 font-semibold leading-tight text-amber-deep">{row.stat[1]}</p>
                <h3 className="mt-6 font-sans text-h3 font-semibold text-balance">{row.title}</h3>
                <p className="mt-3 text-body leading-relaxed text-ink/75">{row.body}</p>
                <CheckList items={row.points} className="mt-6" />
                <div className="mt-7">
                  <TextLink href="/book-a-consultation" data-event={`${event}_capability_${row.kind}_click`}>Book a call</TextLink>
                </div>
              </div>
            </Split>
          ))}
        </AiUgcTabs>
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
          {[4, 2, 0].map((i) => <Still key={i} src={media.slider.clips[i].poster!} className="aspect-square w-full rounded-[10px]" />)}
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
            <span className="block font-sans text-bsm font-semibold">“{page.capabilities.rows[1].hooks![i]}”</span>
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
    <Band label={p.eyebrow} labelStyle="centered">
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

const industryIcons: Record<string, LucideIcon> = { sparkles: Sparkles, shirt: Shirt, cpu: Cpu, sofa: Sofa, dumbbell: Dumbbell, gem: Gem, package: Package, app: AppWindow };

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

/* Where it runs: three placement cards, each with the frame that placement uses, then the other four (client's PDF). */
export function AiUgcPlatforms() {
  const p = page.platforms;
  const clips = [page.industries.items[7].clips[1], page.industries.items[1].clips[0], reel[2]];
  return (
    <Band label={p.eyebrow} tone="white" labelStyle={L}>
      <Reveal>
        <Intro title={p.title} accent={p.titleAccent} body={p.body} />
        <ul className="mt-header grid gap-5 lg:grid-cols-3">
          {p.cards.map((card, i) => (
            <li key={card.title} className="flex flex-col overflow-hidden rounded-card border border-line bg-surface">
              <div className="flex h-[340px] items-end justify-center gap-4 overflow-hidden bg-soft px-6 pt-8" aria-hidden>
                {card.frames.map((ratio) => (
                  <div key={ratio} className={`relative overflow-hidden bg-inverse shadow-[0_24px_48px_-24px_rgb(0_0_0/0.55)] ${ratio === "9/16" ? "h-full w-[210px] rounded-t-[24px] border-[5px] border-b-0 border-inverse" : "mb-8 w-1/2 max-w-[190px] rounded-[12px]"}`} style={ratio === "9/16" ? undefined : { aspectRatio: ratio }}>
                    <AiUgcVideo src={clips[i].src} poster={clips[i].poster} label="" className={ratio === "9/16" ? "object-top" : ""} />
                    <span className="absolute left-3 top-3 rounded-full bg-black/65 px-2.5 py-0.5 text-sm font-semibold text-white">{ratio.replace("/", ":")}</span>
                  </div>
                ))}
              </div>
              <div className="flex flex-1 flex-col p-7 max-sm:p-6">
                <h3 className="font-sans text-h3 font-semibold">{card.title}</h3>
                <p className="mt-3 flex-1 text-body leading-relaxed text-ink/75">{card.body}</p>
                <ul className="mt-6 flex flex-wrap gap-2">{card.chips.map((t) => <li key={t} className={chip}>{t}</li>)}</ul>
              </div>
            </li>
          ))}
        </ul>
        <ul className="mt-5 grid gap-x-8 gap-y-6 rounded-card border border-line p-7 sm:grid-cols-2 xl:grid-cols-4 max-sm:p-6">
          {p.more.map(([title, body]) => (
            <li key={title}>
              <h3 className="flex items-center gap-2.5 font-sans text-body font-semibold leading-snug"><BadgeCheck className="size-5 shrink-0 text-amber-deep" strokeWidth={1.75} aria-hidden />{title}</h3>
              <p className="mt-2 text-body leading-relaxed text-ink/70">{body}</p>
            </li>
          ))}
        </ul>
      </Reveal>
    </Band>
  );
}

/* Us and other agencies (client's PDF; reference: billo.app). On phones a row becomes its question over the three
   answers, so nothing scrolls sideways; the roles keep it a table for screen readers there. */
const MARKS = { "+": [Check, "Yes: "], "-": [X, "No: "], "~": [Minus, ""] } as const;

export function AiUgcVersus() {
  const v = page.versus;
  const row = "max-md:grid max-md:grid-cols-3";
  const ours = "bg-amber text-white";
  return (
    <Band label={v.eyebrow} tone="dark" labelStyle="centered">
      <Reveal>
        <Intro title={v.title} accent={v.titleAccent} body={v.body} align="center" inverse accentClassName="text-amber" className="mx-auto" />
        <table role="table" className="mt-header w-full table-fixed border-separate border-spacing-0 text-center max-md:block">
          <caption className="sr-only">{v.title}</caption>
          <thead role="rowgroup" className="max-md:block">
            <tr role="row" className={row}>
              <td className="max-md:hidden" />
              {v.columns.map((name, i) => (
                <th key={name} role="columnheader" scope="col" className={`px-4 py-5 font-sans font-semibold max-md:px-1.5 max-md:text-sm max-md:leading-snug ${i ? "text-body" : `rounded-t-card text-h3 max-md:text-h4 ${ours}`}`}>{name}</th>
              ))}
            </tr>
          </thead>
          <tbody role="rowgroup" className="max-md:block">
            {v.rows.map(([label, ...cells], r) => (
              <tr key={label} role="row" className={row}>
                <th role="rowheader" scope="row" className={`rounded-l-[12px] px-6 py-4 text-left text-body font-semibold max-md:col-span-3 max-md:rounded-none max-md:bg-oninverse/10 max-md:px-4 max-md:py-2.5 ${r % 2 ? "" : "md:bg-oninverse/10"}`}>{label}</th>
                {cells.map((cell, i) => {
                  const [Icon, spoken] = MARKS[cell[0] as keyof typeof MARKS];
                  return (
                    <td key={i} role="cell" className={`px-4 py-4 text-body leading-snug max-md:px-1.5 max-md:text-sm ${i === 0 ? `font-semibold ${ours} ${r === v.rows.length - 1 ? "max-md:rounded-b-card" : ""}` : `text-oninverse/75 ${r % 2 ? "" : "md:bg-oninverse/10"} ${i === 2 ? "md:rounded-r-[12px]" : ""}`}`}>
                      <span className="flex items-center justify-center gap-3 max-lg:flex-col max-lg:gap-1.5">
                        <span className={`flex size-6 shrink-0 items-center justify-center rounded-full ${i === 0 ? "bg-white text-black" : "border border-oninverse/25"}`} aria-hidden><Icon className="size-3.5" strokeWidth={3} /></span>
                        <span className="lg:min-w-[9.5rem] lg:text-left"><span className="sr-only">{spoken}</span>{cell.slice(1)}</span>
                      </span>
                    </td>
                  );
                })}
              </tr>
            ))}
            <tr className="max-md:hidden">
              <td />
              <td className={`rounded-b-card px-4 pb-7 pt-4 ${ours}`}><Button href={v.cta.href} variant="secondary" className="whitespace-nowrap max-lg:px-3!" data-event={`${event}_versus_click`}>{v.cta.label}</Button></td>
              <td colSpan={2} className="px-6 pt-4 text-left align-top text-bsm text-oninverse/65">{v.note}</td>
            </tr>
          </tbody>
        </table>
        <div className="mt-8 text-center md:hidden">
          <Button href={v.cta.href} data-event={`${event}_versus_click`}>{v.cta.label}</Button>
          <p className="mt-6 text-bsm text-oninverse/65">{v.note}</p>
        </div>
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
  return <FinalCta demo title={f.title} titleAccent={f.titleAccent} />;
}

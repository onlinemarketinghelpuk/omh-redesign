import type { CSSProperties } from "react";
import {
  AppWindow, BadgeCheck, Clapperboard, Clock, Cpu, Dumbbell, FlaskConical, Gem, Languages, Package, PoundSterling, ShieldCheck, Shirt, Sofa,
  Sparkles, Timer, TrendingDown, X, type LucideIcon,
} from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { AiUgcTabs, AiUgcTilt, AiUgcVideo } from "@/components/services/AiUgcVideo";
import { LawPpcServicesSlider } from "@/components/services/LawFirmPpcInteractive";
import { ServiceBand as Band } from "@/components/services/ServiceBand";
import { ServiceFaqSection } from "@/components/services/ServiceFaqSection";
import { HighlightedText, ServiceSectionIntro as Intro } from "@/components/services/ServicePrimitives";
import { SiteTestimonials } from "@/components/Testimonials";
import { Button, TextLink } from "@/components/ui/Button";
import { CheckList } from "@/components/ui/CheckList";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { FinalCta } from "@/components/ui/FinalCta";
import { ReviewProof } from "@/components/ui/Proof";
import { Split } from "@/components/ui/Split";
import { aiUgcVideoAds as page } from "@/lib/content/ai-ugc-video-ads";

/* /ai-ugc-video-ads. Fourth build (22 Dec 2026). The client asked for the look of /law-firm-ppc: so every section is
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
      <AiUgcVideo src={hd ? item.hd : item.src} label={`Sample ${item.tag.toLowerCase()} video ad`} />
      {chip && <span className="absolute left-3 top-3 rounded-full bg-black/65 px-3 py-1 text-sm font-semibold text-white backdrop-blur-sm">{chip === true ? item.tag : chip}</span>}
    </div>
  );
}

/* Hero on the law firm page's dark ground (hairline grid, warm glow, light copy tokens): centred headline and
   buttons, the trust strip, then the reel running edge to edge. */
const FACT_ICONS = [Clapperboard, Timer, Languages];

export function AiUgcHero() {
  const h = page.hero;
  const row = (hidden: boolean) => (
    <ul aria-hidden={hidden || undefined}>
      {reel.map((item, index) => (
        <li key={item.id} className="w-[min(46vw,220px)] shrink-0">
          <Clip index={index} className="rounded-card" />
        </li>
      ))}
    </ul>
  );
  return (
    <section suppressHydrationWarning className="hero-grid law-hero overflow-x-clip">
      <div className="absolute inset-0 -z-10 overflow-hidden" aria-hidden>
        <div className="law-hero__glow" />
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
          <p className="mx-auto mt-6 max-w-3xl text-lead leading-relaxed text-muted">{h.body}</p>
          <div className="mt-9 flex flex-wrap items-center justify-center gap-3.5 max-sm:flex-col max-sm:items-stretch">
            <Button href={h.primary.href} data-event={`${event}_hero_cta_click`}>{h.primary.label}</Button>
            <Button href={h.secondary.href} variant="secondary" data-event={`${event}_view_packages_click`}>{h.secondary.label}</Button>
          </div>
          <div className="law-trust mx-auto mt-10 max-w-3xl rounded-card px-5 py-4 text-left">
            <ul className="grid grid-cols-3 gap-3 max-sm:grid-cols-1">
              {h.stats.map(([label, value], i) => {
                const Icon = FACT_ICONS[i];
                return (
                  <li key={label} className="flex min-w-0 items-center gap-2.5">
                    <span className="law-trust__icon flex size-9 shrink-0 items-center justify-center rounded-[10px]" aria-hidden><Icon className="size-5" strokeWidth={1.75} /></span>
                    <span className="min-w-0 leading-snug">
                      <strong className="block whitespace-nowrap font-sans text-base font-semibold">{value}</strong>
                      <span className="block text-base text-muted">{label}</span>
                    </span>
                  </li>
                );
              })}
            </ul>
            <p className="mt-3 border-t border-line pt-3 text-center text-bsm font-medium text-ink/90">{page.proof.label}</p>
          </div>
          {/* The site's verified review badge (design rule 15), with the paid social proof: UGC ads are paid social creative. */}
          <ReviewProof serviceId="paid-social" heading="UGC ads from a UK paid social team" className="mx-auto mt-6 max-w-3xl text-left" />
        </div></div></div>

        <div className="ugc-marquee mt-14" role="group" aria-label="Sample AI UGC video ad formats">
          {row(false)}
          {row(true)}
        </div>
        <p className="container-omh mt-5 text-center text-sm text-white/55">{page.standInNote}</p>
      </div>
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
                <AiUgcVideo src={reel[index].src} label={`Sample ${reel[index].tag.toLowerCase()} video ad`} />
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

/* How it works: five numbered cards on a dashed line; a dot runs the line and each card lifts as it passes. */
export function AiUgcProcess() {
  const p = page.process;
  return (
    <Band label={p.eyebrow} labelStyle="centered">
      <Reveal>
        <Intro title={p.title} accent={p.titleAccent} body={p.body} align="center" className="mx-auto" />
        <div className="relative mt-header">
          <div className="absolute inset-x-[10%] top-[18px] border-t-2 border-dashed border-ink/20 max-xl:hidden" aria-hidden />
          <span className="ugc-dot absolute left-[10%] top-[18px] size-3.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-amber ring-4 ring-amber/25 max-xl:hidden" aria-hidden />
          <ol className="ugc-stagger grid gap-5 sm:grid-cols-2 xl:grid-cols-5">
            {p.steps.map((step, index) => (
              <li key={step.title} className="flex flex-col sm:max-xl:last:col-span-2">
                <span className="relative mx-auto flex size-9 items-center justify-center rounded-full bg-inverse font-sans text-base font-semibold text-oninverse max-xl:mx-0">{index + 1}</span>
                <div className="ugc-step mt-5 flex-1 rounded-card border border-line bg-surface p-card" style={{ "--i": index } as CSSProperties}>
                  <p className="eyebrow text-amber-deep">{step.who}</p>
                  <h3 className="mt-3 font-sans text-h4 font-semibold">{step.title}</h3>
                  <p className="mt-2 text-body leading-relaxed text-ink/70">{step.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
        <div className="mt-10 flex flex-wrap items-center justify-center gap-x-8 gap-y-5">
          <ul className="flex flex-wrap justify-center gap-3">
            {p.timeline.replace(/\.$/, "").split(". ").map((part) => (
              <li key={part} className="flex items-center gap-2.5 rounded-[10px] border border-line px-4 py-2.5 font-sans text-body font-semibold">
                <Timer className="size-4 text-amber-deep" strokeWidth={1.75} aria-hidden />{part}
              </li>
            ))}
          </ul>
          <Button href="/book-a-consultation" data-event={`${event}_process_click`}>{p.cta}</Button>
        </div>
      </Reveal>
    </Band>
  );
}

const industryIcons: Record<string, LucideIcon> = { sparkles: Sparkles, shirt: Shirt, cpu: Cpu, sofa: Sofa, dumbbell: Dumbbell, gem: Gem, package: Package, app: AppWindow };

/* Who it is for and where it runs: two cards with footage on top (industries; one clip in the three frame shapes). */
export function AiUgcFit() {
  const s = page.industries;
  const p = page.platforms;
  const card = "flex flex-col overflow-hidden rounded-card border border-line bg-surface";
  return (
    <Band label={s.eyebrow} tone="white" labelStyle={L}>
      <Reveal>
        <Intro title={s.title} accent={s.titleAccent} body={s.body} />
        <div className="ugc-stagger mt-header grid gap-5 lg:grid-cols-2">
          <article className={card}>
            {/* Both cards' media panels are 2:1, so the two headings start on one line. */}
            <div className="grid aspect-[2/1] grid-cols-4 gap-1 bg-inverse">
              {[3, 5, 8, 9].map((i) => <Clip key={i} index={i} chip={false} className="aspect-auto! h-full" />)}
            </div>
            <div className="p-7 max-sm:p-6">
              <h3 className="font-sans text-h3 font-semibold">Industries we serve</h3>
              <ul className="mt-5 grid gap-x-5 gap-y-4 sm:grid-cols-2">
                {s.items.map(([icon, label]) => {
                  const Icon = industryIcons[icon];
                  return (
                    <li key={label} className="flex items-center gap-3 text-body leading-snug">
                      <span className={`${tile} size-7 rounded-[8px]`} aria-hidden><Icon className="size-3.5" strokeWidth={1.75} /></span>{label}
                    </li>
                  );
                })}
              </ul>
            </div>
          </article>

          <article className={card}>
            <div className="flex aspect-[2/1] items-center justify-center gap-4 bg-inverse px-6" role="img" aria-label="One ad cut to 9:16, 1:1 and 16:9">
              {(["9/16", "1/1", "16/9"] as const).map((ratio, i) => (
                <div key={ratio} className={`relative overflow-hidden rounded-[10px] ${["w-[18%]", "w-[26%]", "w-[38%]"][i]}`} style={{ aspectRatio: ratio }}>
                  <AiUgcVideo src={reel[0].src} label="" />
                  <span className="absolute bottom-2 left-2 rounded-full bg-black/65 px-2 py-0.5 text-sm font-semibold text-white">{ratio.replace("/", ":")}</span>
                </div>
              ))}
            </div>
            <div className="p-7 max-sm:p-6">
              <h3 className="font-sans text-h3 font-semibold">{p.title}</h3>
              <p className="mt-3 text-body leading-relaxed text-ink/75">{p.body}</p>
              <ul className="mt-5 grid gap-x-5 gap-y-4 sm:grid-cols-2">
                {p.items.map(([title]) => (
                  <li key={title} className="flex items-center gap-3 text-body leading-snug">
                    <span className={`${tile} size-7 rounded-[8px]`} aria-hidden><BadgeCheck className="size-3.5" strokeWidth={1.75} /></span>{title}
                  </li>
                ))}
              </ul>
            </div>
          </article>
        </div>
      </Reveal>
    </Band>
  );
}

/* Compliance on black: the five points as one ruled list beside a clip wearing its AI labels. */
export function AiUgcCompliance() {
  const c = page.compliance;
  return (
    <Band label={c.eyebrow} tone="dark" labelStyle={L}>
      <Reveal>
        <Split ratio="7/5" gap={10} align="center">
          <div>
            <Intro title={c.title} accent={c.titleAccent} body={c.body} inverse accentClassName="text-amber" />
            <ul className="ugc-stagger mt-8 divide-y divide-oninverse/15 border-y border-oninverse/15">
              {c.points.map((point) => (
                <li key={point} className="flex items-center gap-4 py-4">
                  <span className="flex size-8 shrink-0 items-center justify-center rounded-[8px] bg-oninverse/10 text-amber" aria-hidden><ShieldCheck className="size-4" strokeWidth={1.75} /></span>
                  <span className="text-body leading-relaxed text-oninverse/90">{point}</span>
                </li>
              ))}
            </ul>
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

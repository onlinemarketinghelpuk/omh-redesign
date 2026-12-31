import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";
import { ArrowRight, Check, CircleAlert, type LucideIcon } from "lucide-react";
import { AboutTeam } from "@/components/AboutTeam";
import { Reveal } from "@/components/Reveal";
import { StoryStage } from "@/components/about/AboutStoryboard";
import { AiUgcGlow } from "@/components/services/AiUgcVideo";
import { withLinks } from "@/components/services/ServicePrimitives";
import { GrowthPath } from "@/components/solutions/GrowthPath";
import { definitionIcons } from "@/components/solutions/definition-icons";
import { factorIcons, looks, optionIcons, review, serviceLooks, verdictIcon as VerdictIcon, type Look, type Photo } from "@/components/solutions/looks";
import { Accordion } from "@/components/ui/Accordion";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Button, TextLink } from "@/components/ui/Button";
import { GlowCard } from "@/components/ui/GlowCard";
import { Heading } from "@/components/ui/Heading";
import Image from "@/components/ui/SiteImage";
import { Split } from "@/components/ui/Split";
import { navLabels } from "@/lib/content/nav";
import { solutionOrder, solutions, type SolutionPageContent } from "@/lib/content/solutions";
import { CASE_STUDIES_LIVE } from "@/lib/flags";

/* The /solutions pages (redesigned 30 Dec 2026 to match /law-firm-ppc, /ai-ugc-video-ads and /case-studies; every word
   kept). Each section has two or three versions and looks.ts picks one per page. The pages before it: /solutions-oldv1/[slug]. */

type Props = { content: SolutionPageContent; look: Look };

const softTile = "bg-soft text-amber-deep dark:bg-oninverse/10 dark:text-oninverse";
const body = "text-body leading-relaxed text-ink/75";

function Tile({ icon: Icon, tone = "bg-amber text-white" }: { icon: LucideIcon; tone?: string }) {
  return <span className={`flex size-12 shrink-0 items-center justify-center rounded-[10px] ${tone}`} aria-hidden><Icon className="size-6" strokeWidth={1.75} /></span>;
}

/** A picture filling its box, which sets the size. */
function Fill({ photo, sizes, className = "" }: { photo: Photo; sizes: string; className?: string }) {
  return <Image src={photo.src} alt={photo.alt} fill sizes={sizes} className={`object-cover ${className}`} style={{ objectPosition: photo.position }} />;
}

/** A band's opening: the heading on the left, its words on the right. */
function Intro({ label, title, light, children }: { label: string; title: string; light?: boolean; children: ReactNode }) {
  return (
    <Split ratio="6/6" align="end" gap={16}>
      <div><Heading label={label} title={title} light={light} /></div>
      <div>{children}</div>
    </Split>
  );
}

function Band({ id, dark, className = "", children }: { id?: string; dark?: boolean; className?: string; children: ReactNode }) {
  return (
    <section id={id} className={`${dark ? "bg-inverse text-oninverse" : "bg-surface"} ${id ? "scroll-mt-24" : ""} ${className}`}>
      <div className="container-omh relative section-md">{children}</div>
    </section>
  );
}

function Hero({ content, look }: Props) {
  const { row, points, path, ...photo } = look.hero;
  const actions = (
    <div className={`mt-8 flex flex-wrap gap-3.5 max-sm:flex-col ${row ? "justify-center" : ""}`}>
      <Button href="#enquire" data-event={`${content.slug}_hero_primary_click`}>{content.primaryCta}</Button>
      <Button href="#approach" variant="secondary" data-event={`${content.slug}_hero_secondary_click`}>{content.secondaryCta}</Button>
    </div>
  );
  return (
    // .law-hero: the header turns see-through over it and the words turn light (globals.css).
    <section className="law-hero hero-grid overflow-clip" suppressHydrationWarning>
      <div className="absolute inset-0 -z-10 overflow-hidden" aria-hidden>
        <Image src={photo.src} alt="" fill sizes="100vw" loading="eager" fetchPriority="high" className="object-cover" style={{ objectPosition: photo.position }} />
        <div className={row ? "ugc-hero__scrim" : "law-hero__scrim"} />
        <div className="law-hero__glow" />
        {row && <div className="absolute inset-0 bg-black/30" />}
      </div>
      <div className={`container-omh grid items-center gap-x-16 gap-y-10 pb-[var(--hero-pb)] ${row ? "" : "lg:grid-cols-[minmax(0,1.12fr)_minmax(0,.88fr)]"}`} style={{ paddingTop: "calc(var(--hero-pt) + 60px)" }}>
        <div className="hero-in">
          <div className={row ? "mx-auto max-w-4xl text-center" : ""}>
            <Breadcrumbs center={row} className="mb-7" items={[{ name: "Home", href: "/" }, { name: "Solutions" }, { name: navLabels[`/solutions/${content.slug}`] }]} />
            <Heading as="h1" size={row ? "h1" : "display"} label={content.eyebrow} title={`${content.title} ${content.titleAccent}`} accent={content.titleAccent} className={row ? "text-balance!" : ""} />
            <p className={`mt-6 text-pretty text-lead leading-relaxed text-ink/90 ${row ? "mx-auto max-w-3xl" : ""}`}>{content.intro}</p>
            {!row && <ul className="mt-6 grid gap-3">{content.heroPoints.map((point, i) => <HeroPoint key={point} icon={points[i]}>{point}</HeroPoint>)}</ul>}
            {actions}
            {row && <ul className="mt-7 flex flex-wrap justify-center gap-x-8 gap-y-3 max-sm:flex-col">{content.heroPoints.map((point, i) => <HeroPoint key={point} icon={points[i]}>{point}</HeroPoint>)}</ul>}
          </div>
        </div>
        <div className="hero-in hero-in-2 order-4!"><GrowthPath content={content} icons={path} row={row} /></div>
      </div>
    </section>
  );
}

function HeroPoint({ icon: Icon, children }: { icon: LucideIcon; children: ReactNode }) {
  return (
    <li className="flex items-center gap-3 text-body font-medium leading-snug text-ink/95">
      <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-amber-deep/15 ring-1 ring-amber-deep/45" aria-hidden><Icon className="size-4 text-amber-deep" strokeWidth={2} /></span>
      {children}
    </li>
  );
}

/* The explainer. Three factors: cards beside the words. Six things: a panel. Seven: a full row and a wider last tile. */
function Definition({ content }: Props) {
  const d = content.definition;
  if (!d) return null;
  const heading = <Heading label="The basics" title={d.title} />;
  const words = d.body.split("\n\n").map((paragraph) => <p key={paragraph} className={`mt-5 first:mt-0 ${body}`}>{paragraph}</p>);
  const tags = d.tags ?? [];

  if (d.factors) {
    return (
      <Band>
        <Reveal>
          <Split ratio="6/6" from="lg" align="center" gap={16}>
            <div>{heading}<div className="mt-6">{words}</div></div>
            <ul className="grid gap-4">
              {d.factors.map((factor, i) => (
                <li key={factor.title} className="flex items-start gap-5 rounded-card bg-soft p-card dark:bg-oninverse/[0.07]">
                  <Tile icon={factorIcons[i]} />
                  <div>
                    <h3 className="font-sans text-h4 font-semibold">{factor.title}</h3>
                    <p className={`mt-1.5 ${body}`}>{factor.body}</p>
                  </div>
                </li>
              ))}
            </ul>
          </Split>
        </Reveal>
      </Band>
    );
  }

  if (content.slug === "generate-qualified-leads") {
    return (
      <Band>
        <Reveal>
          <PointPanel
            aside={<>{heading}<div className="mt-6">{words}</div></>}
            label={d.tagsLabel}
            note={d.tagsNote}
            items={tags.map((tag) => ({ ...tag, mark: <SmallIcon icon={definitionIcons[tag.icon]} /> }))}
          />
        </Reveal>
      </Band>
    );
  }

  const seven = tags.length === 7;
  return (
    <Band>
      <Reveal>
        <Intro label="The basics" title={d.title}>{words}</Intro>
        <p className="eyebrow mt-10 text-muted">{d.tagsLabel}</p>
        <ul className={`mt-5 grid gap-4 sm:grid-cols-2 ${seven ? "lg:grid-cols-4 sm:[&>li:last-child]:col-span-2" : "lg:grid-cols-3"}`}>
          {tags.map((tag, i) => {
            const lit = seven && i === tags.length - 1;
            return (
              <li key={tag.title} className={`rounded-card p-card ${lit ? "ugc-glow bg-inverse text-oninverse [--from-x:100%]" : seven ? "bg-soft dark:bg-oninverse/[0.07]" : "flex items-start gap-5 border border-line transition-colors duration-300 hover:border-amber"}`}>
                <Tile icon={definitionIcons[tag.icon]} tone={seven ? undefined : softTile} />
                <div className={seven ? "mt-5" : ""}>
                  <h3 className="font-sans text-h4 font-semibold">{tag.title}</h3>
                  <p className={`mt-1.5 text-body leading-relaxed ${lit ? "text-oninverse/80" : "text-ink/75"}`}>{tag.body}</p>
                </div>
              </li>
            );
          })}
        </ul>
        {d.tagsNote && <p className={`mt-5 ${body}`}>{d.tagsNote}</p>}
      </Reveal>
    </Band>
  );
}

const SmallIcon = ({ icon: Icon }: { icon: LucideIcon }) => <span className="flex size-9 shrink-0 items-center justify-center rounded-[9px] bg-amber text-white" aria-hidden><Icon className="size-4.5" strokeWidth={1.75} /></span>;

/** One outlined panel: the words on the left, the points two by two on the right (the fees panel of /law-firm-ppc). */
function PointPanel({ aside, items, label, note }: { aside: ReactNode; items: readonly { title: string; body: string; mark: ReactNode }[]; label?: string; note?: string }) {
  const Tag = label ? "ul" : "ol";
  return (
    <div className="rounded-card border border-line p-10 max-sm:p-5">
      <Split ratio="5/7" gap={12}>
        <div className="self-center">{aside}</div>
        <div className="rounded-[12px] bg-soft p-8 dark:bg-oninverse/[0.07] max-sm:p-5">
          {label && <p className="eyebrow mb-6 text-muted">{label}</p>}
          <Tag className="grid gap-x-8 gap-y-8 sm:grid-cols-2">
            {items.map((item) => (
              <li key={item.title}>
                <h3 className="flex items-center gap-3 font-sans text-h4 font-semibold leading-tight">{item.mark}{item.title}</h3>
                <p className={`mt-3 ${body}`}>{item.body}</p>
              </li>
            ))}
          </Tag>
          {note && <p className="mt-7 text-body font-medium leading-relaxed">{note}</p>}
        </div>
      </Split>
    </div>
  );
}

function Problem({ content, look }: Props) {
  const { kind, photo, icons } = look.problem;
  const p = content.problem;
  const card = (tone: string, mark?: string) => p.symptoms.map((item, i) => (
    <li key={item.title} className={tone}>
      <Tile icon={icons[i]} tone={mark} />
      <h3 className="mt-5 font-sans text-h4 font-semibold">{item.title}</h3>
      <p className={`mt-2.5 ${body}`}>{item.body}</p>
    </li>
  ));

  if (kind === "bento") {
    return (
      <Band>
        <Reveal>
          <div className="grid gap-grid lg:grid-cols-[minmax(0,1.1fr)_minmax(0,2fr)]">
            <div className="relative isolate flex flex-col justify-end overflow-hidden rounded-card bg-inverse p-card-lg pt-64 text-oninverse max-sm:pt-52">
              <div className="absolute inset-x-0 top-0 -z-10 h-80 [mask-image:linear-gradient(#000_30%,transparent)] max-sm:h-64">
                <Fill photo={photo!} sizes="(max-width: 1024px) 100vw, 36vw" />
              </div>
              <div><Heading label={p.eyebrow} light title={p.title} accentClassName="text-[color-mix(in_srgb,var(--accent),var(--color-oninverse)_38%)]" /></div>
              <p className="mt-5 text-body leading-relaxed text-oninverse/85">{p.intro}</p>
            </div>
            <ul className="grid gap-grid sm:grid-cols-2">{card("rounded-card border border-line p-card-lg transition-colors duration-300 hover:border-amber")}</ul>
          </div>
        </Reveal>
      </Band>
    );
  }

  if (kind === "row") {
    return (
      <Band>
        <Reveal>
          <Intro label={p.eyebrow} title={p.title}><p className={body}>{p.intro}</p></Intro>
          <ul className="mt-header grid gap-grid sm:grid-cols-2 xl:grid-cols-4">{card("rounded-card bg-soft p-card-lg dark:bg-oninverse/[0.07]")}</ul>
        </Reveal>
      </Band>
    );
  }

  return (
    <Band>
      <Reveal>
        <Split ratio={kind === "photo-right" ? "7/5" : "5/7"} gap={16} reverse={kind === "photo-right"}>
          <div className="relative overflow-hidden rounded-card max-lg:aspect-[16/10] lg:h-full"><Fill photo={photo!} sizes="(max-width: 1024px) 100vw, 40vw" /></div>
          <div className="lg:py-6">
            <Heading label={p.eyebrow} title={p.title} />
            <p className={`mt-5 ${body}`}>{p.intro}</p>
            <ul className="mt-9 grid gap-x-8 gap-y-8 sm:grid-cols-2">{card("", softTile)}</ul>
          </div>
        </Split>
      </Reveal>
    </Band>
  );
}

/* Two options as cards, and the recommendation as the bar that closes them (/about-us, charities). */
function Comparison({ content }: Props) {
  const c = content.comparison;
  if (!c) return null;
  return (
    <Band>
      <Reveal>
        <Heading label={c.eyebrow} title={c.title} />
        <div className="mt-header grid gap-grid md:grid-cols-2">
          {c.options.map((option, i) => (
            <div key={option.label} className="rounded-card bg-soft p-card-lg dark:bg-oninverse/[0.07]">
              <h3 className="flex items-center gap-4 font-sans text-h3 font-semibold"><Tile icon={optionIcons[i]} />{option.label}</h3>
              <p className={`mt-5 ${body}`}>{option.body}</p>
            </div>
          ))}
          <div className="flex items-center gap-x-7 gap-y-4 rounded-card bg-amber p-card-lg text-white max-md:flex-col max-md:items-start md:col-span-2">
            <VerdictIcon className="size-10 shrink-0" strokeWidth={1.5} aria-hidden />
            <p className="shrink-0 font-sans text-h4 font-semibold">{c.verdict.label}</p>
            <p className="text-body leading-relaxed">{c.verdict.body}</p>
          </div>
        </div>
      </Reveal>
    </Band>
  );
}

function Outcomes({ content, look }: Props) {
  const { kind, photo, icons } = look.outcomes;
  const o = content.outcomes;
  const label = "What better looks like";
  const intro = <p className="text-body leading-relaxed text-oninverse/80">{o.intro}</p>;
  const cards = o.items.map((item, i) => <li key={item.title}><GlowCard i={i} icon={icons[i]} title={item.title} body={item.body} /></li>);

  if (kind === "side") {
    return (
      <Band dark>
        <AiUgcGlow>
          <Split ratio="4/8" sticky>
            <Reveal><Heading label={label} light title={o.title} /><div className="mt-5">{intro}</div></Reveal>
            <Reveal><ul className="ugc-stagger grid gap-grid md:grid-cols-2">{cards}</ul></Reveal>
          </Split>
        </AiUgcGlow>
      </Band>
    );
  }
  return (
    <Band dark className="relative overflow-hidden">
      {kind === "photo" && (
        // The wide shot of /about-us: the picture fades into the band behind the words.
        <div className="absolute right-[calc(50%-50vw)] top-0 h-[27rem] w-[min(58vw,62rem)] opacity-85 mask-intersect [mask-image:linear-gradient(90deg,transparent,#000_60%),linear-gradient(0deg,transparent,#000_65%)] max-lg:hidden">
          <Fill photo={photo!} sizes="(max-width: 1024px) 1px, 58vw" />
        </div>
      )}
      <Reveal className="relative">
        {kind === "photo" ? (
          <div className="lg:w-[46%] lg:pb-6"><Heading label={label} light title={o.title} /><div className="mt-5">{intro}</div></div>
        ) : (
          <Intro label={label} light title={o.title}>{intro}</Intro>
        )}
        <AiUgcGlow><ul className="ugc-stagger mt-header grid gap-grid lg:grid-cols-3">{cards}</ul></AiUgcGlow>
      </Reveal>
    </Band>
  );
}

function Media({ content, look }: Props) {
  const { kind, imagePosition, journey } = look.media;
  const m = content.media;
  const second = { src: m.imageSrc, alt: m.imageAlt ?? m.imageTitle, position: imagePosition };
  const screen = { src: m.screenSrc, alt: m.screenAlt ?? m.screenTitle };
  // A report or a page: whole, on the brand mat, never cropped.
  const mat = (photo: Photo) => (
    <div className="law-art relative h-full overflow-hidden rounded-card">
      <Image src={photo.src} alt={photo.alt} fill sizes="(max-width: 1024px) 100vw, 58vw" className="object-contain p-[4%] drop-shadow-[0_18px_30px_rgb(0_0_0/0.22)]" />
    </div>
  );

  return (
    <Band>
      <Reveal>
        <Intro label={m.eyebrow} title={m.title}><p className={body}>{m.body}</p></Intro>
        {m.journey && (
          <ol className="ugc-glow mt-header grid gap-3 rounded-card bg-inverse p-4 text-oninverse sm:grid-cols-2 lg:flex" style={{ "--from-x": "100%" } as CSSProperties}>
            {m.journey.map((step, i) => {
              const Icon = journey![i];
              return (
                <li key={step} className="flex flex-1 items-center gap-3">
                  <span className="flex flex-1 items-center gap-3 rounded-full bg-oninverse/10 py-2 pl-2 pr-5 text-body font-semibold lg:justify-center">
                    <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-amber text-white" aria-hidden><Icon className="size-5" strokeWidth={1.75} /></span>
                    {step}
                  </span>
                  {i < m.journey!.length - 1 && <ArrowRight className="size-5 shrink-0 text-oninverse/70 max-lg:hidden" aria-hidden />}
                </li>
              );
            })}
          </ol>
        )}
        {kind === "trio" ? (
          <ol className="mt-header grid gap-grid md:grid-cols-3">
            {[review, second, screen].map((photo, i) => {
              const Icon = journey![i];
              const [name, text] = m.captions![i];
              return (
                <li key={photo.src} className="overflow-hidden rounded-card border border-line">
                  <div className="aspect-[4/3] [&>div]:rounded-none">{i === 0 ? <div className="relative h-full"><Fill photo={photo} sizes="(max-width: 768px) 100vw, 33vw" /></div> : mat(photo)}</div>
                  <p className="flex items-center gap-4 p-5 text-body leading-snug text-ink/75">
                    <Tile icon={Icon} />
                    <span><span className="font-semibold text-ink">{name}:</span> {text}</span>
                  </p>
                </li>
              );
            })}
          </ol>
        ) : (
          <div className={`grid grid-cols-1 gap-grid lg:grid-cols-12 ${m.journey ? "mt-[var(--gap-grid)]" : "mt-header"}`}>
            <div className={`max-lg:aspect-[3/2] lg:col-span-7 lg:row-span-2 ${kind === "wide-right" ? "lg:col-start-6 lg:row-start-1" : ""}`}>{mat(screen)}</div>
            {[review, second].map((photo) => (
              <div key={photo.src} className={`relative aspect-[2/1] overflow-hidden rounded-card max-lg:aspect-[16/9] lg:col-span-5 ${kind === "wide-right" ? "lg:col-start-1" : ""}`}>{photo.position ? <Fill photo={photo} sizes="(max-width: 1024px) 100vw, 42vw" /> : mat(photo)}</div>
            ))}
          </div>
        )}
      </Reveal>
    </Band>
  );
}

const Num = ({ n }: { n: number }) => <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-amber font-sans text-body font-semibold tabular-nums text-white" aria-hidden>{n}</span>;

function Approach({ content, look }: Props) {
  const a = content.approach;
  const label = "A clear first move";
  const intro = <p className={body}>{a.intro}</p>;

  if (look.approach.kind === "panel") {
    return (
      <Band id="approach">
        <Reveal>
          <PointPanel aside={<><Heading label={label} title={a.title} /><div className="mt-5">{intro}</div></>} items={a.steps.map((step, i) => ({ ...step, mark: <Num n={i + 1} /> }))} />
        </Reveal>
      </Band>
    );
  }
  if (look.approach.kind === "stage") {
    const photos = look.approach.photos;
    return (
      <Band id="approach">
        <Reveal><Intro label={label} title={a.title}>{intro}</Intro></Reveal>
        <div className="mt-header"><StoryStage frames={a.steps.map((step, i) => ({ src: photos[i].src, alt: photos[i].alt, position: "object-[50%_30%]", title: step.title, text: step.body }))} /></div>
      </Band>
    );
  }
  return (
    <Band id="approach">
      <Reveal>
        <Intro label={label} title={a.title}>{intro}</Intro>
        <ol className="mt-header grid gap-grid md:grid-cols-2 xl:grid-cols-4">
          {a.steps.map((step, i) => (
            <li key={step.title} className="relative rounded-card border border-line p-card-lg">
              {i < a.steps.length - 1 && <span aria-hidden className="absolute -right-[calc(var(--gap-grid)/2+1rem)] top-[calc(var(--card-pad-lg)+6px)] z-10 flex size-8 items-center justify-center rounded-full border border-line bg-surface text-amber-deep max-xl:hidden"><ArrowRight className="size-4" /></span>}
              <Num n={i + 1} />
              <h3 className="mt-5 font-sans text-h4 font-semibold">{step.title}</h3>
              <p className={`mt-2.5 ${body}`}>{step.body}</p>
            </li>
          ))}
        </ol>
      </Reveal>
    </Band>
  );
}

function Services({ content, look }: Props) {
  const s = content.services;
  const wide = look.services === "wide";
  return (
    <Band>
      <Reveal>
        <Intro label="Connected services" title={s.title}><p className={body}>{withLinks(s.intro)}</p></Intro>
        {look.services === "glow" ? (
          <AiUgcGlow>
            <ul className="ugc-stagger mt-header grid gap-grid md:grid-cols-2">
              {s.items.map((item, i) => (
                <li key={item.href}>
                  <GlowCard i={i} icon={serviceLooks[item.href].icon} title={item.title} body={item.body}>
                    <Button href={item.href} variant="secondary">{item.cta ?? item.title}</Button>
                  </GlowCard>
                </li>
              ))}
            </ul>
          </AiUgcGlow>
        ) : (
          <ul className={`mt-header grid gap-grid ${wide ? "lg:grid-cols-2" : "sm:grid-cols-2 xl:grid-cols-4"}`}>
            {s.items.map((item) => (
              <li key={item.href} className={`group flex flex-col overflow-hidden rounded-card border border-line transition-colors duration-300 hover:border-amber ${wide ? "sm:flex-row" : ""}`}>
                <div className={`relative shrink-0 overflow-hidden ${wide ? "max-sm:aspect-[3/2] sm:w-[42%]" : "aspect-[3/2]"}`}>
                  <Image src={serviceLooks[item.href].photo} alt="" fill sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 25vw" className="object-cover transition-transform duration-700 ease-out group-hover:scale-105 motion-reduce:transition-none" />
                </div>
                <div className={`flex flex-1 flex-col items-start ${wide ? "p-card-lg" : "p-card"}`}>
                  <h3 className="font-sans text-h4 font-semibold">{item.title}</h3>
                  <p className={`mt-2.5 ${body}`}>{item.body}</p>
                  <div className="mt-auto pt-5"><TextLink href={item.href} className="inline! [&>svg]:ml-2 [&>svg]:inline">{item.cta ?? item.title}</TextLink></div>
                </div>
              </li>
            ))}
          </ul>
        )}
      </Reveal>
    </Band>
  );
}

function Fit({ content, look }: Props) {
  const f = content.fit;
  const intro = <p className={body}>{f.intro ?? "A useful first conversation should establish this honestly, before anyone proposes a programme."}</p>;
  const lists = [
    { title: "A good basis to start", items: f.good, Icon: Check, good: true },
    { title: "Worth resolving first", items: f.notYet, Icon: CircleAlert, good: false },
  ];

  if (look.fit === "tiles") {
    return (
      <Band>
        <Reveal>
          <Split ratio="4/8" sticky>
            <div><Heading label="Fit matters" title={f.title} /><div className="mt-5">{intro}</div></div>
            <div className="grid gap-grid md:grid-cols-2">
              {lists.map(({ title, items, Icon, good }) => (
                <div key={title} className={`rounded-card p-card ${good ? "bg-soft dark:bg-oninverse/[0.07]" : "border border-line"}`}>
                  <h3 className="font-sans text-h4 font-semibold">{title}</h3>
                  <ul className="mt-5 grid gap-3">
                    {items.map((item) => (
                      <li key={item} className={`flex items-center gap-4 rounded-[12px] p-4 text-body font-medium leading-snug ${good ? "bg-surface" : "bg-ink/[0.045]"}`}>
                        <span className={`flex size-9 shrink-0 items-center justify-center rounded-[9px] ${good ? "bg-amber text-white" : "bg-ink/[0.07] text-ink/80"}`} aria-hidden><Icon className="size-5" strokeWidth={2} /></span>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </Split>
        </Reveal>
      </Band>
    );
  }
  return (
    <Band>
      <Reveal>
        <Intro label="Fit matters" title={f.title}>{intro}</Intro>
        {/* The two cards of the comparison on /ai-ugc-video-ads: each name sits in a corner cut out of its card. */}
        <AiUgcGlow>
          <div className="mt-header grid gap-grid lg:grid-cols-2">
            {lists.map(({ title, items, Icon, good }) => (
              <div key={title} className={`ugc-glow relative rounded-card p-card-lg pt-0 [--from-x:100%] ${good ? "bg-inverse text-oninverse" : "ugc-glow--soft bg-soft"}`}>
                <h3 className="ugc-notch relative -ml-[var(--card-pad-lg)] flex min-h-14 w-fit items-center pb-4 pl-[var(--card-pad-lg)] pr-6 font-sans text-h3 font-semibold text-ink max-sm:min-h-12 max-sm:pb-3 max-sm:pr-4">{title}</h3>
                <ul className="mt-8 grid gap-4 text-body font-medium leading-snug">
                  {items.map((item) => (
                    <li key={item} className="flex items-start gap-4">
                      <span className={`-mt-0.5 flex size-7 shrink-0 items-center justify-center rounded-full ${good ? "bg-amber text-white" : "bg-surface text-amber-deep"}`} aria-hidden><Icon className="size-4" strokeWidth={2.25} /></span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </AiUgcGlow>
      </Reveal>
    </Band>
  );
}

function Proof({ content }: Props) {
  if (!CASE_STUDIES_LIVE) return null;
  return (
    <Band>
      <Reveal>
        <Intro label="Relevant proof" title={content.proof.title}>
          <p className={body}>{content.proof.body}</p>
          <div className="mt-7 flex flex-wrap gap-3 max-sm:flex-col">
            {content.proof.links.map((link, index) => (
              <Button key={link.href} href={link.href} variant={index === 0 ? "primary" : "secondary"} data-event={`${content.slug}_proof_${index === 0 ? "primary" : "secondary"}_click`}>{link.label}</Button>
            ))}
          </div>
        </Intro>
      </Reveal>
    </Band>
  );
}

function FaqAndNext({ content }: Props) {
  const currentIndex = solutionOrder.indexOf(content.slug as (typeof solutionOrder)[number]);
  const nextSlugs = solutionOrder.filter((slug) => slug !== content.slug).slice(currentIndex % 2, currentIndex % 2 + 2);
  return (
    <Band>
      <Reveal>
        <Split ratio="4/8" sticky>
          <div>
            <Heading label="Questions before you enquire" title={content.faqTitle ?? "Straight answers"} />
            <p className={`mt-5 ${body}`}>If the right answer depends on your circumstances, we say so.</p>
          </div>
          <Accordion items={content.faq} group={`${content.slug}-faq`} />
        </Split>
      </Reveal>
      <Reveal className="mt-[var(--section-y)]">
        <p className="font-sans text-h3 font-semibold">You may also be trying to</p>
        <div className="mt-6 grid gap-grid md:grid-cols-2">
          {nextSlugs.map((slug) => {
            const item = solutions[slug];
            return (
              <Link key={slug} href={`/solutions/${slug}`} className="group relative isolate flex min-h-64 items-end justify-between gap-6 overflow-hidden rounded-card bg-inverse p-card-lg text-white">
                <span className="absolute inset-0 -z-10">
                  <Fill photo={{ ...looks[slug].hero, alt: "" }} sizes="(max-width: 768px) 100vw, 50vw" className="transition-transform duration-700 ease-out group-hover:scale-105 motion-reduce:transition-none" />
                  <span className="absolute inset-0 bg-linear-to-t from-black/90 via-black/65 to-black/25" />
                </span>
                <span>
                  <span className="block text-body font-medium text-white/85">{navLabels[`/solutions/${slug}`]}</span>
                  <span className="mt-1.5 block font-sans text-h4 font-semibold leading-snug">{`${item.title} ${item.titleAccent}`}</span>
                </span>
                <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-amber text-white transition-transform duration-300 group-hover:translate-x-1" aria-hidden><ArrowRight className="size-5" /></span>
              </Link>
            );
          })}
        </div>
      </Reveal>
    </Band>
  );
}

export function SolutionPage({ content }: { content: SolutionPageContent }) {
  const props = { content, look: looks[content.slug] };
  return (
    <>
      <Hero {...props} />
      <Definition {...props} />
      <Problem {...props} />
      <Comparison {...props} />
      <Outcomes {...props} />
      <Media {...props} />
      <Approach {...props} />
      <Services {...props} />
      <Fit {...props} />
      <Proof {...props} />
      <AboutTeam event={content.slug} />
      <FaqAndNext {...props} />
    </>
  );
}

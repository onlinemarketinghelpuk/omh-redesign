"use client";

import { useEffect, useId, useRef, useState } from "react";
import Image from "@/components/ui/SiteImage";
import { ChevronLeft, ChevronRight, Phone, Search } from "lucide-react";
import { DemoViewer } from "@/components/DemoViewer";
import { GalleryImage } from "@/components/GalleryImage";
import portfolioDemos from "@/lib/content/portfolio-demos.json";
import { Split } from "@/components/ui/Split";
import { Field } from "@/components/ui/Field";
import { Button, TextLink } from "@/components/ui/Button";
import { CheckIcon as Check } from "@/components/services/ServicePrimitives";
import { HighlightedText } from "@/components/ui/SectionHeader";
import { Honeypot, sendEnquiry } from "@/lib/send-enquiry";
import { company } from "@/lib/content/nav";
import { lawFirmPpc as c } from "@/lib/content/law-firm-ppc-oldv2";

/* Interactive parts of /law-firm-ppc (v2; the page as it was is in LawFirmPpcInteractiveOldv1.tsx). Tab panels are rendered and hidden rather than unmounted, so every word stays
   in the HTML (same as AboutTabs). */

const controlCls = "min-h-12 w-full rounded-input border-[1.5px] border-line bg-surface px-3.5 text-body text-ink";
const labelCls = "text-label font-semibold text-ink";

function Select({ label, options }: { label: string; options: readonly string[] }) {
  const id = useId();
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className={labelCls}>
        {label}
        <span className="text-error" aria-hidden> *</span>
      </label>
      <select id={id} name={label} required defaultValue="" className={controlCls}>
        <option value="" disabled>Select…</option>
        {options.map((o) => <option key={o}>{o}</option>)}
      </select>
    </div>
  );
}

/* Hero enquiry card. Posts to /api/enquiry like every other form. */
export function LawPpcEnquiryForm() {
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  // md:max-lg:col-span-2: PageHero lays media and proof two-up on tablets and this page has no proof, so the form takes the row.
  const card = "rounded-card border border-line bg-surface p-7 shadow-[0_36px_90px_-42px_rgb(0_0_0/0.48)] max-sm:p-6 md:max-lg:col-span-2";

  if (sent) {
    return (
      <div id="enquire" className={card} role="status">
        <h2 className="font-sans text-h3 font-semibold"><HighlightedText text="Review request received" highlight="received" /></h2>
        <p className="mt-3 text-body leading-relaxed text-ink/75">
          Thank you. Our paid search lead will review your enquiry and come back within one working day. Prefer to talk now? Call{" "}
          <a href={company.phoneHref} className="font-semibold text-ink hover:text-amber-deep">{company.phoneDisplay}</a>.
        </p>
        <div className="mt-5 rounded-[10px] bg-warm p-4">
          <p className="text-body font-semibold">What happens next:</p>
          <ol className="mt-2 grid list-inside list-decimal gap-1.5 text-body text-ink/75">
            {c.form.next.map((x) => <li key={x}>{x}</li>)}
          </ol>
        </div>
      </div>
    );
  }

  return (
    <form
      id="enquire"
      data-event="law_ppc_form_submit"
      className={`${card} scroll-mt-28`}
      onSubmit={async (e) => {
        e.preventDefault();
        setSending(true);
        setError(null);
        const result = await sendEnquiry(e.currentTarget, "Law firm PPC review");
        setSending(false);
        if (!result.ok) return setError(result.message);
        setSent(true);
      }}
    >
      <p className="eyebrow text-amber-deep">{c.form.eyebrow}</p>
      <h2 className="mt-3 font-sans text-h3 font-semibold"><HighlightedText text={c.form.title} highlight={c.form.accent} /></h2>

      <div className="mt-5 grid gap-x-4 gap-y-3.5 sm:grid-cols-2 lg:max-xl:grid-cols-1">
        <Field label="Full name" required autoComplete="name" placeholder="Jane Smith" />
        <Field label="Work email" type="email" required autoComplete="email" placeholder="jane@yourfirm.co.uk" />
        <div className="sm:col-span-2 lg:max-xl:col-span-1">
          <Field label="Phone number" type="tel" required autoComplete="tel" placeholder="07123 456789" />
        </div>
        <Select label="Practice area" options={c.form.practiceAreas} />
        <Select label="Monthly ad budget" options={c.form.budgets} />
      </div>

      <fieldset className="mt-4">
        <legend className={labelCls}>{c.form.callLabel}</legend>
        {/* Two bordered choices; the picked one takes the accent border, a warm tint and a tick dot (client, 14 Dec 2026). */}
        <div className="mt-2 grid grid-cols-2 gap-3">
          {c.form.callOptions.map((o, i) => (
            <label key={o} className="cursor-pointer">
              <input type="radio" name="Call preference" value={o} defaultChecked={i === 0} className="peer sr-only" />
              <span className="flex min-h-12 items-center justify-center gap-2.5 rounded-input border-[1.5px] border-line bg-surface px-2 text-center text-bsm font-semibold text-ink/70 transition-colors hover:border-amber/60 peer-checked:border-amber peer-checked:bg-amber/10 peer-checked:text-ink peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-amber [&>i]:size-3.5 [&>i]:rounded-full [&>i]:border-[1.5px] [&>i]:border-line peer-checked:[&>i]:border-[4px] peer-checked:[&>i]:border-amber">
                <i aria-hidden />
                {o}
              </span>
            </label>
          ))}
        </div>
      </fieldset>

      <Honeypot />
      <button type="submit" disabled={sending} className="button-motion btn-primary mt-5 w-full disabled:cursor-wait disabled:opacity-70">
        {sending ? "Sending…" : c.form.submit}
      </button>
      {error && <p role="alert" className="mt-4 text-body font-medium text-error">{error}</p>}
      <p className="mt-3 text-center text-sm leading-snug text-muted">{c.form.small}</p>
    </form>
  );
}

/* Six-tab service showcase on a dark band (PDF page 2): list on the left, the image and the detail on the right. Side
   by side (from 1024px) the list stays in view while the taller panel scrolls past it (client, 14 Dec 2026). */
export function LawPpcServiceTabs() {
  const [active, setActive] = useState(0);
  return (
    <Split ratio="5/7" gap={10} sticky className="mt-12">
      {/* Phones: compact number + title chips that swipe sideways (no scrollbar). Tablets: two columns. From 1024px:
          one column, kept in view beside the panel (client, 14 Dec 2026: the big swipe cards and scrollbar read badly). */}
      <div
        role="tablist"
        aria-label="PPC services"
        className="-mx-1 flex snap-x gap-2 overflow-x-auto px-1 pb-1 [scrollbar-width:none] sm:mx-0 sm:grid sm:grid-cols-2 sm:gap-2.5 sm:overflow-visible sm:px-0 sm:pb-0 lg:grid-cols-1 lg:content-start [&::-webkit-scrollbar]:hidden"
      >
        {c.services.items.map((s, i) => (
          <button
            key={s.title}
            type="button"
            role="tab"
            id={`lawppc-tab-${i}`}
            aria-selected={active === i}
            aria-controls={`lawppc-panel-${i}`}
            onClick={(e) => {
              setActive(i);
              e.currentTarget.scrollIntoView({ block: "nearest", inline: "nearest" });
              // With the list stuck beside a panel scrolled half out of view, bring the new panel's top back in.
              requestAnimationFrame(() => {
                const panel = document.getElementById(`lawppc-panel-${i}`);
                if (panel && panel.getBoundingClientRect().top < 80) {
                  const smooth = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
                  panel.scrollIntoView({ block: "start", behavior: smooth ? "smooth" : "auto" });
                }
              });
            }}
            className={`flex shrink-0 cursor-pointer snap-start items-center gap-3 rounded-card border px-3.5 py-3 text-left transition-colors sm:items-start sm:gap-4 sm:p-4 ${
              active === i ? "border-amber bg-oninverse/[0.08]" : "border-oninverse/15 hover:border-oninverse/40"
            }`}
          >
            <span className={`flex size-8 shrink-0 items-center justify-center rounded-full font-sans text-sm font-semibold tabular-nums ${active === i ? "bg-amber text-white" : "bg-oninverse/10 text-oninverse/70"}`}>
              {String(i + 1).padStart(2, "0")}
            </span>
            <span>
              <span className="block whitespace-nowrap font-sans text-base font-semibold sm:whitespace-normal sm:text-h4">{s.title}</span>
              <span className="mt-1 block font-body text-bsm text-oninverse/65 max-sm:hidden">{s.short}</span>
            </span>
          </button>
        ))}
      </div>

      <div>
        {c.services.items.map((s, i) => (
          <div
            key={s.title}
            role="tabpanel"
            id={`lawppc-panel-${i}`}
            aria-labelledby={`lawppc-tab-${i}`}
            hidden={active !== i}
            className="scroll-mt-28 rounded-card border border-amber/50 bg-oninverse/[0.04] p-7 max-sm:p-5"
          >
            {s.media === "legal-designs" ? (
              <LawPpcDesignCarousel />
            ) : (
              /* Real images in place of the drawn mock-ups (client, 14 Dec 2026). 3:2 frame: the dashboards are 3:2 and
                 are not cropped; the one square photo is anchored low so the two people stay in frame. */
              <div className="relative aspect-[3/2] overflow-hidden rounded-[10px] border border-oninverse/12 bg-oninverse/[0.06]">
                <Image
                  src={s.media.src}
                  alt={s.media.alt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 55vw"
                  className="object-cover"
                  style={"position" in s.media ? { objectPosition: s.media.position } : undefined}
                />
              </div>
            )}
            <p className="eyebrow mt-6 text-oninverse/55">Service {String(i + 1).padStart(2, "0")}</p>
            <h3 className="mt-2 font-sans text-h3 font-semibold">{s.title}</h3>
            <p className="mt-3 text-body leading-relaxed text-oninverse/75">{s.body}</p>
            {/* Two columns on wide screens keep the panel near one screen tall. */}
            <ul className="mt-5 grid gap-3 xl:grid-cols-2 xl:gap-x-6">
              {s.points.map((p) => (
                <li key={p} className="flex gap-3 text-body leading-snug text-oninverse/85">
                  <Check className="mt-0.5 size-4 shrink-0 text-[var(--accent-light)]" />
                  {p}
                </li>
              ))}
            </ul>
            <div className="mt-7">
              <Button href="/book-a-consultation" data-event={`law_ppc_service_${i + 1}_click`}>Get a free proposal</Button>
            </div>
          </div>
        ))}
      </div>
    </Split>
  );
}

/* Tab 2 ("Practice-area landing pages"): the six legal landing pages from the web design portfolio, one per slide.
   Same browser card as /website-designs: hovering (or focusing) a slide scrolls the full-page screenshot, and
   "View demo" opens the live page in a popup. Scroll-snap track, so it also swipes; the arrow buttons are 44px. Auto-advances every 5s (no dots). */
const legalDesigns = (portfolioDemos.find((p) => p.slug === "legal")?.items ?? []).map((d) => {
  const [name, about = ""] = d.alt.split(" legal website design: ");
  return { ...d, name, about };
});

function LawPpcDesignCarousel() {
  const track = useRef<HTMLUListElement>(null);
  const [index, setIndex] = useState(0);
  const n = legalDesigns.length;
  const go = (i: number) => {
    const el = track.current;
    if (!el) return;
    const smooth = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollTo({ left: ((i + n) % n) * el.clientWidth, behavior: smooth ? "smooth" : "auto" });
  };
  // Moves on by itself every 5 seconds, hover or not (client, 14 Dec 2026). It waits only while its tab is hidden
  // or a live demo is open in the popup. The step reads the track's position, so arrows and swipes keep it in step.
  useEffect(() => {
    const t = window.setInterval(() => {
      const el = track.current;
      if (!el || !el.offsetParent || document.querySelector("dialog[open]")) return;
      const cur = Math.round(el.scrollLeft / Math.max(1, el.clientWidth));
      const smooth = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      el.scrollTo({ left: ((cur + 1) % n) * el.clientWidth, behavior: smooth ? "smooth" : "auto" });
    }, 5000);
    return () => window.clearInterval(t);
  }, [n]);
  const arrow = "flex size-11 shrink-0 cursor-pointer items-center justify-center rounded-full border border-oninverse/20 text-oninverse transition-colors hover:border-amber hover:text-amber";

  return (
    <div role="region" aria-roledescription="carousel" aria-label="Law firm landing page designs">
      <ul
        ref={track}
        onScroll={(e) => setIndex(Math.round(e.currentTarget.scrollLeft / Math.max(1, e.currentTarget.clientWidth)))}
        className="flex snap-x snap-mandatory overflow-x-auto overscroll-x-contain [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {legalDesigns.map((d, i) => (
          <li key={d.demo} aria-roledescription="slide" aria-label={`${i + 1} of ${n}: ${d.name}`} className="w-full shrink-0 snap-start">
            <figure tabIndex={0} className="group overflow-hidden rounded-[10px] border border-oninverse/12 bg-surface text-ink focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber">
              <div aria-hidden className="flex items-center gap-1.5 border-b border-line px-4 py-2.5">
                <span className="size-2.5 rounded-full bg-ink/15" />
                <span className="size-2.5 rounded-full bg-ink/15" />
                <span className="size-2.5 rounded-full bg-ink/15" />
                <span className="ml-3 min-w-0 flex-1 truncate rounded-full bg-ink/[0.05] px-3 py-1 text-sm text-muted">{d.name}</span>
              </div>
              <div className="relative aspect-[16/10] overflow-hidden bg-surface [container-type:size]">
                {/* Whole-page screenshots: the scroll is slow, and stops when the bottom meets the frame. */}
                <GalleryImage
                  src={d.shot}
                  alt={d.alt}
                  width={d.width}
                  height={d.height}
                  sizes="(max-width: 1024px) 100vw, 55vw"
                  className="absolute inset-x-0 top-0 h-auto w-full transition-transform duration-700 ease-out group-hover:duration-[14000ms] group-hover:ease-in-out group-focus:duration-[14000ms] group-focus:ease-in-out motion-safe:group-hover:translate-y-[min(0px,calc(100cqh-100%))] motion-safe:group-focus:translate-y-[min(0px,calc(100cqh-100%))]"
                />
                <DemoViewer url={d.demo} title={d.alt} />
              </div>
            </figure>
          </li>
        ))}
      </ul>

      <div className="mt-4 flex items-center gap-3">
        <div className="min-w-0 flex-1">
          <p className="truncate font-sans text-base font-semibold text-oninverse">{legalDesigns[index]?.name}</p>
          <p className="truncate text-sm text-oninverse/60">{legalDesigns[index]?.about}</p>
        </div>
        <button type="button" className={arrow} onClick={() => go(index - 1)} aria-label="Previous design">
          <ChevronLeft className="size-5" aria-hidden />
        </button>
        <button type="button" className={arrow} onClick={() => go(index + 1)} aria-label="Next design">
          <ChevronRight className="size-5" aria-hidden />
        </button>
      </div>
    </div>
  );
}

/* Practice-area explorer (draft v2): pick an area, see the search and the ad, then the CPC range, the negatives we
   block on day 1 and the landing page angle. */
export function LawPpcPracticeExplorer() {
  const [active, setActive] = useState(0);
  return (
    <div className="mt-12">
      <div role="tablist" aria-label="Practice areas" className="-mx-1 flex snap-x gap-2.5 overflow-x-auto px-1 pb-2 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0 sm:pb-0">
        {c.practice.areas.map((a, i) => (
          <button
            key={a.name}
            type="button"
            role="tab"
            id={`lawarea-tab-${i}`}
            aria-selected={active === i}
            aria-controls={`lawarea-panel-${i}`}
            onClick={() => setActive(i)}
            className={`min-h-11 shrink-0 cursor-pointer snap-start rounded-[10px] border px-4 font-sans text-base font-semibold transition-colors ${
              active === i ? "border-inverse bg-inverse text-oninverse" : "border-line bg-surface hover:border-ink/40"
            }`}
          >
            {a.name}
          </button>
        ))}
      </div>

      {c.practice.areas.map((a, i) => (
        <div
          key={a.name}
          role="tabpanel"
          id={`lawarea-panel-${i}`}
          aria-labelledby={`lawarea-tab-${i}`}
          hidden={active !== i}
          className="mt-8 rounded-card border border-line bg-surface p-8 max-sm:p-5"
        >
          <Split ratio="7/5" gap={10}>
            <div data-mock className="rounded-[10px] border border-line bg-warm p-5 max-sm:p-4">
              <div className="flex items-center gap-2.5 rounded-full border border-line bg-surface px-4 py-2.5 text-body">
                <Search className="size-4 shrink-0 text-amber-deep" aria-hidden="true" />
                <span className="font-medium">{a.query}</span>
              </div>
              <div className="mt-4 rounded-[10px] border border-line bg-surface p-5 max-sm:p-4">
                <p className="text-sm text-muted">
                  <span className="font-semibold text-ink">Sponsored</span> · {a.url}
                </p>
                <p className="mt-1.5 font-sans text-h4 font-semibold leading-snug text-amber-deep">{a.headline}</p>
                <p className="mt-1.5 text-body leading-relaxed text-ink/70">{a.ad}</p>
                <p className="mt-3 flex flex-wrap gap-x-3 gap-y-1 border-b border-line pb-3 text-sm font-semibold text-amber-deep">
                  {a.sitelinks.map((x, j) => (
                    <span key={x}>{j > 0 && <span aria-hidden className="mr-3 text-muted">·</span>}{x}</span>
                  ))}
                </p>
                <p className="mt-3 flex items-center gap-1.5 text-sm font-semibold">
                  <Phone className="size-3.5 text-amber-deep" aria-hidden="true" />
                  Call {company.phoneDisplay} · Open today until 17:30
                </p>
              </div>
            </div>
            <div className="grid content-start gap-6">
              <div>
                <p className="eyebrow text-muted">Typical UK CPC range</p>
                <p className="mt-1.5 font-sans text-h3 font-semibold text-amber-deep">{a.cpc}</p>
              </div>
              <div>
                <p className="eyebrow text-muted">Top negative keywords we block on day 1</p>
                <ul className="mt-2.5 flex flex-wrap gap-2">
                  {a.negatives.map((n) => (
                    <li key={n} className="rounded-[8px] border border-line bg-warm px-3 py-1 text-bsm font-medium">− {n}</li>
                  ))}
                </ul>
              </div>
              <div>
                <p className="eyebrow text-muted">Recommended landing page angle</p>
                <p className="mt-1.5 text-body leading-relaxed">{a.angle}</p>
              </div>
              <div>
                <TextLink href="#enquire" data-event="law_ppc_practice_click">Get a {a.name} PPC plan</TextLink>
              </div>
            </div>
          </Split>
        </div>
      ))}
    </div>
  );
}

/* Forecast maths from the client's draft: clicks = spend / CPC range, enquiries = clicks × conversion range. */
export function forecast(spend: number, cpc: readonly number[], cvr: readonly number[]) {
  const clicksLow = Math.round(spend / cpc[1]);
  const clicksHigh = Math.round(spend / cpc[0]);
  const leadsLow = Math.max(4, Math.round(clicksLow * cvr[0]));
  const leadsHigh = Math.max(leadsLow + 4, Math.round(clicksHigh * cvr[1]));
  return { clicks: [clicksLow, clicksHigh], leads: [leadsLow, leadsHigh], cpl: [Math.round(spend / leadsHigh), Math.round(spend / leadsLow)] };
}

/* Lead forecast (draft v2): practice area and budget on the left, spend / enquiries / cost per enquiry on the right. */
export function LawPpcForecast() {
  const f0 = c.offer.forecast;
  const [area, setArea] = useState(0);
  const [spend, setSpend] = useState(3000);
  const areaId = useId();
  const spendId = useId();
  const b = f0.benchmarks[area];
  const f = forecast(spend, b.cpc, b.cvr);
  const cpl = Math.round(spend / ((f.leads[0] + f.leads[1]) / 2));
  const gbp = (n: number) => `£${n.toLocaleString("en-GB")}`;

  return (
    <div className="mt-16 rounded-card border border-line bg-warm p-10 max-sm:p-5">
      <Split ratio="5/7" align="center" gap={10}>
        <div>
          <p className="eyebrow flex items-center gap-2.5 text-amber-deep">
            <span aria-hidden className="size-2 shrink-0 rounded-full bg-amber" />
            {f0.label}
          </p>
          <h3 className="mt-3 font-sans text-h3 font-semibold">{f0.title}</h3>
          <div className="mt-6 flex flex-col gap-1.5">
            <label htmlFor={areaId} className={labelCls}>Select Practice Area</label>
            <select id={areaId} value={area} onChange={(e) => setArea(Number(e.target.value))} className={controlCls}>
              {f0.benchmarks.map((x, i) => <option key={x.name} value={i}>{x.name}</option>)}
            </select>
          </div>
          <div className="mt-6">
            <div className="flex items-baseline justify-between">
              <label htmlFor={spendId} className={labelCls}>Monthly Ad Budget</label>
              <output htmlFor={spendId} className="font-sans text-h3 font-semibold text-amber-deep">{gbp(spend)}</output>
            </div>
            <input
              id={spendId}
              type="range"
              min={1500}
              max={10000}
              step={500}
              value={spend}
              onChange={(e) => setSpend(Number(e.target.value))}
              className="mt-3 h-11 w-full cursor-pointer accent-amber"
            />
            <div className="flex justify-between text-bsm text-muted"><span>£1,500</span><span>£5,000</span><span>£10,000</span></div>
          </div>
        </div>
        <div className="rounded-card border border-line bg-surface p-7 max-sm:p-5" aria-live="polite">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line pb-3">
            <p className="text-body font-semibold">OMH Forecast · <span className="text-amber-deep">{b.name}</span></p>
            <p className="text-bsm text-muted">UK Indicative Model</p>
          </div>
          <dl className="mt-6 grid gap-4 sm:grid-cols-3">
            {([
              ["You spend", gbp(spend), "per month", false],
              ["Estimated enquiries", `${f.leads[0]}–${f.leads[1]}`, "qualified calls & forms", true],
              ["Indicative cost", `~${gbp(cpl)}`, "per enquiry", false],
            ] as const).map(([l, v, sub, hot]) => (
              <div key={l} className={`flex flex-col rounded-[10px] border bg-warm p-4 ${hot ? "border-amber/50" : "border-line"}`}>
                <dt className="text-bsm text-muted">{l}</dt>
                <dd className={`mt-1 font-sans text-h3 font-semibold tabular-nums ${hot ? "text-amber-deep" : ""}`}>{v}</dd>
                <dd className="text-bsm text-muted">{sub}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-6 text-bsm leading-relaxed text-muted"><strong className="text-ink">Honest note:</strong> {f0.note}</p>
        </div>
      </Split>
    </div>
  );
}

/* "How it works" ring (PDF page 4 effect). A dot travels the dashed ring from step to step; the step whose border it
   reaches turns active (accent border, filled number) and the faded centre photo changes to that step's image. Clicking
   a step sends the dot there, then it carries on. Reduced motion: the dot stays put and jumps on click.
   Behind the dot, an accent arc marks the way from step 1: it grows with the dot all the way round, fills the ring
   when the dot is back at step 1, then starts again.
   One clock moves everything (client, 14 Dec 2026: the dot, a CSS transition, and the trail, a separate animation,
   drifted apart, so the trail jumped ahead at each step and stalled). Each animation frame works out the dot's angle
   and writes it to the dot and the arc; the step turns active when that same angle reaches the card's border. The
   loop runs only while the ring is on screen. */
const STEP_MS = 3200;

export function LawPpcJourneyRing() {
  const steps = c.journey.steps;
  const n = steps.length;
  const deg = 360 / n;
  const [active, setActive] = useState(0);
  const activeRef = useRef(0);
  const ringRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const dotRef = useRef<SVGGElement>(null);
  const arcRef = useRef<SVGCircleElement>(null);
  // The dot's angle, degrees clockwise from step 1, never wrapped (so it never runs backwards): it goes from `from` to
  // `to` over `dur` ms from `start`; the target step turns active once the angle reaches `touch`.
  const move = useRef({ from: 0, to: 0, start: 0, dur: 0, touch: 0, pausedAt: 0 });
  const autoRef = useRef(false);

  // Share of a step's travel left when the dot touches card i's border (client, 13 Dec 2026: a step turns active
  // when the dot reaches its edge, not its middle). Walks back along the ring from the card's centre until the dot
  // (7px radius) leaves the card's box, using the card's real size.
  const lead = (i: number) => {
    const box = ringRef.current;
    const card = cardRefs.current[i];
    if (!box || !card) return 0;
    const r = 0.41 * box.offsetWidth;
    const w = card.offsetWidth / 2 + 7;
    const h = card.offsetHeight / 2 + 7;
    const span = (2 * Math.PI) / n;
    const at = (-90 + deg * i) * (Math.PI / 180);
    let d = 0;
    while (d < span && Math.abs(r * (Math.cos(at - d) - Math.cos(at))) <= w && Math.abs(r * (Math.sin(at - d) - Math.sin(at))) <= h) d += 0.002;
    return Math.min(d / span, 0.9);
  };

  const stepAt = (angle: number) => ((Math.round(angle / deg) % n) + n) % n;

  const mark = (i: number) => {
    if (activeRef.current === i) return;
    activeRef.current = i;
    setActive(i);
  };

  // Send the dot from `from` to `to` over `dur` ms (layout is read here, once per move, never per frame).
  const plan = (from: number, to: number, dur: number, now: number) => {
    const m = move.current;
    m.from = from;
    m.to = to;
    m.dur = dur;
    m.start = now;
    m.touch = to - lead(stepAt(to)) * deg;
  };

  // Dot and arc for one angle. The arc is the angle within the current lap; back at step 1 after a lap it shows the
  // full ring until the next move starts.
  const paint = (angle: number) => {
    dotRef.current?.setAttribute("transform", `rotate(${angle} 50 50)`);
    let lap = angle % 360;
    if (lap < 1e-6 && angle > 0) lap = 360;
    arcRef.current?.setAttribute("stroke-dasharray", `${lap} 360`);
  };

  useEffect(() => {
    autoRef.current = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (autoRef.current) plan(0, deg, STEP_MS, performance.now()); // on load the dot sets off for step 2 at once
    let raf = 0;
    const frame = (now: number) => {
      const m = move.current;
      const p = m.dur > 0 ? Math.min(1, (now - m.start) / m.dur) : 1;
      const angle = m.from + (m.to - m.from) * p;
      if (angle >= m.touch) mark(stepAt(m.to));
      paint(angle);
      if (p >= 1 && autoRef.current) plan(m.to, m.to + deg, STEP_MS, now);
      raf = requestAnimationFrame(frame);
    };
    // Run only while the ring is on screen (it is display:none under 1024px, so phones never run it). A pause keeps
    // the move's progress: the clock resumes where it stopped.
    const io = new IntersectionObserver(([entry]) => {
      const m = move.current;
      if (entry.isIntersecting && !raf) {
        if (m.pausedAt) m.start += performance.now() - m.pausedAt;
        m.pausedAt = 0;
        raf = requestAnimationFrame(frame);
      } else if (!entry.isIntersecting && raf) {
        cancelAnimationFrame(raf);
        raf = 0;
        m.pausedAt = performance.now();
      }
    });
    if (ringRef.current) io.observe(ringRef.current);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps -- plan, paint and mark read refs only
  }, [n, deg]);

  // Click: from wherever the dot is now, on to the next point on the ring that is step i (forwards only). `now` is the
  // click's timestamp, on the same clock as performance.now() and the animation frames.
  const pick = (i: number, now: number) => {
    const m = move.current;
    const p = m.dur > 0 ? Math.min(1, (now - m.start) / m.dur) : 1;
    const angle = m.from + (m.to - m.from) * p;
    let k = Math.ceil(angle / deg - 1e-6);
    while (((k % n) + n) % n !== i) k += 1;
    plan(angle, k * deg, autoRef.current ? STEP_MS : 0, now);
    mark(i);
    if (!autoRef.current) paint(k * deg);
  };

  return (
    <div ref={ringRef} className="relative mx-auto mt-12 hidden aspect-square w-full max-w-[860px] lg:block">
      {/* The ring, the progress arc and the dot share one 100-unit box (82% of the frame, centred), so the dot sits on
          the dashed line at every size. The arc and the dot start at 12 o'clock (step 1) and turn clockwise. */}
      <svg viewBox="0 0 100 100" className="absolute inset-[9%] size-[82%] overflow-visible" aria-hidden="true">
        <circle cx="50" cy="50" r="50" fill="none" stroke="currentColor" strokeWidth="0.25" strokeDasharray="1 1.4" className="text-ink/30" />
        <circle
          ref={arcRef}
          cx="50"
          cy="50"
          r="50"
          fill="none"
          pathLength={360}
          stroke="var(--accent)"
          strokeWidth="0.35"
          strokeDasharray="0 360"
          transform="rotate(-90 50 50)"
        />
        <g ref={dotRef} transform="rotate(0 50 50)">
          <circle cx="50" cy="0" r="2.4" fill="var(--accent)" fillOpacity={0.2} className="motion-safe:animate-[pulse_2.4s_ease-in-out_infinite]" />
          <circle cx="50" cy="0" r="1" fill="var(--accent)" />
        </g>
      </svg>

      {/* Faded photo: a radial mask softens the edges into the band, as in the reference. The incoming photo fades in
          while settling from 106% to 100% over the step; the outgoing one fades out and resets its zoom once hidden. */}
      <div className="absolute inset-[20%] [mask-image:radial-gradient(circle,#000_52%,transparent_71%)]">
        {steps.map(([t, , src], i) => (
          <Image
            key={t}
            src={src}
            alt=""
            fill
            sizes="520px"
            className={`object-cover transition-[opacity,scale] ease-out ${active === i ? "scale-100 opacity-100 duration-[1100ms,3200ms]" : "scale-[1.06] opacity-0 duration-[1100ms,0ms] delay-[0ms,1100ms]"}`}
          />
        ))}
      </div>

      <ol>
        {steps.map(([t, body], i) => {
          const angle = (-90 + (360 / n) * i) * (Math.PI / 180);
          const on = active === i;
          return (
            <li
              key={t}
              className="absolute w-[230px] -translate-x-1/2 -translate-y-1/2"
              style={{ left: `${50 + 41 * Math.cos(angle)}%`, top: `${50 + 41 * Math.sin(angle)}%` }}
            >
              <button
                ref={(el) => { cardRefs.current[i] = el; }}
                type="button"
                aria-pressed={on}
                onClick={(e) => pick(i, e.timeStamp)}
                className={`w-full cursor-pointer rounded-card border-2 bg-surface p-4 text-center transition-[border-color,box-shadow] duration-700 ease-out ${
                  on
                    ? "border-amber shadow-[0_24px_60px_-30px_color-mix(in_srgb,var(--accent)_55%,transparent)]"
                    : "border-line shadow-[0_24px_60px_-36px_rgb(0_0_0/0.35)] hover:border-ink/30"
                }`}
              >
                <span className={`mx-auto flex size-8 items-center justify-center rounded-full font-sans text-sm font-semibold transition-colors duration-700 ease-out ${on ? "bg-amber text-white" : "bg-inverse text-oninverse"}`}>
                  {i + 1}
                </span>
                <span className="mt-2.5 block font-sans text-base font-semibold">{t}</span>
                <span className="mt-1 block font-body text-bsm leading-snug text-ink/70">{body}</span>
              </button>
            </li>
          );
        })}
      </ol>
    </div>
  );
}

/* The problem section's statement graphic (client's image, lettering baked in, so never cropped). Smaller, with a
   soft shadow; it tilts toward the pointer with a light glare, straightens on hover, and the searches an unfiltered
   account pays for float around it (client, 13 Dec 2026; no strike-through on hover since 14 Dec 2026).
   Reduced motion: no tilt or drift.
   The image's corners outside its own drawn border are transparent, so the shadow (a drop-shadow, which follows that
   shape) and the glare (clipped to the same curve) never show a second, square card on hover (client, 14 Dec 2026:
   the old rounded overflow clip and box-shadow came apart from the drawn card while it tilted). */
export function LawPpcStatement() {
  const ref = useRef<HTMLDivElement>(null);
  const st = c.problem.statement;
  const set = (x: number, y: number) => {
    const el = ref.current;
    if (!el) return;
    el.style.setProperty("--rx", `${(-y * 8).toFixed(2)}deg`);
    el.style.setProperty("--ry", `${(x * 10).toFixed(2)}deg`);
    el.style.setProperty("--gx", `${((x + 0.5) * 100).toFixed(1)}%`);
    el.style.setProperty("--gy", `${((y + 0.5) * 100).toFixed(1)}%`);
  };
  // Right-hand chips hang 56px/32px past the graphic only from xl: between 640 and 1279px the graphic sits near the
  // viewport's right edge and the top-right chip pushed the page 16-24px wider than the screen (sideways scroll).
  const chips = ["-left-14 top-1", "-right-4 top-14 xl:-right-14", "-left-10 -bottom-3", "-right-2 -bottom-3 xl:-right-8"];
  return (
    <div
      className="group/st relative mx-auto w-full max-w-[460px] py-8 [perspective:1200px]"
      onPointerMove={(e) => {
        if (e.pointerType !== "mouse" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
        const r = e.currentTarget.getBoundingClientRect();
        set((e.clientX - r.left) / r.width - 0.5, (e.clientY - r.top) / r.height - 0.5);
      }}
      onPointerLeave={() => set(0, 0)}
    >
      <div
        ref={ref}
        className="law-statement relative transition-[transform,filter] duration-500 ease-out [transform:rotate(-2deg)_rotateX(var(--rx,0deg))_rotateY(var(--ry,0deg))] group-hover/st:[transform:rotate(0deg)_rotateX(var(--rx,0deg))_rotateY(var(--ry,0deg))] motion-reduce:transition-none"
      >
        <Image src={st.src} alt={st.alt} width={st.width} height={st.height} sizes="460px" className="h-auto w-full" />
        <span
          aria-hidden
          className="law-statement__glare pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover/st:opacity-100"
          style={{ background: "radial-gradient(circle at var(--gx,50%) var(--gy,50%), rgb(255 255 255 / 0.4), transparent 50%)" }}
        />
      </div>
      <ul aria-hidden className="max-sm:hidden">
        {c.problem.blocked.map((b, i) => (
          <li
            key={b}
            className={`absolute ${chips[i % chips.length]} whitespace-nowrap rounded-full border border-line bg-surface px-3.5 py-1.5 text-sm font-semibold text-ink/80 shadow-[0_10px_24px_-16px_rgb(0_0_0/0.35)] motion-safe:animate-[cs-drift_5s_ease-in-out_infinite]`}
            style={{ animationDelay: `${i * -1.2}s` }}
          >
            <span className="text-amber-deep">−</span>{" "}
            <span>{b}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

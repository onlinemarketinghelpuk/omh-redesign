"use client";

/* oldv1 copy for /law-firm-ppc-oldv1 (10 Dec 2026). Frozen: do not edit. */

import { useEffect, useId, useRef, useState } from "react";
import Image from "@/components/ui/SiteImage";
import { Search } from "lucide-react";
import { Split } from "@/components/ui/Split";
import { Field } from "@/components/ui/Field";
import { Button, TextLink } from "@/components/ui/Button";
import { CheckIcon as Check } from "@/components/services/ServicePrimitives";
import { HighlightedText } from "@/components/ui/SectionHeader";
import { Honeypot, sendEnquiry } from "@/lib/send-enquiry";
import { company } from "@/lib/content/nav";
import { lawFirmPpc as c } from "@/lib/content/law-firm-ppc-oldv1";

/* Interactive parts of /law-firm-ppc. Tab panels are rendered and hidden rather than unmounted, so every word stays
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
  const card = "rounded-card border border-line bg-surface p-8 shadow-[0_36px_90px_-42px_rgb(0_0_0/0.48)] max-sm:p-6 md:max-lg:col-span-2";

  if (sent) {
    return (
      <div id="enquire" className={card} role="status">
        <h2 className="font-sans text-h3 font-semibold"><HighlightedText text="Review request received" highlight="received" /></h2>
        <p className="mt-3 text-body leading-relaxed text-ink/75">
          Thank you. Our paid search lead will review your enquiry and come back within one working day. Prefer to talk now? Call{" "}
          <a href={company.phoneHref} className="font-semibold text-ink hover:text-amber-deep">{company.phoneDisplay}</a>.
        </p>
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
      <h2 className="mt-3 font-sans text-h3 font-semibold"><HighlightedText text={c.form.title} highlight="free legal PPC review" /></h2>
      <p className="mt-2 text-body text-ink/70">{c.form.body}</p>

      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:max-xl:grid-cols-1">
        <Field label="Full name" required autoComplete="name" placeholder="Jane Smith" />
        <Field label="Work email" type="email" required autoComplete="email" placeholder="jane@yourfirm.co.uk" />
        <div className="sm:col-span-2 lg:max-xl:col-span-1">
          <Field label="Phone number" type="tel" required autoComplete="tel" placeholder="07123 456789" />
        </div>
        <Select label="Practice area" options={c.form.practiceAreas} />
        <Select label="Monthly ad budget" options={c.form.budgets} />
      </div>

      <fieldset className="mt-5">
        <legend className={labelCls}>Call preference</legend>
        <div className="mt-2 grid grid-cols-2 gap-2 rounded-input bg-warm p-1">
          {c.form.callOptions.map((o, i) => (
            <label key={o} className="cursor-pointer">
              <input type="radio" name="Call preference" value={o} defaultChecked={i === 0} className="peer sr-only" />
              <span className="flex min-h-11 items-center justify-center rounded-[8px] px-2 text-center text-bsm font-semibold text-muted transition-colors peer-checked:bg-surface peer-checked:text-ink peer-checked:shadow-sm peer-focus-visible:outline-2 peer-focus-visible:outline-amber">
                {o}
              </span>
            </label>
          ))}
        </div>
      </fieldset>

      <Honeypot />
      <button type="submit" disabled={sending} className="button-motion btn-primary mt-6 w-full disabled:cursor-wait disabled:opacity-70">
        {sending ? "Sending…" : c.form.submit}
      </button>
      {error && <p role="alert" className="mt-4 text-body font-medium text-error">{error}</p>}
      <p className="mt-4 text-center text-bsm text-muted">{c.form.small}</p>
    </form>
  );
}

/* Six-tab service showcase on a dark band (PDF page 2): list on the left, a search mock-up and the detail on the right. */
export function LawPpcServiceTabs() {
  const [active, setActive] = useState(0);
  return (
    <Split ratio="5/7" gap={10} className="mt-12">
      <div role="tablist" aria-label="PPC services" className="-mx-1 flex snap-x gap-2.5 overflow-x-auto px-1 pb-2 lg:mx-0 lg:grid lg:content-start lg:overflow-visible lg:px-0 lg:pb-0">
        {c.services.items.map((s, i) => (
          <button
            key={s.title}
            type="button"
            role="tab"
            id={`lawppc-tab-${i}`}
            aria-selected={active === i}
            aria-controls={`lawppc-panel-${i}`}
            onClick={() => setActive(i)}
            className={`flex w-[270px] shrink-0 cursor-pointer snap-start items-start gap-4 rounded-card border p-4 text-left transition-colors lg:w-full ${
              active === i ? "border-amber bg-oninverse/[0.08]" : "border-oninverse/15 hover:border-oninverse/40"
            }`}
          >
            <span className={`flex size-8 shrink-0 items-center justify-center rounded-full font-sans text-sm font-semibold tabular-nums ${active === i ? "bg-amber text-white" : "bg-oninverse/10 text-oninverse/70"}`}>
              {String(i + 1).padStart(2, "0")}
            </span>
            <span>
              <span className="block font-sans text-h4 font-semibold">{s.title}</span>
              <span className="mt-1 block text-bsm text-oninverse/65">{s.short}</span>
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
            className="rounded-card border border-amber/50 bg-oninverse/[0.04] p-8 max-sm:p-5"
          >
            <div data-mock className="rounded-[10px] border border-oninverse/12 bg-oninverse/[0.06] p-4" aria-hidden="true">
              <div className="flex items-center gap-2 rounded-full bg-oninverse/10 px-4 py-2 text-sm text-oninverse/80">
                <Search className="size-3.5 shrink-0" />
                {c.practice.areas[i % c.practice.areas.length].query}
              </div>
              <div className="mt-3 flex flex-wrap items-center gap-2">
                {s.chips.map((chip, j) => (
                  <span key={chip} className="flex items-center gap-2">
                    <span className="rounded-full border border-amber/60 px-3 py-1 text-sm font-semibold text-oninverse">{chip}</span>
                    {j < s.chips.length - 1 && <span className="text-oninverse/40">→</span>}
                  </span>
                ))}
              </div>
            </div>
            <p className="eyebrow mt-7 text-oninverse/55">Service {String(i + 1).padStart(2, "0")}</p>
            <h3 className="mt-2 font-sans text-h3 font-semibold">{s.title}</h3>
            <p className="mt-3 text-body leading-relaxed text-oninverse/75">{s.body}</p>
            <ul className="mt-6 grid gap-3">
              {s.points.map((p) => (
                <li key={p} className="flex gap-3 text-body leading-snug text-oninverse/85">
                  <Check className="mt-0.5 size-4 shrink-0 text-[var(--accent-light)]" />
                  {p}
                </li>
              ))}
            </ul>
            <div className="mt-8">
              <Button href="/book-a-consultation" data-event={`law_ppc_service_${i + 1}_click`}>Get a free proposal</Button>
            </div>
          </div>
        ))}
      </div>
    </Split>
  );
}

/* Practice-area explorer: pick an area, see the search, the ad and how we run it. */
export function LawPpcPracticeExplorer() {
  const [active, setActive] = useState(0);
  return (
    <Split ratio="4/8" gap={10} className="mt-12">
      <div role="tablist" aria-label="Practice areas" className="-mx-1 flex snap-x gap-2 overflow-x-auto px-1 pb-2 sm:mx-0 sm:grid sm:content-start sm:overflow-visible sm:px-0 sm:pb-0 sm:max-wide:grid-cols-2">
        {c.practice.areas.map((a, i) => (
          <button
            key={a.name}
            type="button"
            role="tab"
            id={`lawarea-tab-${i}`}
            aria-selected={active === i}
            aria-controls={`lawarea-panel-${i}`}
            onClick={() => setActive(i)}
            className={`flex min-h-12 shrink-0 cursor-pointer snap-start items-center justify-between gap-3 rounded-card border px-4 py-3 text-left transition-colors sm:w-full ${
              active === i ? "border-inverse bg-inverse text-oninverse" : "border-line bg-surface hover:border-ink/40"
            }`}
          >
            <span className="font-sans text-base font-semibold">{a.name}</span>
            <span className={`text-sm font-semibold uppercase tracking-[0.1em] ${active === i ? "text-oninverse/70" : "text-muted"}`}>{a.tag}</span>
          </button>
        ))}
      </div>

      <div>
        {c.practice.areas.map((a, i) => (
          <div
            key={a.name}
            role="tabpanel"
            id={`lawarea-panel-${i}`}
            aria-labelledby={`lawarea-tab-${i}`}
            hidden={active !== i}
            className="rounded-card border border-line bg-surface p-8 max-sm:p-5"
          >
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h3 className="font-sans text-h3 font-semibold">{a.name}</h3>
              <span className="rounded-full bg-soft px-3 py-1 text-sm font-semibold uppercase tracking-[0.1em] text-amber-deep">{a.tag}</span>
            </div>

            <div data-mock className="mt-6 rounded-[10px] bg-warm p-4 sm:p-5">
              <div className="flex items-center gap-2 rounded-full border border-line bg-surface px-4 py-2 text-sm text-ink">
                <Search className="size-3.5 shrink-0 text-muted" aria-hidden="true" />
                <span className="font-medium">{a.query}</span>
              </div>
              <div className="mt-4 rounded-[8px] border border-line bg-surface p-4">
                <p className="text-sm text-muted">
                  <span className="font-semibold text-ink">Sponsored</span> · yourfirm.co.uk/{a.name.toLowerCase().replace(/[^a-z]+/g, "-")}
                </p>
                <p className="mt-1 font-sans text-body font-semibold leading-snug text-amber-deep">{a.headline}</p>
                <p className="mt-1 text-sm leading-relaxed text-ink/70">{a.ad}</p>
              </div>
            </div>

            <p className="mt-6 text-body leading-relaxed text-ink/75"><strong className="text-ink">Search behaviour:</strong> {a.insight}</p>
            <ul className="mt-5 grid gap-2.5">
              {a.rules.map((r) => (
                <li key={r} className="flex gap-3 text-body leading-snug">
                  <Check className="mt-0.5 size-4 shrink-0 text-amber-deep" />
                  {r}
                </li>
              ))}
            </ul>
            <div className="mt-6">
              <TextLink href="/book-a-consultation" data-event="law_ppc_practice_click">Request a {a.name} PPC plan</TextLink>
            </div>
          </div>
        ))}
      </div>
    </Split>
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

/* Free audit vs. lead forecast toggle. */
export function LawPpcAuditForecast() {
  const [mode, setMode] = useState(0);
  const [area, setArea] = useState(1);
  const [spend, setSpend] = useState(3000);
  const areaId = useId();
  const spendId = useId();
  const b = c.offer.forecast.benchmarks[area];
  const f = forecast(spend, b.cpc, b.cvr);
  const gbp = (n: number) => `£${n.toLocaleString("en-GB")}`;

  return (
    <div className="mt-12">
      <div role="tablist" aria-label="Where is your firm today?" className="inline-grid grid-cols-2 gap-1 rounded-card border border-line bg-surface p-1 max-sm:grid max-sm:w-full">
        {c.offer.tabs.map((t, i) => (
          <button
            key={t}
            type="button"
            role="tab"
            id={`lawoffer-tab-${i}`}
            aria-selected={mode === i}
            aria-controls={`lawoffer-panel-${i}`}
            onClick={() => setMode(i)}
            className={`min-h-11 cursor-pointer rounded-[8px] px-5 font-sans text-base font-semibold transition-colors max-sm:px-2 max-sm:text-sm ${mode === i ? "bg-inverse text-oninverse" : "text-muted hover:text-ink"}`}
          >
            {t}
          </button>
        ))}
      </div>

      {/* Audit */}
      <div role="tabpanel" id="lawoffer-panel-0" aria-labelledby="lawoffer-tab-0" hidden={mode !== 0} className="mt-8">
        <Split ratio="7/5" gap={10}>
          <div className="rounded-card border border-line bg-surface p-8 max-sm:p-5">
            <h3 className="font-sans text-h3 font-semibold">{c.offer.audit.title}</h3>
            <ol className="mt-6 grid gap-5">
              {c.offer.audit.checks.map(([t, body], i) => (
                <li key={t} className="flex gap-4">
                  <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-soft font-sans text-base font-semibold text-amber-deep">{i + 1}</span>
                  <div>
                    <h4 className="font-sans text-h4 font-semibold">{t}</h4>
                    <p className="mt-1.5 text-body leading-relaxed text-ink/75">{body}</p>
                  </div>
                </li>
              ))}
            </ol>
            <dl className="mt-8 grid gap-3 sm:grid-cols-3 sm:gap-4">
              {c.offer.audit.stats.map(([v, l]) => (
                // dt first for the dl content model; flex-col-reverse shows the figure on top (as in PageHero).
                <div key={v} className="flex items-baseline justify-between gap-3 rounded-[10px] bg-warm px-4 py-3 sm:flex-col-reverse sm:items-start sm:justify-start sm:p-4">
                  <dt className="text-bsm text-muted sm:mt-1">{l}</dt>
                  <dd className="font-sans text-h4 font-semibold text-amber-deep">{v}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="rounded-card bg-inverse p-8 text-oninverse max-sm:p-5">
            <p className="eyebrow text-oninverse/55">What you receive</p>
            <h3 className="mt-3 font-sans text-h3 font-semibold">{c.offer.audit.receiveTitle}</h3>
            <p className="mt-3 text-body leading-relaxed text-oninverse/75">{c.offer.audit.receiveBody}</p>
            <ul className="mt-6 grid gap-3">
              {c.offer.audit.receive.map((r) => (
                <li key={r} className="flex gap-3 text-body leading-snug text-oninverse/85">
                  <Check className="mt-0.5 size-4 shrink-0 text-[var(--accent-light)]" />
                  {r}
                </li>
              ))}
            </ul>
            <div className="mt-8">
              <Button href="#enquire" data-event="law_ppc_audit_click">{c.offer.audit.cta}</Button>
            </div>
          </div>
        </Split>
      </div>

      {/* Forecast */}
      <div role="tabpanel" id="lawoffer-panel-1" aria-labelledby="lawoffer-tab-1" hidden={mode !== 1} className="mt-8">
        <Split ratio="6/6" from="lg" gap={10}>
          <div className="rounded-card border border-line bg-surface p-8 max-sm:p-5">
            <p className="eyebrow text-amber-deep">Interactive UK legal estimator</p>
            <h3 className="mt-3 font-sans text-h3 font-semibold">{c.offer.forecast.title}</h3>
            <p className="mt-2 text-body text-ink/75">{c.offer.forecast.body}</p>
            <div className="mt-6 flex flex-col gap-1.5">
              <label htmlFor={areaId} className={labelCls}>Practice area</label>
              <select id={areaId} value={area} onChange={(e) => setArea(Number(e.target.value))} className={controlCls}>
                {c.offer.forecast.benchmarks.map((x, i) => <option key={x.name} value={i}>{x.name}</option>)}
              </select>
            </div>
            <div className="mt-6">
              <div className="flex items-baseline justify-between">
                <label htmlFor={spendId} className={labelCls}>Monthly Google Ads spend</label>
                <output htmlFor={spendId} className="font-sans text-h4 font-semibold text-amber-deep">{gbp(spend)}</output>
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
            <p className="mt-6 text-bsm leading-relaxed text-muted"><strong className="text-ink">Important note:</strong> {c.offer.forecast.note}</p>
          </div>
          <div className="flex flex-col rounded-card bg-inverse p-8 text-oninverse max-sm:p-5" aria-live="polite">
            <p className="eyebrow text-oninverse/55">Illustrative monthly output</p>
            <h3 className="mt-3 font-sans text-h3 font-semibold">{b.name} forecast</h3>
            <dl className="mt-6 grid gap-3">
              {([
                ["Est. monthly clicks", `${f.clicks[0]} – ${f.clicks[1]}`],
                ["Est. qualified enquiries", `${f.leads[0]} – ${f.leads[1]}`],
                ["Est. cost per enquiry", `${gbp(f.cpl[0])} – ${gbp(f.cpl[1])}`],
              ] as const).map(([l, v]) => (
                <div key={l} className="flex items-baseline justify-between gap-4 rounded-[10px] bg-oninverse/[0.07] px-5 py-4">
                  <dt className="text-body text-oninverse/75">{l}</dt>
                  <dd className="font-sans text-h3 font-semibold tabular-nums">{v}</dd>
                </div>
              ))}
            </dl>
            <div className="mt-auto pt-8">
              <Button href="#enquire" data-event="law_ppc_forecast_click">{c.offer.forecast.cta}</Button>
            </div>
          </div>
        </Split>
      </div>
    </div>
  );
}

/* "How it works" ring (PDF page 4 effect). A dot travels the dashed ring from step to step; the step it reaches turns
   active (accent border, filled number) and the faded centre photo changes to that step's image. Clicking a step sends
   the dot there and restarts the timer. Reduced motion: no auto-rotation, the dot jumps on click. */
const STEP_MS = 3200;

export function LawPpcJourneyRing() {
  const steps = c.journey.steps;
  const n = steps.length;
  const [turn, setTurn] = useState(0); // cumulative steps travelled, so the dot never runs backwards
  const [active, setActive] = useState(0);
  const [epoch, setEpoch] = useState(0); // restarts the timer after a click
  const turnRef = useRef(0);

  // Each tick the dot has just reached step `turn`: mark it active and send the dot on to the next one. Driven by the
  // timer alone (not transitionend), so a throttled background tab cannot put the dot and the active step out of step.
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const go = () => {
      setActive(turnRef.current % n);
      turnRef.current += 1;
      setTurn(turnRef.current);
    };
    const first = epoch === 0 ? setTimeout(go, 0) : undefined; // on load, start the dot moving at once
    const t = setInterval(go, STEP_MS);
    return () => (clearTimeout(first), clearInterval(t));
  }, [epoch, n]);

  const pick = (i: number) => {
    const k = turnRef.current;
    turnRef.current = k + ((i - (k % n) + n) % n);
    setTurn(turnRef.current);
    setActive(i);
    setEpoch((e) => e + 1);
  };

  return (
    <div className="relative mx-auto mt-12 hidden aspect-square w-full max-w-[860px] lg:block">
      <svg viewBox="0 0 100 100" className="absolute inset-[9%] size-[82%] overflow-visible" aria-hidden="true">
        <circle cx="50" cy="50" r="50" fill="none" stroke="currentColor" strokeWidth="0.25" strokeDasharray="1 1.4" className="text-ink/30" />
      </svg>
      <div
        aria-hidden="true"
        className="absolute inset-[9%] motion-reduce:transition-none!"
        style={{ transform: `rotate(${turn * (360 / n)}deg)`, transition: `transform ${STEP_MS}ms linear` }}
      >
        {/* Trail: an accent arc fading in behind the dot over the last step's length, drawn on a 2px ring. */}
        <span
          className="absolute inset-0 rounded-full [mask:radial-gradient(farthest-side,transparent_calc(100%-2px),#000_calc(100%-2px))]"
          style={{ background: `conic-gradient(from ${-360 / n}deg, transparent, var(--accent) ${360 / n}deg, transparent 0)` }}
        />
        <span className="absolute left-1/2 top-0 size-3.5 -translate-x-1/2 -translate-y-1/2">
          <span className="absolute -inset-2 rounded-full bg-amber/20 motion-safe:animate-[pulse_2.4s_ease-in-out_infinite]" />
          <span className="absolute inset-0 rounded-full bg-amber" />
        </span>
      </div>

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
        {/* The lower half fades to the band colour so the caption reads on it, as in the reference. */}
        <span aria-hidden className="absolute inset-x-0 bottom-0 h-1/2 bg-[linear-gradient(180deg,transparent,var(--color-surface)_75%)]" />
      </div>
      <div className="absolute inset-x-[30%] bottom-[25%] text-center">
        <span className="block font-sans text-h3 font-semibold">{c.journey.centre[0]}</span>
        <span className="mt-1 block text-body text-ink/75">{c.journey.centre[1]}</span>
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
                type="button"
                aria-pressed={on}
                onClick={() => pick(i)}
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
                <span className="mt-1 block text-bsm leading-snug text-ink/70">{body}</span>
              </button>
            </li>
          );
        })}
      </ol>
    </div>
  );
}

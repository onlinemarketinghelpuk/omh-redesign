"use client";

import { Children, cloneElement, isValidElement, useEffect, useId, useRef, useState, type PointerEvent, type ReactElement, type ReactNode } from "react";
import Image from "@/components/ui/SiteImage";
import { ChevronLeft, ChevronRight, Phone, Search } from "lucide-react";
import { Split } from "@/components/ui/Split";
import { Field } from "@/components/ui/Field";
import { TextLink } from "@/components/ui/Button";
import { HighlightedText } from "@/components/ui/SectionHeader";
import { Honeypot, sendEnquiry } from "@/lib/send-enquiry";
import { company } from "@/lib/content/nav";
import { lawFirmPpc as c } from "@/lib/content/law-firm-ppc";
import { Eyebrow } from "@/components/ui/Eyebrow";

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
        <h2 className="font-sans text-h3 font-semibold"><HighlightedText text="Call request received" highlight="received" /></h2>
        <p className="mt-3 text-body leading-relaxed text-ink/75">
          Thank you. Our paid search lead will look at your enquiry and email you within one working day to arrange your 15-minute call. Prefer to talk now? Call{" "}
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
      <Eyebrow>{c.form.eyebrow}</Eyebrow>
      <h2 className="mt-3 font-sans text-h3 font-semibold"><HighlightedText text={c.form.title} highlight={c.form.accent} /></h2>

      <div className="mt-5 grid gap-x-4 gap-y-3.5 sm:grid-cols-2 lg:max-xl:grid-cols-1">
        <Field label="Full name" required autoComplete="name" placeholder="Jane Smith" />
        <Field label="Work email" type="email" required autoComplete="email" placeholder="jane@yourfirm.co.uk" />
        {/* PDF v2 (17 Dec 2026): no budget field; practice area sits beside the phone number. */}
        <Field label="Phone number" type="tel" required autoComplete="tel" placeholder="07123 456789" />
        <Select label="Practice area" options={c.form.practiceAreas} />
      </div>

      <Honeypot />
      <button type="submit" disabled={sending} className="button-motion btn-primary mt-5 w-full disabled:cursor-wait disabled:opacity-70">
        {sending ? "Sending…" : c.form.submit}
      </button>
      {error && <p role="alert" className="mt-4 text-body font-medium text-error">{error}</p>}
      {/* The phone line under a hairline, with a green "open" dot, as in the client's reference (PDF v2). */}
      <p className="-mb-1 mt-4 flex flex-wrap items-center justify-evenly gap-x-4 gap-y-2 border-t border-line px-4 pt-4 text-bsm text-muted">
        <span>
          Or call{" "}
          <a href={company.phoneHref} data-event="law_ppc_form_call" className="font-semibold text-ink hover:text-amber-deep">{company.phoneDisplay}</a>
        </span>
        <span className="inline-flex items-center gap-3">
          <span aria-hidden className="relative size-2.5 rounded-full bg-success ring-4 ring-success/20">
            <span className="absolute inset-0 rounded-full bg-success motion-safe:animate-ping" />
          </span>
          {c.form.hours}
        </span>
      </p>
    </form>
  );
}

/* Services slider (client, 20 Dec 2026): a row of cards that scrolls sideways with snap points, so swipe, trackpad and
   arrow keys work natively; a mouse can drag it, and the two arrows move it by one card. Three cards from 1024px, two
   from 640px, one on phones with the next one peeking in. It moves on by itself every 4s and goes back to the start
   after the last card; it waits while the mouse is over it, a keyboard user is inside it, it is being dragged or it is
   off screen, and never runs for reduced motion. Every card stays in the HTML. */
const SLIDE_MS = 4000;

/* Also used by /ai-ugc-video-ads: `noun` names the cards in the arrow labels and `eventPrefix` the analytics events. */
export function LawPpcServicesSlider({ label, children, noun = "services", eventPrefix = "law_ppc_services", cols = 3 }: { label: string; children: ReactNode; noun?: string; eventPrefix?: string; /** Cards across from 1280px (three from 1024px either way). */ cols?: 3 | 4 }) {
  const root = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLUListElement>(null);
  const drag = useRef<{ x: number; left: number } | null>(null);
  const lastUsed = useRef(0); // when the visitor last moved it, so it never jumps on straight after
  const [edge, setEdge] = useState({ start: true, end: false });
  const sync = () => {
    const el = track.current;
    if (!el) return;
    setEdge({ start: el.scrollLeft < 8, end: el.scrollLeft + el.clientWidth > el.scrollWidth - 8 });
  };
  const stepOf = (el: HTMLElement) => {
    const [a, b] = Array.from(el.children) as HTMLElement[];
    return a && b ? b.offsetLeft - a.offsetLeft : el.clientWidth;
  };
  const glide = (el: HTMLElement, left: number) =>
    el.scrollTo({ left, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  const move = (dir: 1 | -1) => {
    const el = track.current;
    if (!el) return;
    lastUsed.current = performance.now();
    glide(el, (Math.round(el.scrollLeft / stepOf(el)) + dir) * stepOf(el));
  };

  useEffect(() => {
    const box = root.current;
    const el = track.current;
    if (!box || !el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let visible = false;
    const io = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; }, { threshold: 0.3 });
    io.observe(el);
    const timer = setInterval(() => {
      if (!visible || document.hidden || drag.current || box.matches(":hover") || box.querySelector(":focus-visible")) return;
      if (performance.now() - lastUsed.current < SLIDE_MS) return;
      const atEnd = el.scrollLeft + el.clientWidth > el.scrollWidth - 8;
      glide(el, atEnd ? 0 : (Math.round(el.scrollLeft / stepOf(el)) + 1) * stepOf(el));
    }, SLIDE_MS);
    return () => {
      io.disconnect();
      clearInterval(timer);
    };
  }, []);

  // Mouse drag only: touch and pen already scroll the row natively. Snapping is off while dragging, then the row glides
  // to the card the drag was heading for and snapping comes back.
  const onPointerDown = (e: PointerEvent<HTMLUListElement>) => {
    if (e.pointerType !== "mouse" || e.button !== 0) return;
    const el = e.currentTarget;
    el.setPointerCapture(e.pointerId);
    el.style.scrollSnapType = "none";
    drag.current = { x: e.clientX, left: el.scrollLeft };
  };
  const onPointerMove = (e: PointerEvent<HTMLUListElement>) => {
    if (drag.current) e.currentTarget.scrollLeft = drag.current.left - (e.clientX - drag.current.x);
  };
  const onPointerEnd = (e: PointerEvent<HTMLUListElement>) => {
    const from = drag.current;
    if (!from) return;
    const el = e.currentTarget;
    drag.current = null;
    lastUsed.current = performance.now();
    const at = el.scrollLeft / stepOf(el);
    const moved = el.scrollLeft - from.left;
    const target = Math.min((moved > 40 ? Math.ceil(at) : moved < -40 ? Math.floor(at) : Math.round(at)) * stepOf(el), el.scrollWidth - el.clientWidth);
    const restore = () => { if (!drag.current) el.style.scrollSnapType = ""; };
    if (Math.abs(target - el.scrollLeft) < 1) return restore();
    el.addEventListener("scrollend", restore, { once: true });
    setTimeout(restore, 1200); // browsers without scrollend
    glide(el, target);
  };

  const arrow =
    "flex size-11 cursor-pointer items-center justify-center rounded-full border border-oninverse/25 text-oninverse transition-colors hover:border-oninverse/55 hover:bg-oninverse/10 aria-disabled:cursor-default aria-disabled:opacity-35";
  return (
    <div ref={root} role="region" aria-roledescription="carousel" aria-label={label} className="mt-12">
      <ul
        ref={track}
        tabIndex={0}
        onScroll={sync}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerEnd}
        onPointerCancel={onPointerEnd}
        className={`relative flex cursor-grab select-none active:cursor-grabbing snap-x snap-mandatory gap-5 overflow-x-auto rounded-card [scrollbar-width:none] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber [&::-webkit-scrollbar]:hidden [&>li]:w-[88%] [&>li]:shrink-0 [&>li]:snap-start sm:[&>li]:w-[calc((100%-1.25rem)/2)] lg:[&>li]:w-[calc((100%-2.5rem)/3)] ${cols === 4 ? "xl:[&>li]:w-[calc((100%-3.75rem)/4)]" : ""}`}
      >
        {children}
      </ul>
      <div className="mt-8 flex justify-center gap-3">
        <button type="button" onClick={() => move(-1)} aria-disabled={edge.start} aria-label={`Show previous ${noun}`} data-event={`${eventPrefix}_previous`} className={arrow}>
          <ChevronLeft className="size-5" aria-hidden />
        </button>
        <button type="button" onClick={() => move(1)} aria-disabled={edge.end} aria-label={`Show more ${noun}`} data-event={`${eventPrefix}_next`} className={arrow}>
          <ChevronRight className="size-5" aria-hidden />
        </button>
      </div>
    </div>
  );
}

/* Services as an endless belt (client, 22 Dec 2026): no arrows; the cards glide left without stopping, the row loops
   seamlessly (the cards are drawn twice, the copy hidden from assistive tech and the keyboard), and it can be dragged
   with a mouse or swiped on touch, on every screen size. It holds still while the pointer is over it, while it is being
   dragged and for a moment after, and off screen. Reduced motion: no glide, still draggable.
   The row moves by a GPU transform at sub-pixel steps (client, 22 Dec 2026: the first version scrolled the box, which
   snaps to whole pixels and repaints, so the glide stuttered). Vertical swipes still scroll the page (touch-action). */
const BELT_PX_PER_S = 36;

export function LawPpcServicesBelt({ label, children }: { label: string; children: ReactNode }) {
  const box = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLUListElement>(null);
  const x = useRef(0); // current offset, px, 0..period
  const drag = useRef<{ id: number; from: number; x: number; moved: boolean } | null>(null);
  const held = useRef(0); // until when the belt waits after a drag

  useEffect(() => {
    const el = track.current;
    const frame = box.current;
    if (!el || !frame) return;
    const glide = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let period = 0;
    const measure = () => {
      const items = el.children as HTMLCollectionOf<HTMLElement>;
      const half = items.length / 2;
      period = half >= 1 ? items[half].offsetLeft - items[0].offsetLeft : 0;
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    let visible = false;
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; });
    io.observe(frame);
    let raf = 0;
    let last = 0;
    const tick = (now: number) => {
      const dt = last ? Math.min(now - last, 50) : 0;
      last = now;
      if (period > 0) {
        if (glide && visible && !document.hidden && !drag.current && now > held.current && !frame.matches(":hover")) {
          x.current += (BELT_PX_PER_S * dt) / 1000;
        }
        x.current = ((x.current % period) + period) % period;
        el.style.transform = `translate3d(${-x.current}px,0,0)`;
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
    };
  }, []);

  const onPointerDown = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === "mouse" && e.button !== 0) return;
    drag.current = { id: e.pointerId, from: e.clientX, x: x.current, moved: false };
  };
  const onPointerMove = (e: PointerEvent<HTMLDivElement>) => {
    const d = drag.current;
    if (!d || d.id !== e.pointerId) return;
    const dx = e.clientX - d.from;
    if (!d.moved && Math.abs(dx) > 4) {
      d.moved = true;
      e.currentTarget.setPointerCapture(e.pointerId);
    }
    if (d.moved) x.current = d.x - dx;
  };
  const onPointerEnd = () => {
    if (!drag.current) return;
    drag.current = null;
    held.current = performance.now() + 1500;
  };

  const copy = Children.map(children, (child) =>
    isValidElement(child) ? cloneElement(child as ReactElement<Record<string, unknown>>, { "aria-hidden": true, inert: true }) : child,
  );
  return (
    <div
      ref={box}
      role="region"
      aria-roledescription="carousel"
      aria-label={label}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerEnd}
      onPointerCancel={onPointerEnd}
      onDragStart={(e) => e.preventDefault()}
      className="mt-12 cursor-grab touch-pan-y select-none overflow-hidden active:cursor-grabbing"
    >
      <ul
        ref={track}
        className="flex w-full gap-5 will-change-transform [&>li]:w-[85%] [&>li]:shrink-0 sm:[&>li]:w-[calc((100%-1.25rem)/2)] lg:[&>li]:w-[calc((100%-2.5rem)/3)]"
      >
        {children}
        {copy}
      </ul>
    </div>
  );
}

/* Google's logo letters in its own colours, for the search mock below. */
const GOOGLE = [["G", "#4285f4"], ["o", "#ea4335"], ["o", "#fbbc05"], ["g", "#4285f4"], ["l", "#34a853"], ["e", "#ea4335"]] as const;

/* Practice-area explorer (draft v2): pick an area, see the search and the ad, then the CPC range, the negatives we
   block on day 1 and the landing page angle. */
export function LawPpcPracticeExplorer() {
  const [active, setActive] = useState(0);
  return (
    <div className="mt-12">
      <div role="tablist" aria-label="Practice areas" className="flex flex-wrap gap-2 sm:gap-2.5">
        {c.practice.areas.map((a, i) => (
          <button
            key={a.name}
            type="button"
            role="tab"
            id={`lawarea-tab-${i}`}
            aria-selected={active === i}
            aria-controls={`lawarea-panel-${i}`}
            onClick={() => setActive(i)}
            className={`min-h-11 cursor-pointer rounded-[10px] border px-3 font-sans text-[15px] sm:px-4 sm:text-base font-semibold transition-colors ${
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
            {/* Drawn to look like a real Google results page (client PDF v2, 17 Dec 2026): Google's logo, search box,
                "Sponsored" label, favicon row, blue headline and sitelinks, Arial. Google's own colours (third-party look,
                kept like the partner logos); always on white, in dark mode too. */}
            <div data-mock className="overflow-hidden rounded-[10px] border border-line bg-white text-[#202124] shadow-[0_18px_40px_-30px_rgb(0_0_0/0.4)]" style={{ fontFamily: "Arial, sans-serif" }}>
              <div className="flex items-center gap-4 border-b border-[#ebebeb] px-5 py-3.5 max-sm:flex-col max-sm:items-stretch max-sm:gap-2.5 max-sm:px-4">
                <span className="text-[22px] font-medium tracking-tight" aria-hidden>
                  {GOOGLE.map(([l, col], k) => <span key={k} style={{ color: col }}>{l}</span>)}
                </span>
                <div className="flex min-w-0 flex-1 items-center gap-2.5 rounded-full border border-[#dfe1e5] px-4 py-2 shadow-[0_1px_6px_rgb(32_33_36/0.18)]">
                  <span className="min-w-0 flex-1 truncate text-[15px]">{a.query}</span>
                  <Search className="size-4 shrink-0 text-[#4285f4]" aria-hidden="true" />
                </div>
              </div>
              <div className="px-5 py-4 max-sm:px-4">
                <p className="text-[13px] font-bold">Sponsored</p>
                <div className="mt-2 flex items-center gap-2.5">
                  <span className="flex size-7 shrink-0 items-center justify-center rounded-full border border-[#dadce0] bg-[#f1f3f4] text-[12px] font-bold text-[#5f6368]">Y</span>
                  <span className="min-w-0 leading-tight">
                    <span className="block text-[14px]">Your Firm Solicitors</span>
                    <span className="block truncate text-[12px] text-[#4d5156]">https://www.{a.url}</span>
                  </span>
                </div>
                <p className="mt-2 text-[20px] leading-snug text-[#1a0dab]">{a.headline}</p>
                <p className="mt-1 text-[14px] leading-relaxed text-[#4d5156]">{a.ad}</p>
                <p className="mt-2.5 flex flex-wrap gap-x-4 gap-y-1 text-[14px] text-[#1a0dab]">
                  {a.sitelinks.map((x) => <span key={x}>{x}</span>)}
                </p>
                <p className="mt-3 flex items-center gap-1.5 border-t border-[#ebebeb] pt-3 text-[14px] text-[#4d5156]">
                  <Phone className="size-3.5 text-[#1a0dab]" aria-hidden="true" />
                  <span className="text-[#1a0dab]">{company.phoneDisplay}</span> · <span className="text-[#188038]">Open</span> · Closes 17:30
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
                    <li key={n} className="rounded-[8px] border border-line bg-warm px-3 py-1 text-bsm font-medium">{n}</li>
                  ))}
                </ul>
              </div>
              <div>
                <p className="eyebrow text-muted">Recommended landing page angle</p>
                <p className="mt-1.5 text-body leading-relaxed">{a.angle}</p>
              </div>
              <div>
                <TextLink href="#enquire" data-event="law_ppc_practice_click">Get {/^[AEIOU]/.test(a.name) ? "an" : "a"} {a.name} PPC plan</TextLink>
              </div>
            </div>
          </Split>
        </div>
      ))}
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

/* The client's skydive mark (Downloads/Skydive icon.svg, 22 Dec 2026) in place of the plain dot, recoloured to the brand
   brown, light to deep, on a soft pulsing disc. Drawn round 0,0, about 4.5 units wide, its tip pointing right (the way it
   travels). Also runs along the "How it works" path on /ai-ugc-video-ads. `id` names its gradient. */
export function JourneyMark({ id }: { id: string }) {
  return (
    <>
      <defs>
        <linearGradient id={id} x1="75%" y1="25%" x2="35%" y2="95%">
          <stop offset="0%" stopColor="color-mix(in srgb, var(--accent), #fff 30%)" />
          <stop offset="48%" stopColor="var(--accent)" />
          <stop offset="100%" stopColor="color-mix(in srgb, var(--accent), #000 35%)" />
        </linearGradient>
      </defs>
      <circle r="3.6" fill="var(--accent)" fillOpacity={0.12} className="motion-safe:animate-[pulse_2.4s_ease-in-out_infinite]" />
      <path
        transform="rotate(135) scale(0.1) translate(-48.5 -51.5)"
        d="M 38.39 31.67 L 63.95 41.64 A 7 7 0 0 1 63.00 55.00 Q 53.73 57.05 50.25 67.15 A 6.6 6.6 0 0 1 37.70 66.96 L 28.73 40.80 A 7.4 7.4 0 0 1 38.39 31.67 Z"
        fill={`url(#${id})`}
        style={{ filter: "drop-shadow(0 0.3px 0.5px rgb(0 0 0 / 0.3))" }}
      />
    </>
  );
}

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
    const w = card.offsetWidth / 2 + 12;
    const h = card.offsetHeight / 2 + 12;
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
          <g transform="translate(50 0)"><JourneyMark id="law-ring-mark" /></g>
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
            {b}
          </li>
        ))}
      </ul>
    </div>
  );
}

/* Team marquee in "About us and our team" (client, 21 Dec 2026): round portraits that drift left for ever, no arrows.
   A mouse can drag it and touch scrolls it natively; it pauses while held or hovered and stays still for reduced motion.
   The list is drawn twice and the scroll jumps back by one copy's width, so the loop has no seam. */
/* Framing for the older team photos: 600x900 cards with the face somewhere in the upper half and a name bar along
   the bottom. Per person: the face centre as a fraction of the photo's width and height, and how wide to draw the
   photo in the 64px circle so the head fills it. Read off the files (21 Dec 2026). Older entries not listed here
   only carry the agency logo, so they get their initial instead. Colour cut-outs (/global/) need none of this. */
const OLD_FACES: Record<string, [x: number, y: number, width: number]> = {
  Yvonne: [0.53, 0.42, 72],
  Samantha: [0.53, 0.4, 98],
  Leah: [0.7, 0.375, 90],
  Lissa: [0.59, 0.33, 124],
  Fendi: [0.46, 0.45, 72],
};

function TeamFace({ name, role, photo, decorative }: { name: string; role: string; photo: string; decorative: boolean }) {
  const alt = decorative ? "" : `${name}, ${role}`;
  if (photo.includes("/global/")) {
    // Sits a little low so the hair never touches the edge.
    return (
      <span className="absolute inset-x-0 bottom-0 top-[14%]">
        <Image src={photo} alt={alt} fill sizes="64px" className="object-cover object-top" draggable={false} />
      </span>
    );
  }
  const face = OLD_FACES[name];
  if (!face) {
    return (
      <span role={decorative ? undefined : "img"} aria-label={alt || undefined} className="flex size-full items-center justify-center bg-soft font-sans text-xl font-semibold text-amber-deep">
        {name[0]}
      </span>
    );
  }
  const [x, y, w] = face;
  const h = w * 1.5;
  return (
    <Image
      src={photo}
      alt={alt}
      width={w}
      height={h}
      sizes={`${Math.ceil(w)}px`}
      className="absolute max-w-none"
      style={{ width: w, height: h, left: 32 - x * w, top: 32 - y * h }}
      draggable={false}
    />
  );
}

export function LawPpcTeamMarquee({ people }: { people: { name: string; role: string; photo: string }[] }) {
  const track = useRef<HTMLDivElement>(null);
  const drag = useRef<{ x: number; left: number } | null>(null);

  useEffect(() => {
    const el = track.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    let last = performance.now();
    let pos = el.scrollLeft;
    const tick = (now: number) => {
      const half = el.scrollWidth / 2;
      if (drag.current || el.matches(":hover")) pos = el.scrollLeft;
      else if (!document.hidden) {
        pos += (now - last) * 0.03; // ~30px a second
        el.scrollLeft = pos;
      }
      if (el.scrollLeft >= half) el.scrollLeft = pos = el.scrollLeft - half;
      last = now;
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  const wrap = (el: HTMLDivElement) => {
    const half = el.scrollWidth / 2;
    if (el.scrollLeft <= 0) el.scrollLeft += half;
    else if (el.scrollLeft >= half) el.scrollLeft -= half;
  };
  const onPointerDown = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse" || e.button !== 0) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    drag.current = { x: e.clientX, left: e.currentTarget.scrollLeft };
  };
  const onPointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (!drag.current) return;
    const el = e.currentTarget;
    el.scrollLeft = drag.current.left - (e.clientX - drag.current.x);
    if (el.scrollLeft <= 0 || el.scrollLeft >= el.scrollWidth / 2) {
      const before = el.scrollLeft;
      wrap(el);
      drag.current.left += el.scrollLeft - before;
    }
  };
  const onPointerEnd = () => { drag.current = null; };

  const row = (copy: number) => (
    <ul className="flex shrink-0 gap-4 pr-4" aria-hidden={copy > 0 || undefined}>
      {people.map((m) => (
        <li key={m.name} className="w-[72px] shrink-0 text-center">
          <span className="relative mx-auto block size-16 overflow-hidden rounded-full bg-soft ring-1 ring-line">
            <TeamFace {...m} decorative={copy > 0} />
          </span>
          <span className="mt-1.5 block truncate text-sm font-medium text-ink/80">{m.name.split(" ")[0]}</span>
        </li>
      ))}
    </ul>
  );
  return (
    <div
      ref={track}
      role="region"
      aria-label="Our team"
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerEnd}
      onPointerCancel={onPointerEnd}
      onScroll={(e) => { if (!drag.current) wrap(e.currentTarget); }}
      className="flex cursor-grab select-none overflow-x-auto [mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)] [scrollbar-width:none] active:cursor-grabbing [&::-webkit-scrollbar]:hidden"
    >
      {row(0)}
      {row(1)}
    </div>
  );
}

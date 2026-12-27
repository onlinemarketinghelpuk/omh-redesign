"use client";

import { useEffect, useRef, useState, type CSSProperties, type PointerEvent, type ReactNode } from "react";
import { ChevronLeft, ChevronRight, Hand, Minus, Plus, Volume2, VolumeX } from "lucide-react";
import { JourneyMark } from "@/components/services/LawFirmPpcInteractive";
import type { UgcClip } from "@/lib/content/ai-ugc-video-ads";

/* Client pieces of /ai-ugc-video-ads. */

/* A silent looping clip that only plays while it is on screen (so dozens of them cost nothing off screen) and never
   autoplays for people who ask for reduced motion: they get the browser's controls instead, or just the poster when the
   clip is decoration (no label). */
const reducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export function AiUgcVideo({ src, poster, label, muted = true, className = "", hero = false }: UgcClip & { label: string; muted?: boolean; className?: string; /** On the first screen: its still is in the HTML. */ hero?: boolean }) {
  const ref = useRef<HTMLVideoElement>(null);
  // Browsers cannot lazy-load a poster, and all 38 at once slowed the first screen (27 Dec 2026): a section's stills load
  // together when it is within 1000px. The section is watched, not the video, so sliders have the next clip's still ready.
  const [near, setNear] = useState(hero);
  useEffect(() => {
    if (hero || !ref.current) return;
    const io = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      setNear(true);
      io.disconnect();
    }, { rootMargin: "1000px" });
    io.observe(ref.current.closest("section") ?? ref.current);
    return () => io.disconnect();
  }, [hero]);
  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    if (reducedMotion()) {
      video.controls = !!label;
      return;
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) video.play().catch(() => {});
        else video.pause();
      },
      { rootMargin: "200px" },
    );
    io.observe(video);
    return () => io.disconnect();
  }, [label]);
  return <video ref={ref} src={src} poster={near ? poster : undefined} muted={muted} loop playsInline preload="none" aria-label={label || undefined} aria-hidden={label ? undefined : true} className={`size-full object-cover ${className}`} />;
}

/* The lit cards inside (.ugc-glow): the card under the mouse is lit exactly where the mouse is; the others keep the light of
   their own corner (client, 27 Dec 2026). The CSS fades the two lights over, so nothing glides behind the mouse. */
export function AiUgcGlow({ children }: { children: ReactNode }) {
  return (
    <div
      onPointerMove={(e) => {
        const card = (e.target as HTMLElement).closest<HTMLElement>(".ugc-glow");
        if (!card || e.pointerType !== "mouse") return;
        const box = card.getBoundingClientRect();
        card.style.setProperty("--mx", `${e.clientX - box.left}px`);
        card.style.setProperty("--my", `${e.clientY - box.top}px`);
      }}
    >
      {children}
    </div>
  );
}

/* "How we work" path: the law firm ring's dashed line, arrow and card states (client, 22 Dec 2026), bent through the
   zig-zag of step cards. Children are the <li> rows; in each, [data-stop] marks the card the line runs to, and the row
   gets `data-on` while its step is lit (style it with group-data-on/step).
   The arrow follows the scroll, never the mouse (client, 22 Dec 2026): it keeps to a line 60% of the way down the
   screen, down the path and back up it, and the solid line marks the way from step 1. It runs behind the cards; so that
   it spends little of the scroll hidden there, a stretch between two cards starts a third of a card early and ends a
   third late (PATH_REACH). Reduced motion: it keeps up without gliding. */
const PATH_CORNER = 18;
const PATH_REACH = 0.35;

export function AiUgcPath({ children }: { children: ReactNode }) {
  const box = useRef<HTMLDivElement>(null);
  const list = useRef<HTMLOListElement>(null);
  const trackRef = useRef<SVGPathElement>(null);
  const lineRef = useRef<SVGPathElement>(null);
  const markRef = useRef<SVGGElement>(null);

  useEffect(() => {
    const frame = box.current;
    const track = trackRef.current;
    const line = lineRef.current;
    const mark = markRef.current;
    if (!frame || !list.current || !track || !line || !mark) return;
    const glide = !reducedMotion();
    const rows = Array.from(list.current.children) as HTMLElement[];
    const cards = rows.map((row) => row.querySelector<HTMLElement>("[data-stop]")!);
    let keys: [height: number, along: number][] = []; // screen line's height in the frame -> place along the path
    let stops: number[] = []; // where the arrow touches each card, along the path
    let pos = 0; // the arrow's place along the path, px
    let turn = 0;
    let facing = 0; // 180 once it runs back up the path
    let lit = -1;
    let raf = 0;
    let last = 0;

    const paint = () => {
      const p = line.getPointAtLength(pos);
      const q = line.getPointAtLength(pos + 1);
      const deg = (Math.atan2(q.y - p.y, q.x - p.x) * 180) / Math.PI + turn;
      line.style.strokeDasharray = `${pos} 99999`;
      mark.setAttribute("transform", `translate(${p.x} ${p.y}) rotate(${deg}) scale(7)`);
    };
    // offsetTop/Left, not getBoundingClientRect: the rows slide in, and the line must fit where they end up.
    const measure = () => {
      const at = cards.map((card, i) => {
        let x = card.offsetWidth / 2;
        let top = 0;
        for (let el: HTMLElement | null = card; el && el !== frame; el = el.offsetParent as HTMLElement | null) {
          x += el.offsetLeft;
          top += el.offsetTop;
        }
        // The row, not the card: on phones the picture sits under its card, and the arrow must clear both.
        const height = rows[i].offsetHeight;
        return { x, top, bottom: top + height, reach: height * PATH_REACH };
      });
      const start = at[0].top + cards[0].offsetHeight;
      let d = `M${at[0].x} ${start}V${at[0].bottom}`;
      keys = [[at[0].bottom - at[0].reach, at[0].bottom - start + 26]]; // it starts just below the first row
      stops = at.map(({ x, top, bottom, reach }, i) => {
        if (i === 0) return 0;
        const before = at[i - 1];
        const mid = (before.bottom + top) / 2;
        const r = PATH_CORNER * Math.sign(x - before.x);
        if (r) d += `V${mid - PATH_CORNER}Q${before.x} ${mid} ${before.x + r} ${mid}H${x - r}Q${x} ${mid} ${x} ${mid + PATH_CORNER}`;
        d += `V${top}`;
        track.setAttribute("d", d);
        const stop = track.getTotalLength() - 18;
        keys.push([top + reach, stop]);
        if (i < at.length - 1) {
          keys.push([bottom - reach, stop + 18 + bottom - top]);
          d += `V${bottom}`;
        }
        return stop;
      });
      line.setAttribute("d", d);
      pos = Math.min(Math.max(pos, keys[0][1]), keys[keys.length - 1][1]);
      paint();
    };
    const tick = (now: number) => {
      const dt = last ? Math.min(now - last, 50) / 1000 : 0;
      last = now;
      const height = window.innerHeight * 0.6 - frame.getBoundingClientRect().top;
      const next = keys.findIndex(([h]) => h > height);
      const k = next < 0 ? keys.length - 1 : Math.max(next, 1);
      const [h0, a0] = keys[k - 1];
      const [h1, a1] = keys[k];
      const way = a0 + (a1 - a0) * Math.min(Math.max((height - h0) / (h1 - h0), 0), 1) - pos;
      if (Math.abs(way) > 4) facing = way < 0 ? 180 : 0;
      if (Math.abs(way) > 0.1 || Math.abs(facing - turn) > 0.5) {
        pos += way * (glide ? 1 - Math.exp(-dt * 7) : 1);
        turn += (facing - turn) * (glide ? 1 - Math.exp(-dt * 12) : 1);
        paint();
      }
      const on = stops.findLastIndex((stop) => pos >= stop - 1);
      if (on !== lit) {
        lit = on;
        rows.forEach((row, i) => row.toggleAttribute("data-on", i === on));
      }
      raf = requestAnimationFrame(tick);
    };

    const ro = new ResizeObserver(measure);
    ro.observe(frame);
    const io = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(raf);
      last = 0;
      if (entry.isIntersecting) raf = requestAnimationFrame(tick);
    });
    io.observe(frame);
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
    };
  }, []);

  return (
    <div ref={box} className="relative mt-header">
      <svg className="absolute inset-0 size-full overflow-visible" fill="none" aria-hidden>
        <path ref={trackRef} stroke="currentColor" strokeWidth="1.75" strokeDasharray="7 10" className="text-ink/30" />
        <path ref={lineRef} stroke="var(--accent)" strokeWidth="2.5" style={{ strokeDasharray: "0 99999" }} />
        <g ref={markRef} transform="scale(0)"><JourneyMark id="ugc-path-mark" /></g>
      </svg>
      <ol ref={list} className="relative">{children}</ol>
    </div>
  );
}

/* Industry tabs over one endless belt of 9:16 clips (reference: billo.app). The middle clip plays. A tab, an arrow, a
   click on a side clip or a swipe all glide the belt to that clip, the short way round, through the ones in between
   (client, 22 Dec 2026: it must scroll there, not appear); a drag moves it with the finger. Every card stays mounted and
   the loop writes its place each frame, so nothing pops in. */
const FADE = [1, 0.75, 0.45, 0.2, 0]; // by places from the middle
const BELT_SPRING = 7; // how firmly it settles
const BELT_MAX = 10; // cards per second

const beltPlace = (o: number) => {
  const far = Math.min(Math.abs(o), 4.5);
  const i = Math.min(Math.floor(far), 3);
  // Each card is 9% smaller than the one before it; the curve keeps the gaps between them even.
  const x = Math.sign(o) * (1.12 * far - 0.045 * far * far) * 100;
  return {
    transform: `translateX(calc(-50% + ${x.toFixed(2)}%)) scale(${(1 - far * 0.09).toFixed(4)})`,
    opacity: far >= 4 ? "0" : (FADE[i] + (FADE[i + 1] - FADE[i]) * (far - i)).toFixed(3),
    visibility: far < 4 ? ("visible" as const) : ("hidden" as const),
  };
};

export function AiUgcIndustryReel({ groups }: { groups: readonly { name: string; icon: ReactNode; clips: readonly UgcClip[] }[] }) {
  const cards = groups.flatMap((group, g) => group.clips.map((clip, i) => ({ ...clip, g, label: `Sample ${group.name.toLowerCase()} video ad ${i + 1} of ${group.clips.length}` })));
  const n = cards.length;
  const middleOf = (g: number) => cards.findIndex((card) => card.g === g) + Math.floor(groups[g].clips.length / 2);
  const first = middleOf(0);
  const [at, setAt] = useState(first);
  // The video starts once the belt has arrived (loading it mid-glide made the glide stutter); the one before it keeps its
  // own, paused, so it does not snap back to its first frame as it slides off.
  const [video, setVideo] = useState({ now: first, before: first });
  const belt = useRef<HTMLDivElement>(null);
  const move = useRef({ pos: first, to: first, speed: 0, last: 0, raf: 0 }); // in cards; never wrapped, so it can run on
  const drag = useRef<{ id: number; x: number; t: number; from: number; moved: boolean } | null>(null);
  const wrap = (d: number) => ((((d % n) + n * 1.5) % n) + n) % n - n / 2; // the short way round

  const paint = () => {
    Array.from(belt.current!.children, (el, i) => Object.assign((el as HTMLElement).style, beltPlace(wrap(i - move.current.pos))));
  };
  function tick(now: number) {
    const m = move.current;
    const dt = m.last ? Math.min(now - m.last, 40) / 1000 : 1 / 60;
    m.last = now;
    m.speed += (BELT_SPRING * BELT_SPRING * (m.to - m.pos) - 2 * BELT_SPRING * m.speed) * dt;
    m.speed = Math.max(-BELT_MAX, Math.min(BELT_MAX, m.speed));
    m.pos += m.speed * dt;
    const done = Math.abs(m.to - m.pos) < 0.002 && Math.abs(m.speed) < 0.02;
    if (done) m.pos = m.to;
    paint();
    m.raf = done ? 0 : requestAnimationFrame(tick);
    if (done) arrive();
  }
  const arrive = () => {
    const now = ((move.current.to % n) + n) % n;
    belt.current?.querySelectorAll("video").forEach((v) => { if (!belt.current!.children[now].contains(v)) v.pause(); });
    setVideo((v) => (v.now === now ? v : { now, before: v.now }));
  };
  const glideTo = (to: number) => {
    const m = move.current;
    m.to = to;
    setAt(((to % n) + n) % n);
    if (reducedMotion()) {
      m.pos = to;
      paint();
      arrive();
    } else if (!m.raf) {
      m.last = 0;
      m.raf = requestAnimationFrame(tick);
    }
  };
  const show = (i: number) => glideTo(move.current.to + wrap(i - move.current.to));
  useEffect(() => {
    const m = move.current;
    return () => cancelAnimationFrame(m.raf);
  }, []);

  const onPointerDown = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === "mouse" && e.button !== 0) return;
    drag.current = { id: e.pointerId, x: e.clientX, t: e.timeStamp, from: e.clientX, moved: false };
  };
  const onPointerMove = (e: PointerEvent<HTMLDivElement>) => {
    const d = drag.current;
    const m = move.current;
    if (!d || d.id !== e.pointerId || !e.buttons) return; // no button: it was let go outside
    if (!d.moved) {
      if (Math.abs(e.clientX - d.from) < 6) return;
      d.moved = true;
      e.currentTarget.setPointerCapture(e.pointerId);
      cancelAnimationFrame(m.raf);
      m.raf = 0;
    }
    const by = (d.x - e.clientX) / ((e.currentTarget.firstElementChild as HTMLElement).offsetWidth * 1.075);
    m.pos += by;
    m.speed = Math.max(-BELT_MAX, Math.min(BELT_MAX, (by * 1000) / Math.max(e.timeStamp - d.t, 8)));
    d.x = e.clientX;
    d.t = e.timeStamp;
    paint();
  };
  const onPointerEnd = (e: PointerEvent<HTMLDivElement>) => {
    const d = drag.current;
    const m = move.current;
    drag.current = null;
    if (!d) return;
    if (d.moved) {
      if (e.timeStamp - d.t > 100) m.speed = 0; // held still before letting go
      glideTo(Math.round(m.pos + m.speed * 0.15)); // a flick carries on
    } else if (e.type === "pointerup") {
      const card = (e.target as HTMLElement).closest<HTMLElement>("[data-i]");
      if (card) show(Number(card.dataset.i));
    }
  };

  const arrow = "flex size-11 cursor-pointer items-center justify-center rounded-full border border-oninverse/25 text-oninverse transition-colors hover:border-oninverse/55 hover:bg-oninverse/10";
  return (
    <div className="mt-10">
      <div role="group" aria-label="Industries" className="container-omh flex max-w-5xl flex-wrap justify-center gap-2">
        {groups.map((group, g) => (
          <button
            key={group.name}
            type="button"
            aria-pressed={cards[at].g === g}
            onClick={() => show(middleOf(g))}
            data-event="ai_ugc_industry_tab"
            className={`flex min-h-11 cursor-pointer items-center gap-2 rounded-full border px-4 font-sans text-base font-semibold transition-colors duration-300 max-sm:px-3 max-sm:text-sm ${
              cards[at].g === g ? "border-oninverse bg-oninverse text-inverse" : "border-oninverse/20 text-oninverse/75 hover:border-oninverse/55 hover:text-oninverse"
            }`}
          >
            {group.icon}
            {group.name}
          </button>
        ))}
      </div>
      <div
        ref={belt}
        className="ugc-belt mt-12 cursor-grab touch-pan-y select-none active:cursor-grabbing"
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerEnd}
        onPointerCancel={onPointerEnd}
        onDragStart={(e) => e.preventDefault()}
      >
        {cards.map((card, i) => (
          // The style is the starting place only: it never changes between renders, so React leaves the loop's values alone.
          <div key={i} data-i={i} aria-hidden={i !== at || undefined} className={`overflow-hidden rounded-[24px] bg-inverse ring-2 transition-shadow duration-500 ${i === at ? "ring-oninverse/60" : "ring-transparent"}`} style={beltPlace(wrap(i - first))}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={card.poster} alt="" loading="lazy" decoding="async" draggable={false} className="size-full object-cover" />
            {(i === video.now || i === video.before) && <div className="absolute inset-0"><AiUgcVideo src={card.src} poster={card.poster} label={i === at ? card.label : ""} /></div>}
            <span className="pointer-events-none absolute left-1/2 top-4 -translate-x-1/2 whitespace-nowrap rounded-full bg-black/65 px-3 py-1 text-sm font-semibold text-white">{groups[card.g].name}</span>
          </div>
        ))}
      </div>
      <p className="sr-only" aria-live="polite">{cards[at].label}</p>
      <div className="mt-8 flex justify-center gap-3">
        <button type="button" onClick={() => glideTo(move.current.to - 1)} aria-label="Previous video" data-event="ai_ugc_industry_previous" className={arrow}><ChevronLeft className="size-5" aria-hidden /></button>
        <button type="button" onClick={() => glideTo(move.current.to + 1)} aria-label="Next video" data-event="ai_ugc_industry_next" className={arrow}><ChevronRight className="size-5" aria-hidden /></button>
      </div>
    </div>
  );
}

/* Every ad on one canvas, laid out and sized as on vibiz.ai (client, 27 Dec 2026: "markup exactly the same, the only
   difference is it slides infinitely"): a dotted frame with the campaign's name, a drag hint and the zoom buttons in its
   corners, and the phones moving through it by themselves from right to left. A drag or a swipe moves them by hand and lets
   them carry on from there. Each phone's place is worked out from one distance, and one that leaves on the left joins again
   on the right, so there are no copies. It rests while off screen. Reduced motion: it only moves by hand. */
const PHONE_PITCH = 490; // px of a real-size phone's canvas from one phone to the next (434 wide, 56 apart)
const PHONE_FULL = 0.714; // a phone's scale at 100% zoom, so that 80% shows it 248px wide
const ZOOM = { min: 60, max: 100, step: 10, start: 80 }; // percent; ten phones fill a 1344px frame down to 45%
const SLIDE_SPEED = 45; // px per second

export function AiUgcCanvas({ campaign, hint, items }: { campaign: string; hint: readonly [drag: string, rest: string]; items: readonly { tag: string; phone: ReactNode }[] }) {
  const start = (ZOOM.start / 100) * PHONE_FULL;
  const [zoom, setZoom] = useState(ZOOM.start);
  const row = useRef<HTMLDivElement>(null);
  const view = useRef({ x: 0, y: 0, scale: start, goal: start, speed: SLIDE_SPEED, held: false }); // x, y: the point of the canvas in the middle of the frame
  const drag = useRef<{ id: number; x: number; y: number; t: number } | null>(null);
  const total = items.length * PHONE_PITCH;
  const place = (i: number, x: number, y: number, scale: number) => {
    const from = (((i * PHONE_PITCH - x + total / 2) % total) + total) % total;
    return `translate(${((from - total / 2) * scale).toFixed(2)}px, ${(-y * scale).toFixed(2)}px)`;
  };
  const paint = () => {
    const v = view.current;
    row.current!.style.setProperty("--s", String(v.scale));
    Array.from(row.current!.children, (el, i) => { (el as HTMLElement).style.transform = place(i, v.x, v.y, v.scale); });
  };

  useEffect(() => {
    const v = view.current;
    const still = reducedMotion();
    const cruise = still ? 0 : SLIDE_SPEED;
    v.speed = cruise;
    let raf = 0;
    let last = 0;
    const tick = (now: number) => {
      const dt = last ? Math.min(now - last, 50) / 1000 : 0;
      last = now;
      v.scale = still || Math.abs(v.goal - v.scale) < 0.001 ? v.goal : v.scale + (v.goal - v.scale) * (1 - Math.exp(-dt * 9));
      if (!v.held) {
        v.speed += (cruise - v.speed) * (1 - Math.exp(-dt * 2.5)); // a flick slows down to the usual pace
        v.x += (v.speed * dt) / v.scale;
      }
      paint();
      raf = requestAnimationFrame(tick);
    };
    const io = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(raf);
      last = 0;
      if (entry.isIntersecting) raf = requestAnimationFrame(tick);
    });
    io.observe(row.current!.parentElement!);
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps -- the phones never change
  }, []);

  const zoomBy = (step: number) => {
    const next = Math.min(ZOOM.max, Math.max(ZOOM.min, zoom + step));
    view.current.goal = (next / 100) * PHONE_FULL;
    setZoom(next);
  };
  const onPointerMove = (e: PointerEvent<HTMLDivElement>) => {
    const d = drag.current;
    const v = view.current;
    if (!d || d.id !== e.pointerId || !e.buttons) return; // no button: it was let go outside
    if (!v.held) {
      if (Math.hypot(e.clientX - d.x, e.clientY - d.y) < 6) return;
      v.held = true;
      e.currentTarget.setPointerCapture(e.pointerId);
    }
    const by = d.x - e.clientX;
    v.x += by / v.scale;
    // Up and down with the mouse only: a finger's up and down scrolls the page.
    if (e.pointerType === "mouse") v.y = Math.max(-240, Math.min(240, v.y + (d.y - e.clientY) / v.scale));
    v.speed = Math.max(-2500, Math.min(2500, (by * 1000) / Math.max(e.timeStamp - d.t, 8)));
    drag.current = { id: d.id, x: e.clientX, y: e.clientY, t: e.timeStamp };
  };
  const onPointerEnd = (e: PointerEvent<HTMLDivElement>) => {
    const v = view.current;
    if (v.held && drag.current && e.timeStamp - drag.current.t > 100) v.speed = 0; // held still before letting go
    drag.current = null;
    v.held = false;
  };

  const pill = "absolute flex h-11 items-center rounded-full border border-line bg-surface font-sans text-sm font-medium shadow-[0_1px_1px_rgb(0_0_0/0.08),0_4px_5px_rgb(0_0_0/0.08)]";
  const zoomButton = "flex size-11 cursor-pointer items-center justify-center rounded-full transition-colors hover:bg-ink/8 disabled:cursor-default disabled:opacity-35";
  return (
    <div className="ugc-canvas relative mt-header overflow-hidden border border-line">
      <div
        aria-hidden
        data-mock
        className="absolute inset-0 cursor-grab touch-pan-y select-none active:cursor-grabbing"
        onPointerDown={(e) => {
          if (e.pointerType === "mouse" && e.button !== 0) return;
          drag.current = { id: e.pointerId, x: e.clientX, y: e.clientY, t: e.timeStamp };
        }}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerEnd}
        onPointerCancel={onPointerEnd}
        onDragStart={(e) => e.preventDefault()}
      >
        {/* The styles are the starting place only: they never change between renders, so React leaves paint()'s values alone. */}
        <div ref={row} className="absolute left-1/2 top-[calc(50%+19px)]" style={{ "--s": start } as CSSProperties}>
          {items.map((item, i) => (
            <div key={item.tag} className="absolute size-0 will-change-transform" style={{ transform: place(i, 0, 0, start) }}>
              <div className="ugc-canvas__ad flex w-[434px] flex-col items-center gap-[17px]">
                <span className="flex h-10 items-center gap-2.5 whitespace-nowrap rounded-full border-2 border-line bg-surface px-5 font-sans text-h4 font-medium shadow-[0_4px_10px_rgb(0_0_0/0.15)]">Your brand <span className="text-ink/70">· {item.tag}</span></span>
                {item.phone}
              </div>
            </div>
          ))}
        </div>
      </div>
      <p aria-hidden className={`${pill} pointer-events-none left-4 top-4 gap-1 px-1.5`}>
        <span className="px-2.5 text-ink/70">{campaign}</span><ChevronRight className="size-3.5 text-ink/70" /><span className="ml-1 flex h-8 items-center rounded-full bg-inverse px-3 text-oninverse dark:bg-oninverse dark:text-inverse">{items.length} ads</span>
      </p>
      <p aria-hidden className={`${pill} pointer-events-none bottom-4 left-4 gap-2 px-3.5 text-ink/70 max-sm:left-3`}><Hand className="size-4" /><span>{hint[0]}<span className="max-[389px]:hidden"> {hint[1]}</span></span></p>
      <div role="group" aria-label="Zoom" className={`${pill} bottom-4 right-4 max-sm:right-3`}>
        <button type="button" className={zoomButton} disabled={zoom <= ZOOM.min} onClick={() => zoomBy(-ZOOM.step)} aria-label="Zoom out"><Minus className="size-4" /></button>
        <span aria-live="polite" className="w-11 text-center tabular-nums">{zoom}%</span>
        <button type="button" className={zoomButton} disabled={zoom >= ZOOM.max} onClick={() => zoomBy(ZOOM.step)} aria-label="Zoom in"><Plus className="size-4" /></button>
      </div>
    </div>
  );
}

/* One framed 16:9 video: plays silently while on screen, with a button to turn the sound on. The button sits on the left
   because the site's assistant bubble covers the bottom right corner of the screen. Reduced motion gets the browser's
   own controls, so the button goes. */
export function AiUgcShowcaseVideo({ clip, label }: { clip: UgcClip; label: string }) {
  const [muted, setMuted] = useState(true);
  const Icon = muted ? VolumeX : Volume2;
  return (
    <div className="relative mx-auto aspect-video w-full max-w-7xl overflow-hidden rounded-[20px] border border-oninverse/15">
      <AiUgcVideo {...clip} label={label} muted={muted} />
      <button
        type="button"
        onClick={() => setMuted(!muted)}
        aria-label={muted ? "Turn sound on" : "Turn sound off"}
        data-event="ai_ugc_service_video_sound"
        className="absolute bottom-6 left-6 flex size-12 cursor-pointer items-center justify-center rounded-full bg-black/60 text-white transition-colors hover:bg-black/80 max-sm:bottom-3 max-sm:left-3 max-sm:size-11 motion-reduce:hidden"
      >
        <Icon className="size-5" aria-hidden />
      </button>
    </div>
  );
}

/* Avatar preview: pictures appear along the pointer's path, behind the words, and fade out again. With no pointer on it
   (and on phones) they appear one by one round the words instead. Reduced motion: six of them stay in place. */
const TRAIL_GAP_PX = 60;

export function AiUgcTrail({ images, children }: { images: readonly string[]; children: ReactNode }) {
  const zone = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = zone.current;
    if (!el) return;
    const pool = Array.from(el.querySelectorAll<HTMLImageElement>(".ugc-face"));
    let n = 0;
    const place = (x: number, y: number) => {
      const img = pool[n++ % pool.length];
      img.style.left = `${x}px`;
      img.style.top = `${y}px`;
      img.style.zIndex = String(n);
      return img;
    };
    const pose = (deg: number, scale: number) => `translate(-50%, -50%) rotate(${deg}deg) scale(${scale})`;
    const tilt = () => (n % 2 ? 1 : -1) * (3 + Math.random() * 6);
    const round = (deg: number) => {
      const a = (deg * Math.PI) / 180;
      return [el.clientWidth * (0.5 + 0.38 * Math.cos(a)), el.clientHeight * (0.48 + 0.27 * Math.sin(a))] as const;
    };

    if (reducedMotion()) {
      [200, 160, 235, 20, 340, 305].forEach((deg) => {
        const img = place(...round(deg));
        img.style.transform = pose(tilt(), 1);
        img.style.opacity = "1";
      });
      return;
    }

    const show = (x: number, y: number, ms: number) => {
      const deg = tilt();
      place(x, y).animate(
        [
          { opacity: 0, transform: pose(deg, 0.8) },
          { opacity: 1, transform: pose(deg, 1), offset: 0.15 },
          { opacity: 1, transform: pose(deg, 1), offset: 0.6 },
          { opacity: 0, transform: pose(deg * 1.8, 0.92) },
        ],
        { duration: ms, easing: "ease-out" },
      );
    };

    let at = { x: -999, y: -999 };
    let moved = -9999;
    const onMove = (e: globalThis.PointerEvent) => {
      const box = el.getBoundingClientRect();
      const x = e.clientX - box.left;
      const y = e.clientY - box.top;
      moved = performance.now();
      if (Math.hypot(x - at.x, y - at.y) < TRAIL_GAP_PX) return;
      at = { x, y };
      show(x, y, 1400);
    };
    el.addEventListener("pointermove", onMove);

    let visible = false;
    let deg = 200;
    const io = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; });
    io.observe(el);
    const idle = setInterval(() => {
      if (!visible || document.hidden || performance.now() - moved < 1500) return;
      show(...round(deg), 2600);
      deg += 32;
    }, 420);
    return () => {
      el.removeEventListener("pointermove", onMove);
      io.disconnect();
      clearInterval(idle);
    };
  }, []);

  return (
    <div ref={zone} className="relative touch-pan-y overflow-clip">
      <div className="ugc-trail pointer-events-none absolute inset-0 isolate" aria-hidden>
        {/* Twice over, so a fast mouse can leave a long trail. */}
        {[...images, ...images].map((src, i) => (
          // eslint-disable-next-line @next/next/no-img-element
          <img key={i} src={src} alt="" loading="lazy" decoding="async" draggable={false} className="ugc-face" />
        ))}
      </div>
      <div className="relative">{children}</div>
    </div>
  );
}

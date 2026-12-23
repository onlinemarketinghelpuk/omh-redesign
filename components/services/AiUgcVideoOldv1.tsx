"use client";
/* oldv1 copy for /ai-ugc-video-ads-oldv1 (23 Dec 2026). Frozen: do not edit. */

import { useEffect, useRef, useState, type CSSProperties, type PointerEvent, type ReactNode } from "react";
import { ChevronLeft, ChevronRight, Volume2, VolumeX } from "lucide-react";
import { JourneyMark } from "@/components/services/LawFirmPpcInteractive";
import type { UgcClip } from "@/lib/content/ai-ugc-video-ads-oldv1";

/* Client pieces of /ai-ugc-video-ads. */

/* A silent looping clip that only plays while it is on screen (so dozens of them cost nothing off screen) and never
   autoplays for people who ask for reduced motion: they get the browser's controls instead, or just the poster when the
   clip is decoration (no label). */
const reducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export function AiUgcVideo({ src, poster, label, muted = true, className = "" }: UgcClip & { label: string; muted?: boolean; className?: string }) {
  const ref = useRef<HTMLVideoElement>(null);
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
  return <video ref={ref} src={src} poster={poster} muted={muted} loop playsInline preload="none" aria-label={label || undefined} aria-hidden={label ? undefined : true} className={`size-full object-cover ${className}`} />;
}

/* Tabs in the style of the law firm page's practice-area explorer. Panels are rendered and hidden, not unmounted, so
   every word stays in the HTML. */
export function AiUgcTabs({ label, tabs, children }: { label: string; tabs: readonly string[]; children: ReactNode[] }) {
  const [active, setActive] = useState(0);
  return (
    <div className="mt-12">
      <div role="tablist" aria-label={label} className="flex flex-wrap gap-2 sm:gap-2.5">
        {tabs.map((tab, i) => (
          <button
            key={tab}
            type="button"
            role="tab"
            id={`ugc-tab-${i}`}
            aria-selected={active === i}
            aria-controls={`ugc-panel-${i}`}
            onClick={() => setActive(i)}
            data-event="ai_ugc_capability_tab"
            className={`min-h-11 cursor-pointer rounded-[10px] border px-4 font-sans text-base font-semibold transition-colors duration-200 ${
              active === i ? "border-inverse bg-inverse text-oninverse" : "border-line bg-surface hover:border-ink/40"
            }`}
          >
            {tab}
          </button>
        ))}
      </div>
      {children.map((panel, i) => (
        <div key={i} role="tabpanel" id={`ugc-panel-${i}`} aria-labelledby={`ugc-tab-${i}`} hidden={active !== i} className="ugc-panel mt-8 rounded-card border border-line bg-surface p-8 max-sm:p-5">
          {panel}
        </div>
      ))}
    </div>
  );
}

/* A card that leans toward the pointer and straightens on hover, as the law firm page's statement does. */
export function AiUgcTilt({ children, className = "" }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const set = (x: number, y: number) => {
    ref.current?.style.setProperty("--rx", `${(-y * 8).toFixed(2)}deg`);
    ref.current?.style.setProperty("--ry", `${(x * 10).toFixed(2)}deg`);
  };
  return (
    <div
      className={`group/tilt [perspective:1200px] ${className}`}
      onPointerMove={(e) => {
        if (e.pointerType !== "mouse" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
        const r = e.currentTarget.getBoundingClientRect();
        set((e.clientX - r.left) / r.width - 0.5, (e.clientY - r.top) / r.height - 0.5);
      }}
      onPointerLeave={() => set(0, 0)}
    >
      <div ref={ref} className="transition-transform duration-500 ease-out [transform:rotate(-2deg)_rotateX(var(--rx,0deg))_rotateY(var(--ry,0deg))] group-hover/tilt:[transform:rotate(0deg)_rotateX(var(--rx,0deg))_rotateY(var(--ry,0deg))] motion-reduce:transition-none">
        {children}
      </div>
    </div>
  );
}

/* The curved slider: cards on the inside of a ring, seen from its middle, so the row bends towards you at both ends.
   It turns right to left without stopping, hover included (client, 22 Dec 2026), loops because it is a ring, and can be
   dragged, swiped or stepped with the arrows. Only the cards in view are shown and play. The clips go round a whole
   number of times (at least 20 cards), so the join never shows. Geometry is in globals.css (.ugc-ring): every card is
   placed by its own --a. Do not go back to one rotated preserve-3d list: it sat exactly on the camera plane and whole
   runs of cards went missing on the client's screen. */
const MIN_CARDS = 20;
const TURN_DEG_PER_S = 3;
// Degrees a card at the middle turns per pixel; k is the ring's radius per pixel of card pitch (card width + 10px gap).
const degPerPx = (list: HTMLElement, k: number) => 180 / Math.PI / (((list.firstElementChild as HTMLElement).offsetWidth + 10) * k);
const fromMiddle = (deg: number) => (((deg % 360) + 540) % 360) - 180; // -180 to 180, 0 is the middle of the screen

export function AiUgcRing({ label, clips }: { label: string; clips: readonly (UgcClip & { tag: string })[] }) {
  const count = clips.length * Math.ceil(MIN_CARDS / clips.length);
  const step = 360 / count; // degrees between cards
  const box = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLUListElement>(null);
  const turn = useRef(0); // degrees turned so far
  const speed = useRef(0); // degrees per second
  const nudge = useRef(0); // degrees an arrow press still has to cover
  const drag = useRef<{ id: number; x: number; t: number; from: number; moved: boolean } | null>(null);
  const k = 0.5 / Math.sin(Math.PI / count);

  useEffect(() => {
    const frame = box.current;
    const el = ring.current;
    if (!frame || !el) return;
    const glide = !reducedMotion();
    const cards = Array.from(el.children as HTMLCollectionOf<HTMLElement>, (li) => ({ li, video: li.querySelector("video")!, on: null as boolean | null }));
    let raf = 0;
    let last = 0;
    let limit = 180; // degrees from the centre at which a card has left the screen
    const measure = () => {
      limit = Math.atan(((frame.clientWidth / 2) * Math.PI * degPerPx(el, k)) / 180) * (180 / Math.PI) + step;
    };
    const ro = new ResizeObserver(measure);
    ro.observe(frame);
    const tick = (now: number) => {
      const dt = last ? Math.min(now - last, 50) / 1000 : 0;
      last = now;
      if (!drag.current?.moved) {
        speed.current += ((glide ? TURN_DEG_PER_S : 0) - speed.current) * (1 - Math.exp(-dt * 3));
        const by = glide ? nudge.current * (1 - Math.exp(-dt * 7)) : nudge.current;
        nudge.current -= by;
        turn.current += speed.current * dt + by;
      }
      cards.forEach((card, i) => {
        const angle = fromMiddle(i * step - turn.current);
        const on = Math.abs(angle) < limit;
        if (on) card.li.style.setProperty("--a", `${-angle}deg`);
        if (on === card.on) return;
        card.on = on;
        card.li.style.visibility = on ? "" : "hidden";
        if (on && glide) card.video.play().catch(() => {});
        else card.video.pause();
      });
      raf = requestAnimationFrame(tick);
    };
    const io = new IntersectionObserver(
      ([entry]) => {
        cancelAnimationFrame(raf);
        last = 0;
        if (entry.isIntersecting) raf = requestAnimationFrame(tick);
        else cards.forEach((card) => { card.on = null; card.video.pause(); });
      },
      { rootMargin: "100px" },
    );
    io.observe(frame);
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
    };
  }, [step, k]);

  const onPointerDown = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === "mouse" && e.button !== 0) return;
    drag.current = { id: e.pointerId, x: e.clientX, t: e.timeStamp, from: e.clientX, moved: false };
  };
  const onPointerMove = (e: PointerEvent<HTMLDivElement>) => {
    const d = drag.current;
    if (!d || d.id !== e.pointerId) return;
    if (!d.moved) {
      if (Math.abs(e.clientX - d.from) < 5) return;
      d.moved = true;
      nudge.current = 0;
      e.currentTarget.setPointerCapture(e.pointerId);
    }
    const by = (d.x - e.clientX) * degPerPx(ring.current!, k);
    turn.current += by;
    // Kept as the throw speed when the drag ends; the loop then eases it back to the normal pace.
    speed.current = Math.max(-90, Math.min(90, (by * 1000) / Math.max(e.timeStamp - d.t, 8)));
    d.x = e.clientX;
    d.t = e.timeStamp;
  };
  const onPointerEnd = (e: PointerEvent<HTMLDivElement>) => {
    if (drag.current?.moved && e.timeStamp - drag.current.t > 100) speed.current = 0; // held still before letting go
    drag.current = null;
  };

  const arrow = "flex size-11 cursor-pointer items-center justify-center rounded-full border border-oninverse/25 text-oninverse transition-colors hover:border-oninverse/55 hover:bg-oninverse/10";
  return (
    <div role="region" aria-roledescription="carousel" aria-label={label}>
      <div
        ref={box}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerEnd}
        onPointerCancel={onPointerEnd}
        onDragStart={(e) => e.preventDefault()}
        className="ugc-ring cursor-grab touch-pan-y select-none active:cursor-grabbing"
        style={{ "--k": k.toFixed(4) } as CSSProperties}
      >
        <ul ref={ring}>
          {Array.from({ length: count }, (_, i) => {
            const clip = clips[i % clips.length];
            const repeat = i >= clips.length;
            return (
              <li key={i} aria-hidden={repeat || undefined} className="overflow-hidden rounded-card bg-inverse" style={{ "--a": `${-fromMiddle(i * step)}deg`, visibility: Math.abs(fromMiddle(i * step)) < 70 ? undefined : "hidden" } as CSSProperties}>
                <video src={clip.src} poster={clip.poster} muted loop playsInline preload="none" aria-label={repeat ? undefined : `Sample ${clip.tag.toLowerCase()} video ad`} className="size-full object-cover object-[50%_30%]" />
                <span className="absolute bottom-3 left-3 rounded-full bg-black/65 px-3 py-1 text-sm font-semibold text-white">{clip.tag}</span>
              </li>
            );
          })}
        </ul>
      </div>
      <div className="mt-8 flex justify-center gap-3">
        <button type="button" onClick={() => { nudge.current -= step; }} aria-label="Show previous videos" data-event="ai_ugc_slider_previous" className={arrow}>
          <ChevronLeft className="size-5" aria-hidden />
        </button>
        <button type="button" onClick={() => { nudge.current += step; }} aria-label="Show more videos" data-event="ai_ugc_slider_next" className={arrow}>
          <ChevronRight className="size-5" aria-hidden />
        </button>
      </div>
    </div>
  );
}

/* "How it works" path: the law firm ring's dashed line, arrow and card states (client, 22 Dec 2026), bent through the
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
    if (!d || d.id !== e.pointerId) return;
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

/* One framed 16:9 video: plays silently while on screen, with a button to turn the sound on. The button sits on the left
   because the site's assistant bubble covers the bottom right corner of the screen. */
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
        data-event="ai_ugc_showreel_sound"
        className="absolute bottom-6 left-6 flex size-12 cursor-pointer items-center justify-center rounded-full bg-black/60 text-white transition-colors hover:bg-black/80 max-sm:bottom-3 max-sm:left-3 max-sm:size-11"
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

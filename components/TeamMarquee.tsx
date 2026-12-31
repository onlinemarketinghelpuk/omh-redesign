"use client";

import { useEffect, useRef, type PointerEvent } from "react";
import Image from "@/components/ui/SiteImage";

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

export function TeamMarquee({ people }: { people: { name: string; role: string; photo: string }[] }) {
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

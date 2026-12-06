"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { type CSSProperties, type ReactNode, useEffect, useRef, useState } from "react";

/*
  The 3D ring of reels from the home page's Instagram section, shared by InstagramCarousel and the voice pages'
  video reels (components/voice-agents/ReelRing.tsx). It places the cards, drags, autoplays and draws the arrows
  and dots; the caller draws each card from the position props it is given. Arrows and dots take the text colour,
  so the ring works on dark and light bands.
*/

const AUTOPLAY_MS = 3500;
const DRAG_STEP_PX = 180; // Dragging this far moves the ring on by one reel, about the gap between two cards.
const DRAG_START_PX = 5; // Less than this is a click on the reel, not a drag.
const FLICK_PX = 40; // A short, quick drag still moves on one reel.
const VISIBLE_EITHER_SIDE = 2;

export type CardPosition = { className: string; style: CSSProperties; tabIndex?: number };

export function Coverflow({
  count,
  label,
  held = false,
  fade = true,
  ringClass,
  renderCard,
}: {
  count: number;
  label: string; // "reel", for the arrow and dot labels
  held?: boolean; // stop autoplay, e.g. while the caller's popup plays
  fade?: boolean; // see-through side cards, for dark bands; false keeps them solid (light bands, where see-through looks washed out)
  ringClass: string; // height of the ring (a card's height); may set --ring-step, the gap from card to card as a % of a card's width (62% default)
  renderCard: (index: number, position: CardPosition) => ReactNode;
}) {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  // How far the ring is being dragged, in reels (fractions while moving). Null when nothing is being dragged.
  const [drag, setDrag] = useState<number | null>(null);
  const dragStart = useRef<number | null>(null);
  const dragged = useRef(false);
  const dragging = drag !== null;

  const go = (step: number) => setActive((current) => (current + step + count) % count);

  useEffect(() => {
    if (paused || dragging || held || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = setInterval(() => setActive((current) => (current + 1) % count), AUTOPLAY_MS);
    return () => clearInterval(timer);
  }, [paused, dragging, held, count]);

  function endDrag(clientX: number) {
    if (dragStart.current === null) return;
    const moved = clientX - dragStart.current;
    dragStart.current = null;
    setDrag(null);
    if (!dragged.current) return;
    const steps = Math.round(moved / DRAG_STEP_PX) || (Math.abs(moved) > FLICK_PX ? Math.sign(moved) : 0);
    setActive((current) => (((current - steps) % count) + count) % count);
  }

  const arrow = "grid size-10 cursor-pointer place-items-center rounded-full border border-current/12 bg-current/10 transition hover:bg-amber hover:text-oninverse";

  return (
    <div
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
    >
      {/* touch-pan-y: a vertical swipe still scrolls the page, a sideways one drags the ring. */}
      <div
        className={`relative mx-auto cursor-grab touch-pan-y select-none active:cursor-grabbing ${ringClass}`}
        style={{ perspective: "1400px" }}
        onDragStart={(e) => e.preventDefault()}
        onPointerDown={(e) => {
          if (e.button !== 0) return;
          dragStart.current = e.clientX;
          dragged.current = false;
        }}
        onPointerMove={(e) => {
          if (dragStart.current === null) return;
          const moved = e.clientX - dragStart.current;
          if (!dragged.current && Math.abs(moved) < DRAG_START_PX) return;
          // Captured only once it is a drag: capturing on press would stop a plain click reaching the card.
          if (!dragged.current) e.currentTarget.setPointerCapture(e.pointerId);
          dragged.current = true;
          setDrag(moved / DRAG_STEP_PX);
        }}
        onPointerUp={(e) => endDrag(e.clientX)}
        onPointerCancel={(e) => endDrag(e.clientX)}
        onClickCapture={(e) => {
          // The click that ends a drag must not open the card it finished on.
          if (!dragged.current) return;
          dragged.current = false;
          e.preventDefault();
          e.stopPropagation();
        }}
      >
        {/* pointer-events-none: the side cards sit behind this layer in 3D, and it would otherwise take their clicks. */}
        <div className="pointer-events-none absolute inset-0 [transform-style:preserve-3d]">
          {Array.from({ length: count }, (_, index) => {
            // The shortest way round the ring, so the last card sits to the left of the first.
            let offset = (((index - active + (drag ?? 0)) % count) + count) % count;
            if (offset > count / 2) offset -= count;
            const distance = Math.abs(offset);
            const hidden = distance > VISIBLE_EITHER_SIDE;
            const dim = Math.min(distance, 1);

            return renderCard(index, {
              className: `absolute left-1/2 top-0 overflow-hidden ${dragging ? "" : "transition-all duration-700 ease-out"}`,
              tabIndex: hidden ? -1 : undefined,
              style: {
                transform: `translateX(-50%) translateX(calc(${offset} * var(--ring-step, 62%))) translateZ(${-distance * 160}px) rotateY(${offset * -32}deg)`,
                zIndex: 10 - Math.round(distance),
                opacity: fade
                  ? hidden ? Math.max(0, 0.5 * (VISIBLE_EITHER_SIDE + 1 - distance)) : 1 - distance * 0.25
                  : Math.max(0, Math.min(1, VISIBLE_EITHER_SIDE + 1 - distance)),
                pointerEvents: hidden ? "none" : "auto",
                filter: distance === 0 ? "none" : `saturate(${1 - dim * 0.4}) brightness(${1 - dim * 0.3})`,
              },
            });
          })}
        </div>
      </div>

      <div className="mt-6 flex items-center justify-center gap-4">
        <button type="button" aria-label={`Previous ${label}`} onClick={() => go(-1)} className={arrow}>
          <ChevronLeft className="size-5" aria-hidden />
        </button>
        <div className="flex gap-1.5">
          {Array.from({ length: count }, (_, index) => (
            <button
              key={index}
              type="button"
              aria-label={`Go to ${label} ${index + 1}`}
              aria-current={index === active || undefined}
              onClick={() => setActive(index)}
              className={`h-1.5 cursor-pointer rounded-full transition-all ${index === active ? "w-6 bg-amber" : "w-1.5 bg-current/40"}`}
            />
          ))}
        </div>
        <button type="button" aria-label={`Next ${label}`} onClick={() => go(1)} className={arrow}>
          <ChevronRight className="size-5" aria-hidden />
        </button>
      </div>
    </div>
  );
}

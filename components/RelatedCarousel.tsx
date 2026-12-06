"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { ArrowRight } from "@/components/ui/Button";
import type { RelatedServiceLink } from "@/components/RelatedServices";

/* Related-service cards as a slider (client, 7 Dec 2026): three to a view from 1024px, two from 640px, one on phones.
   A native scroll-snap track, so touch swipe and trackpads work as they do anywhere else; arrows move one card and
   wrap round; it advances on its own every 6 seconds, held while the pointer or keyboard focus is on it and off for
   reduced motion. When every card fits (three links on a laptop) there are no arrows and no autoplay. */

export function RelatedCarousel({ header, links, eventPrefix }: { header: ReactNode; links: RelatedServiceLink[]; eventPrefix: string }) {
  const track = useRef<HTMLDivElement>(null);
  const [scrollable, setScrollable] = useState(false);
  const [held, setHeld] = useState(false);
  const [tick, setTick] = useState(0);

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    const measure = () => setScrollable(el.scrollWidth > el.clientWidth + 1);
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const move = useCallback((direction: 1 | -1) => {
    const el = track.current;
    const card = el?.firstElementChild as HTMLElement | null;
    if (!el || !card) return;
    const step = card.offsetWidth + parseFloat(getComputedStyle(el).columnGap || "0");
    const max = el.scrollWidth - el.clientWidth;
    const left =
      direction > 0 ? (el.scrollLeft >= max - 2 ? 0 : el.scrollLeft + step) : el.scrollLeft <= 2 ? max : el.scrollLeft - step;
    el.scrollTo({ left, behavior: "smooth" });
    setTick((value) => value + 1);
  }, []);

  // A timeout per move, so an arrow press or a swipe restarts the wait.
  useEffect(() => {
    if (!scrollable || held || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = setTimeout(() => move(1), 6000);
    return () => clearTimeout(timer);
  }, [scrollable, held, tick, move]);

  const arrow = "flex size-11 items-center justify-center rounded-full border border-line text-ink transition-colors hover:border-amber hover:text-amber-deep";

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label="Related services"
      onMouseEnter={() => setHeld(true)}
      onMouseLeave={() => setHeld(false)}
      onFocus={() => setHeld(true)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setHeld(false);
      }}
      className="grid grid-cols-12 gap-x-10 gap-y-8 max-wide:block"
    >
      <div className="col-span-4 max-wide:mb-stack">
        {header}
        {scrollable && (
          <div className="mt-8 flex gap-3">
            <button type="button" onClick={() => move(-1)} aria-label="Show previous services" data-event={`${eventPrefix}_related_previous`} className={arrow}>
              <span aria-hidden>←</span>
            </button>
            <button type="button" onClick={() => move(1)} aria-label="Show more services" data-event={`${eventPrefix}_related_next`} className={arrow}>
              <span aria-hidden>→</span>
            </button>
          </div>
        )}
      </div>
      {/* py-3/-my-3 leaves room for the cards' hover lift inside the scroll box. */}
      <div
        ref={track}
        onTouchStart={() => setTick((value) => value + 1)}
        className="col-span-8 -my-3 flex min-w-0 snap-x snap-mandatory gap-5 overflow-x-auto py-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {links.map((link, index) => (
          <Link
            key={link.href}
            href={link.href}
            data-event={`${eventPrefix}_related_service_click`}
            data-service={link.title}
            className="surface-card group flex shrink-0 basis-full snap-start flex-col rounded-card border border-line bg-warm/55 p-6 text-ink sm:basis-[calc((100%_-_1.25rem)/2)] lg:basis-[calc((100%_-_2.5rem)/3)]"
          >
            <span className="text-body font-semibold tabular-nums tracking-[0.12em] text-amber">{String(index + 1).padStart(2, "0")}</span>
            <h3 className="mt-5 flex items-start justify-between gap-2 font-sans text-h4 font-semibold transition-colors group-hover:text-amber-deep">
              {/* Arrow pinned to the card edge, so one-line and two-line titles put it in the same place. */}
              <span>{link.title}</span>
              <ArrowRight className="mt-1 size-4 shrink-0 transition-transform duration-500 group-hover:translate-x-1" />
            </h3>
            {link.body && <p className="mt-3 text-body leading-relaxed text-ink/70">{link.body}</p>}
          </Link>
        ))}
      </div>
    </div>
  );
}

"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import type { RelatedServiceLink } from "@/components/RelatedServices";
import Image from "@/components/ui/SiteImage";

/* Related-service cards as a slider (client, 7 Dec 2026): three to a view from 1024px (two when there are only two), two from 640px, one on phones.
   A native scroll-snap track, so touch swipe and trackpads work as they do anywhere else; arrows move one card and
   wrap round; it advances on its own every 6 seconds, held while the pointer or keyboard focus is on it and off for
   reduced motion. When every card fits (three links on a laptop) there are no arrows and no autoplay. */

type Card = RelatedServiceLink & { photo: NonNullable<RelatedServiceLink["photo"]> };

export function RelatedCarousel({ label, header, links, eventPrefix }: { label: string; header: ReactNode; links: Card[]; eventPrefix: string }) {
  const pair = links.length < 3;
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
      aria-label={label}
      onMouseEnter={() => setHeld(true)}
      onMouseLeave={() => setHeld(false)}
      onFocus={() => setHeld(true)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setHeld(false);
      }}
    >
      <div className="flex items-end justify-between gap-x-16 gap-y-7 max-lg:flex-col max-lg:items-start">
        <div className="min-w-0">{header}</div>
        {scrollable && (
          <div className="flex shrink-0 gap-3">
            <button type="button" onClick={() => move(-1)} aria-label="Show previous services" data-event={`${eventPrefix}_related_previous`} className={arrow}>
              <ArrowLeft className="size-5" aria-hidden />
            </button>
            <button type="button" onClick={() => move(1)} aria-label="Show more services" data-event={`${eventPrefix}_related_next`} className={arrow}>
              <ArrowRight className="size-5" aria-hidden />
            </button>
          </div>
        )}
      </div>
      {/* pt-3/-mt-3 (and the same below) leaves room for the cards' hover lift inside the scroll box. */}
      <div
        ref={track}
        onTouchStart={() => setTick((value) => value + 1)}
        className="-mb-3 mt-[calc(var(--gap-header)-0.75rem)] flex min-w-0 snap-x snap-mandatory gap-5 overflow-x-auto py-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {links.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            data-event={`${eventPrefix}_related_service_click`}
            data-service={link.title}
            className={`surface-card group flex shrink-0 basis-full snap-start flex-col overflow-hidden rounded-card border border-line bg-surface text-ink sm:basis-[calc((100%_-_1.25rem)/2)] ${pair ? "" : "lg:basis-[calc((100%_-_2.5rem)/3)]"}`}
          >
            <span className={`relative block shrink-0 overflow-hidden bg-soft ${pair ? "aspect-[2/1] max-lg:aspect-[3/2]" : "aspect-[3/2]"}`}>
              <Image
                src={link.photo.src}
                alt=""
                fill
                draggable={false}
                sizes={`(max-width: 640px) 100vw, ${pair ? "50vw" : "(max-width: 1024px) 50vw, 33vw"}`}
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-105 motion-reduce:transition-none"
                style={{ objectPosition: link.photo.position }}
              />
            </span>
            <span className="flex flex-1 flex-col p-card-lg">
              {link.kicker && <span className="mb-1.5 block text-body font-medium text-muted">{link.kicker}</span>}
              <span className="flex items-start justify-between gap-4">
                <h3 className="font-sans text-h4 font-semibold leading-snug">{link.title}</h3>
                <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-amber text-white transition-transform duration-300 group-hover:translate-x-1" aria-hidden>
                  <ArrowRight className="size-5" />
                </span>
              </span>
              {link.body && <span className="mt-3 block text-body leading-relaxed text-ink/75">{link.body}</span>}
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
}

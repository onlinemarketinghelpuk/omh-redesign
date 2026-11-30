"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import Image from "@/components/ui/SiteImage";

/* Image showcase: one large frame that slides between images, with a numbered caption card per slide beside it
   (from 1152px; under it below that). Arrows on the frame, swipe on touch screens, arrow keys when focused.
   Screenshots sit whole on a white mat (graphics are never cropped, design rule 12); photos fill the frame. */

export type MediaSlide = {
  src: string;
  alt: string;
  title: string;
  caption: string;
  /** "contain" for screenshots and graphics with text in them, "cover" for photos. */
  fit: "contain" | "cover";
};

export function MediaCarousel({ slides, label, eventPrefix }: { slides: readonly MediaSlide[]; label: string; eventPrefix: string }) {
  const [current, setCurrent] = useState(0);
  const touchX = useRef<number | null>(null);
  const count = slides.length;
  const show = (index: number) => setCurrent((index + count) % count);

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
      event.preventDefault();
      show(current + (event.key === "ArrowLeft" ? -1 : 1));
    }
  };

  const arrow =
    "absolute top-1/2 z-10 flex size-11 -translate-y-1/2 items-center justify-center rounded-full border border-line bg-surface/95 text-ink shadow-sm transition-colors hover:border-ink/40 hover:text-amber-deep";

  return (
    <div role="region" aria-roledescription="carousel" aria-label={label} onKeyDown={onKeyDown} className="grid gap-x-12 gap-y-6 wide:grid-cols-12">
      <div className="min-w-0 wide:order-2 wide:col-span-8">
        <div
          className="relative overflow-hidden rounded-[18px] border-2 border-ink/25 bg-white"
          onTouchStart={(event) => (touchX.current = event.touches[0].clientX)}
          onTouchEnd={(event) => {
            if (touchX.current === null) return;
            const dx = event.changedTouches[0].clientX - touchX.current;
            touchX.current = null;
            if (Math.abs(dx) > 40) show(current + (dx < 0 ? 1 : -1));
          }}
        >
          <div className="flex transition-transform duration-500 ease-[cubic-bezier(.2,.8,.2,1)] motion-reduce:transition-none" style={{ transform: `translateX(-${current * 100}%)` }}>
            {slides.map((slide, index) => (
              <figure
                key={slide.src}
                role="group"
                aria-roledescription="slide"
                aria-label={`${index + 1} of ${count}: ${slide.title}`}
                aria-hidden={index === current ? undefined : true}
                className="relative aspect-[16/10] w-full shrink-0"
              >
                <Image
                  src={slide.src}
                  alt={slide.alt}
                  fill
                  sizes="(min-width: 1152px) 66vw, 100vw"
                  className={slide.fit === "cover" ? "object-cover object-top" : "object-contain p-[3%]"}
                />
              </figure>
            ))}
          </div>
          <button type="button" onClick={() => show(current - 1)} aria-label="Show previous image" data-event={`${eventPrefix}_media_previous`} className={`${arrow} left-3`}>
            <ChevronLeft className="size-5" aria-hidden />
          </button>
          <button type="button" onClick={() => show(current + 1)} aria-label="Show next image" data-event={`${eventPrefix}_media_next`} className={`${arrow} right-3`}>
            <ChevronRight className="size-5" aria-hidden />
          </button>
        </div>
      </div>

      <ol className="grid content-start gap-3 wide:order-1 wide:col-span-4">
        {slides.map((slide, index) => (
          <li key={slide.src}>
            <button
              type="button"
              onClick={() => show(index)}
              aria-current={index === current ? "true" : undefined}
              data-event={`${eventPrefix}_media_select`}
              className={`w-full rounded-card border p-5 text-left transition-colors ${index === current ? "border-amber bg-soft/60" : "border-line hover:border-ink/30"}`}
            >
              <span className="flex items-baseline gap-3 font-sans text-h4 font-semibold">
                <span className="text-body tabular-nums tracking-[0.14em] text-amber-deep">{String(index + 1).padStart(2, "0")}</span>
                {slide.title}
              </span>
              <span className="mt-2 block text-body leading-relaxed text-ink/70">{slide.caption}</span>
            </button>
          </li>
        ))}
      </ol>
    </div>
  );
}

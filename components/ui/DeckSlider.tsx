"use client";

import { useRef, useState, type ReactNode } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { AiUgcGlow } from "@/components/services/AiUgcVideo";

/* The hero slider of /insights and /case-studies (client, 28 and 29 Dec 2026): a deck
   of black cards, the next two showing behind the front one (.ins-deck in globals.css places them by data-at). It turns by
   itself: the filling bar is a CSS animation and its end brings the next card, so it waits under the mouse, off screen
   (MotionGate) and for reduced motion without a timer. An arrow, a bar or a swipe stops it for good. */
export type DeckCard = { key: string; title: string; href: string; content: ReactNode };

/** `label` names the slider and `noun` one card, for screen readers. */
export function DeckSlider({ cards, label, noun }: { cards: DeckCard[]; label: string; noun: string }) {
  const [active, setActive] = useState(0);
  const [auto, setAuto] = useState(true);
  const touchX = useRef(0);
  const count = cards.length;
  if (!count) return null;

  const go = (index: number) => {
    setAuto(false);
    setActive((index + count) % count);
  };
  const arrow =
    "flex size-11 shrink-0 cursor-pointer items-center justify-center rounded-full border border-line bg-surface text-ink transition-colors duration-200 hover:border-amber hover:bg-amber hover:text-white";

  return (
    <div
      className="ins-deck min-w-0 touch-pan-y"
      role="group"
      aria-roledescription="carousel"
      aria-label={label}
      onTouchStart={(event) => (touchX.current = event.changedTouches[0].clientX)}
      onTouchEnd={(event) => {
        const moved = event.changedTouches[0].clientX - touchX.current;
        if (Math.abs(moved) > 45) go(active + (moved < 0 ? 1 : -1));
      }}
    >
      <AiUgcGlow>
        <ul className="grid" aria-live={auto ? "off" : "polite"}>
          {cards.map((card, i) => {
            const behind = (i - active + count) % count;
            return (
              <li key={card.key} inert={behind !== 0} data-at={count > 3 && behind === count - 1 ? "gone" : Math.min(behind, 3)} className="min-w-0 [grid-area:1/1]">
                <Link
                  href={card.href}
                  className="ugc-glow group flex h-full flex-col rounded-card border border-oninverse/15 bg-inverse p-3 text-oninverse shadow-[0_40px_80px_-48px_rgb(var(--accent-rgb)/0.9)] [--from-x:0%] [--from-y:100%]"
                >
                  {card.content}
                </Link>
              </li>
            );
          })}
        </ul>
      </AiUgcGlow>

      {count > 1 && (
        <div className="mt-4 flex items-center gap-3">
          <ul className="flex flex-1 gap-1.5">
            {cards.map((card, i) => (
              <li key={card.key} className="flex-1">
                <button type="button" onClick={() => go(i)} aria-label={`Show ${noun} ${i + 1} of ${count}: ${card.title}`} aria-current={i === active ? "true" : undefined} className="flex min-h-11 w-full cursor-pointer items-center">
                  <span className="block h-1 w-full overflow-hidden rounded-full bg-ink/15">
                    {i <= active && (
                      <span
                        className={`block h-full rounded-full bg-amber ${i === active && auto ? "ins-deck__fill" : ""}`}
                        onAnimationEnd={() => setActive((active + 1) % count)}
                      />
                    )}
                  </span>
                </button>
              </li>
            ))}
          </ul>
          <button type="button" onClick={() => go(active - 1)} aria-label={`Previous ${noun}`} className={arrow}><ArrowLeft className="size-5" aria-hidden /></button>
          <button type="button" onClick={() => go(active + 1)} aria-label={`Next ${noun}`} className={arrow}><ArrowRight className="size-5" aria-hidden /></button>
        </div>
      )}
    </div>
  );
}

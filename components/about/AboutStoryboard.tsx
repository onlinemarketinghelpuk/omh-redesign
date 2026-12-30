"use client";

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { ChevronDown } from "lucide-react";
import { flushSync } from "react-dom";
import Image from "@/components/ui/SiteImage";

/* The two interactive sections of /about-us (client, 30 Dec 2026). */

export type Frame = { src: string; alt: string; position: string; title?: string; text: string };

/* "Our story" as a storyboard played by scrolling. From 1024px the screen stays in view beside the four parts, shows the
   picture of the part being read, and the line beside them fills up to it; a bar under the screen goes to its part. Below
   that every part carries its own picture. All of the text is always on the page. */
export function StoryStage({ heading, frames }: { heading?: ReactNode; frames: readonly Frame[] }) {
  const [active, setActive] = useState(0);
  const list = useRef<HTMLOListElement>(null);

  useEffect(() => {
    const parts = Array.from(list.current!.children);
    // The part that crosses the middle of the window is the one being read.
    const io = new IntersectionObserver(
      (entries) => entries.forEach((entry) => entry.isIntersecting && setActive(parts.indexOf(entry.target))),
      { rootMargin: "-45% 0px -54% 0px" },
    );
    parts.forEach((part) => io.observe(part));
    return () => io.disconnect();
  }, []);

  return (
    <div className="grid gap-x-16 gap-y-header lg:grid-cols-2">
      <div className="lg:sticky lg:top-24 lg:self-start">
        {heading}
        <div className={`${heading ? "mt-8 " : ""}rounded-card bg-inverse p-3 shadow-[0_40px_80px_-48px_rgb(var(--accent-rgb)/0.9)] max-lg:hidden`}>
          <div className="relative aspect-[3/2] overflow-hidden rounded-[10px]">
            {frames.map((frame, i) => (
              <Image
                key={frame.src}
                src={frame.src}
                alt={frame.alt}
                aria-hidden={i !== active}
                fill
                sizes="(max-width: 1024px) 1px, 45vw"
                className={`object-cover transition-[opacity,scale] duration-700 ease-out motion-reduce:transition-none ${frame.position} ${i === active ? "" : "scale-105 opacity-0"}`}
              />
            ))}
          </div>
          <div className="flex items-center gap-4 px-2 pt-1">
            <div className="flex flex-1 gap-1.5">
              {frames.map((frame, i) => (
                <button
                  key={frame.src}
                  type="button"
                  aria-label={`Go to part ${i + 1} of ${frames.length}`}
                  aria-current={i === active ? "true" : undefined}
                  onClick={() => list.current!.children[i].scrollIntoView({ block: "center", behavior: "smooth" })}
                  className="flex min-h-11 flex-1 cursor-pointer items-center"
                >
                  <span className="block h-1 w-full overflow-hidden rounded-full bg-oninverse/20">
                    <span className={`block h-full origin-left rounded-full bg-amber transition-transform duration-700 motion-reduce:transition-none ${i <= active ? "" : "scale-x-0"}`} />
                  </span>
                </button>
              ))}
            </div>
            <span aria-hidden className="font-sans text-body font-semibold tabular-nums text-oninverse">{active + 1}/{frames.length}</span>
          </div>
        </div>
      </div>

      <ol ref={list} className="relative grid gap-10 lg:gap-0">
        {frames.map((frame, i) => (
          <li key={frame.src} className="relative pl-16 max-sm:pl-0 lg:pb-24 lg:last:pb-0">
            {/* The line to the next part; it fills once that part has been reached. */}
            {i < frames.length - 1 && (
              <span aria-hidden className="absolute -bottom-10 left-[21px] top-0 w-0.5 bg-line max-sm:hidden lg:bottom-0">
                <span className={`block size-full origin-top bg-amber transition-transform duration-700 motion-reduce:transition-none ${i < active ? "" : "scale-y-0"}`} />
              </span>
            )}
            <span
              aria-hidden
              className={`absolute left-0 top-0 z-10 flex size-11 items-center justify-center rounded-full border font-sans text-body font-semibold transition-colors duration-500 max-sm:left-4 max-sm:top-4 max-sm:border-amber max-sm:bg-amber max-sm:text-white ${i <= active ? "border-amber bg-amber text-white" : "border-line bg-surface text-ink"}`}
            >
              {i + 1}
            </span>
            <div className="relative mb-5 aspect-[16/10] overflow-hidden rounded-card bg-soft lg:hidden">
              <Image src={frame.src} alt={frame.alt} fill sizes="(max-width: 1024px) 100vw, 1px" className={`object-cover ${frame.position}`} />
            </div>
            {frame.title && <h3 className="mb-3 font-sans text-h4 font-semibold lg:pt-2">{frame.title}</h3>}
            <p className={`text-lead leading-relaxed transition-colors duration-500 max-lg:text-ink/80 ${i === active ? "text-ink" : "text-ink/65"}`}>{frame.text}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}

export type Pledge = { title: string; stat: string; statLabel: string; body: readonly string[] };

/* One drawing per story, on the same 20-column grid: planted trees, 100 emails of which the 22 no longer sent empty out,
   and pages with nothing printed on them. They draw themselves each time their panel opens (.pledge-art in globals.css). */
const cells = (rows: number) => Array.from({ length: 20 * rows }, (_, i) => [i % 20, Math.floor(i / 20)]);
const at = (x: number, y: number) => ({ "--d": `${(x + y * 3) * 22}ms` }) as CSSProperties;
const drawings: ReactNode[] = [
  <svg key="trees" viewBox="0 0 480 174" fill="currentColor">
    {cells(6).map(([x, y]) => <path key={`${x}-${y}`} style={at(x, y)} d={`M${x * 24 + 12} ${y * 29 + 2}l8 17h-6v6h-4v-6h-6z`} />)}
  </svg>,
  <svg key="emails" viewBox="0 0 480 116" fill="currentColor" stroke="currentColor" strokeWidth="1.4">
    {cells(5).map(([x, y], i) => <rect key={i} style={at(x, y)} className={i < 78 ? undefined : "pledge-art__gone"} x={x * 24 + 3} y={y * 23 + 4} width="18" height="13" rx="2.5" />)}
  </svg>,
  <svg key="pages" viewBox="0 0 480 116" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round">
    {cells(4).map(([x, y]) => <path key={`${x}-${y}`} style={at(x, y)} d={`M${x * 24 + 4} ${y * 29 + 3}h10l6 6v15h-16zm10 0v6h6`} />)}
  </svg>,
];

/* The sustainability stories in the panels of the Call scenarios (lib/content/video-steps.ts, AiUgcSteps). From 1280px a
   row of tall panels, the one under the mouse or keyboard focus opens; below that, rows that open downwards. Every title and
   figure shows on a closed panel too. */
export function PledgePanels({ items }: { items: readonly Pledge[] }) {
  const [open, setOpen] = useState(0);
  return (
    <ul className="mt-header flex flex-col gap-2.5 xl:h-[810px] min-[88rem]:h-[740px] xl:flex-row">
      {items.map((item, i) => (
        <li
          key={item.title}
          data-on={open === i ? "" : undefined}
          onPointerEnter={(e) => { if (e.pointerType === "mouse" && window.matchMedia("(min-width: 80rem)").matches) setOpen(i); }}
          className="group/p relative overflow-hidden rounded-card border border-oninverse/15 bg-inverse text-oninverse transition-[flex-grow,border-color] duration-700 ease-[cubic-bezier(.16,1,.3,1)] has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-amber data-on:border-amber motion-reduce:transition-none xl:min-w-0 xl:flex-1 xl:data-on:flex-[9]"
        >
          <span aria-hidden className="absolute inset-0 bg-[radial-gradient(90%_70%_at_100%_0%,rgb(var(--accent-rgb)/0.55),transparent)] opacity-40 transition-opacity duration-700 group-data-on/p:opacity-100" />
          <h3 className="relative xl:static">
            <button
              type="button"
              aria-expanded={open === i}
              onFocus={(e) => { if (e.currentTarget.matches(":focus-visible")) setOpen(i); }}
              onClick={({ currentTarget }) => {
                // The open row above closes as this one opens: keep the pressed row where the finger is.
                const top = currentTarget.getBoundingClientRect().top;
                flushSync(() => setOpen(i));
                window.scrollBy({ top: currentTarget.getBoundingClientRect().top - top, behavior: "instant" });
              }}
              className="flex min-h-19 w-full cursor-pointer items-center gap-4 px-5 py-4 text-left font-sans text-h4 font-semibold outline-none! transition-opacity duration-300 xl:absolute xl:inset-0 xl:z-10 xl:flex-col xl:justify-between xl:gap-5 xl:px-0 xl:py-8 xl:group-data-on/p:pointer-events-none xl:group-data-on/p:opacity-0"
            >
              <span className="flex-1 xl:flex-none xl:[writing-mode:vertical-rl]">{item.title}</span>
              <span aria-hidden className="shrink-0 text-h3 tabular-nums xl:text-h4 group-data-on/p:max-xl:hidden">{item.stat}</span>
              <ChevronDown className="size-5 shrink-0 transition-transform duration-300 group-data-on/p:rotate-180 xl:hidden" aria-hidden />
            </button>
          </h3>
          <div className="relative hidden px-5 pb-6 group-data-on/p:block xl:invisible xl:absolute xl:inset-0 xl:flex xl:flex-col xl:p-8 xl:opacity-0 xl:transition-opacity xl:duration-300 xl:group-data-on/p:visible xl:group-data-on/p:flex xl:group-data-on/p:opacity-100 xl:group-data-on/p:delay-300">
            <div className="flex flex-1 items-center justify-between gap-x-12 gap-y-6 max-md:flex-col max-md:items-start xl:items-stretch">
              <p className="shrink-0 xl:flex xl:flex-col">
                <span aria-hidden className="mb-auto hidden pb-5 font-sans text-h3 font-semibold xl:block">{item.title}</span>
                <span className="block font-sans text-display font-semibold leading-none">{item.stat}</span>
                <span className="mt-3 block text-body text-oninverse/85">{item.statLabel}</span>
              </p>
              <span aria-hidden className="pledge-art block w-full max-w-[460px] text-amber xl:self-center">{open === i && drawings[i]}</span>
            </div>
            <div className="mt-6 gap-10 md:columns-2 xl:columns-3 xl:gap-8">
              {item.body.map((paragraph) => <p key={paragraph} className="mb-4 text-body leading-relaxed text-oninverse/85 last:mb-0">{paragraph}</p>)}
            </div>
          </div>
        </li>
      ))}
    </ul>
  );
}

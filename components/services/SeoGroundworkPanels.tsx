"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

/* "Our groundwork" on /seo-services (client brief, 6 Dec 2026, section 02): the four report panels from the
   client's design, shown one at a time in a slider instead of a 2x2 grid. Decorative mock-up UI with the design's
   example figures (data-mock), labelled as illustrative under the controls. Built for the black band it sits in. */

type Panel = {
  title: string;
  tiles: readonly (readonly [value: string, label: string, delta?: string])[];
  chart?: boolean;
  head?: readonly [string, string, string];
  rows: readonly (readonly string[])[];
};

const panels: readonly Panel[] = [
  { title: "Search Console", tiles: [["12.8K", "Clicks", "↑ 28%"], ["4.48%", "CTR"]], chart: true, rows: [] },
  {
    title: "Keyword positions",
    tiles: [],
    head: ["Keyword", "Pos.", "Δ"],
    rows: [["seo services essex", "4", "+12"], ["seo agency uk", "8", "+7"], ["small business seo", "6", "+9"]],
  },
  { title: "Crawl health", tiles: [["1,248", "Pages"], ["978", "Indexed"]], rows: [["Missing metas", "47"], ["Broken links", "8"], ["Slow pages", "12"]] },
  { title: "Backlinks", tiles: [["342", "Domains"], ["15.8K", "Links"]], rows: [["industry-blog.co.uk", "DA 52"], ["localnews.com", "DA 44"]] },
];

const line = "0,52 40,49 80,46 120,44 160,40 200,38 240,33 280,30 320,26 360,23 400,16";

function PanelCard({ panel }: { panel: Panel }) {
  return (
    <div className="flex h-full flex-col rounded-card border border-oninverse/15 bg-oninverse/5 p-card">
      <span className="flex gap-1.5" aria-hidden>
        {[0, 1, 2].map((dot) => <span key={dot} className="size-2.5 rounded-full bg-oninverse/25" />)}
      </span>
      <p className="mt-5 font-sans font-semibold">{panel.title}</p>
      {panel.tiles.length > 0 && (
        <dl className="mt-4 grid grid-cols-2 gap-3">
          {panel.tiles.map(([value, label, delta]) => (
            <div key={label} className="rounded-lg bg-oninverse/5 p-4">
              <dd className="flex items-baseline gap-2 font-sans text-h3 font-semibold">
                {value}
                {delta && <span className="text-bsm font-semibold text-amber">{delta}</span>}
              </dd>
              <dt className="mt-1 text-bsm text-oninverse/60">{label}</dt>
            </div>
          ))}
        </dl>
      )}
      {panel.chart && (
        <svg viewBox="0 0 400 60" preserveAspectRatio="none" className="mt-3 h-32 w-full flex-1 rounded-lg bg-oninverse/5" aria-hidden>
          <defs>
            <linearGradient id="groundwork-chart" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" style={{ stopColor: "var(--color-amber)", stopOpacity: 0.45 }} />
              <stop offset="1" style={{ stopColor: "var(--color-amber)", stopOpacity: 0 }} />
            </linearGradient>
          </defs>
          <polygon points={`${line} 400,60 0,60`} fill="url(#groundwork-chart)" />
          <polyline points={line} fill="none" strokeWidth="1.5" vectorEffect="non-scaling-stroke" className="stroke-amber" />
        </svg>
      )}
      {(panel.head || panel.rows.length > 0) && (
        <table className="mt-4 w-full text-left text-bsm">
          {panel.head && (
            <thead>
              <tr className="border-b border-oninverse/30 text-oninverse/55 uppercase tracking-[0.1em]">
                {panel.head.map((cell, index) => <th key={cell} scope="col" className={`py-2.5 font-semibold ${index ? "w-20" : ""}`}>{cell}</th>)}
              </tr>
            </thead>
          )}
          <tbody>
            {panel.rows.map((row) => (
              <tr key={row[0]} className="border-b border-oninverse/10">
                {row.map((cell, index) => (
                  <td key={index} className={`py-2.5 ${index === 0 ? "text-oninverse/85" : index === 2 ? "font-semibold text-amber" : "text-oninverse/70"} ${index && !panel.head ? "text-right" : ""}`}>{cell}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export function SeoGroundworkPanels() {
  const [current, setCurrent] = useState(0);
  const touchX = useRef<number | null>(null);
  const count = panels.length;
  const show = (index: number) => setCurrent((index + count) % count);

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
      event.preventDefault();
      show(current + (event.key === "ArrowLeft" ? -1 : 1));
    }
  };

  const arrow = "flex size-11 items-center justify-center rounded-full border border-oninverse/30 text-oninverse transition-colors hover:border-amber hover:text-amber";

  return (
    <div role="region" aria-roledescription="carousel" aria-label="Example SEO reports" onKeyDown={onKeyDown} data-mock>
      <div
        className="overflow-hidden"
        onTouchStart={(event) => (touchX.current = event.touches[0].clientX)}
        onTouchEnd={(event) => {
          if (touchX.current === null) return;
          const dx = event.changedTouches[0].clientX - touchX.current;
          touchX.current = null;
          if (Math.abs(dx) > 40) show(current + (dx < 0 ? 1 : -1));
        }}
      >
        <div className="flex transition-transform duration-500 ease-[cubic-bezier(.2,.8,.2,1)] motion-reduce:transition-none" style={{ transform: `translateX(-${current * 100}%)` }}>
          {panels.map((panel, index) => (
            <div
              key={panel.title}
              role="group"
              aria-roledescription="slide"
              aria-label={`${index + 1} of ${count}: ${panel.title}`}
              aria-hidden={index === current ? undefined : true}
              className="w-full shrink-0"
            >
              <PanelCard panel={panel} />
            </div>
          ))}
        </div>
      </div>
      <div className="mt-5 flex flex-wrap items-center gap-3">
        <button type="button" onClick={() => show(current - 1)} aria-label="Show previous report" data-event="best_seo_groundwork_previous" className={arrow}>
          <ChevronLeft className="size-5" aria-hidden />
        </button>
        <button type="button" onClick={() => show(current + 1)} aria-label="Show next report" data-event="best_seo_groundwork_next" className={arrow}>
          <ChevronRight className="size-5" aria-hidden />
        </button>
        <span className="ml-1 text-bsm tabular-nums text-oninverse/70" aria-live="polite">
          {String(current + 1).padStart(2, "0")} / {String(count).padStart(2, "0")}
        </span>
        <span className="ml-auto text-bsm text-oninverse/55">Example reports, illustrative figures</span>
      </div>
    </div>
  );
}

"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

/* Client pieces of /ai-ugc-video-ads. */

/* A silent looping clip that only plays while it is on screen (so dozens of them cost nothing off screen) and never
   autoplays for people who ask for reduced motion: they get the browser's controls instead. */
export function AiUgcVideo({ src, label, className = "" }: { src: string; label: string; className?: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      video.controls = true;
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
  }, []);
  return <video ref={ref} src={src} muted loop playsInline preload="none" aria-label={label || undefined} aria-hidden={label ? undefined : true} className={`size-full object-cover ${className}`} />;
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

import type { ReactNode } from "react";

/* The one section label on the site (client, 21 Dec 2026): every section subheading, hero eyebrow and band label
   is this chip (the AI pages draw it in voice-agents.css, 28 Dec 2026). A soft brand tint, the orbit mark, then the words in small caps
   (Instrument Sans 13px). Same shape in both themes; only the colours change:
   - light ground: brown words on a pale brown tint
   - dark theme: light words (brown on black is too faint to read)
   - black bands (`light`): white words on a faint white tint
   Labels inside cards, stats and tables are not section labels and keep the plain `eyebrow` utility. */
export function Eyebrow({
  children,
  light = false,
  as: Tag = "p",
  className,
}: {
  children: ReactNode;
  /** On a black band (bg-inverse), in either theme. */
  light?: boolean;
  as?: "p" | "span" | "div";
  className?: string;
}) {
  const tone = light
    ? "border-oninverse/15 bg-oninverse/[0.07] text-oninverse/85"
    : "border-amber/20 bg-amber/[0.08] text-amber-deep dark:border-oninverse/15 dark:bg-oninverse/[0.06] dark:text-ink/85";
  return (
    <Tag
      className={`eyebrow-chip inline-flex max-w-full items-center gap-1.5 rounded-full border px-3 py-1 leading-snug ${tone} ${className ?? ""}`}
    >
      <OrbitMark className={`size-3.5 ${light ? "text-oninverse/80" : "text-amber dark:text-ink/80"}`} />
      <span className="min-w-0">{children}</span>
    </Tag>
  );
}

/* Orbit mark (client's pick, 21 Dec 2026): a dashed ring round a solid core, always-on support.
   The ring's dots pulse as they travel round and a copy of the core pings outwards (.eyebrow-pulse in globals.css; off for
   reduced motion). `still` draws it without the motion, for list bullets. */
export function OrbitMark({ className = "", still = false }: { className?: string; still?: boolean }) {
  return (
    <svg aria-hidden viewBox="0 0 16 16" className={`shrink-0 overflow-visible ${className}`}>
      <circle className={still ? undefined : "eyebrow-orbit"} cx="8" cy="8" r="6" fill="none" stroke="currentColor" strokeWidth="1.5" strokeDasharray="2 2.2" />
      {!still && <circle className="eyebrow-pulse" cx="8" cy="8" r="2.4" fill="currentColor" />}
      <circle cx="8" cy="8" r="2.4" fill="currentColor" />
    </svg>
  );
}

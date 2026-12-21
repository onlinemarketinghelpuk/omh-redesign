import { Eyebrow } from "@/components/ui/Eyebrow";
import type { ReactNode } from "react";

// Single "label + content" band shared by every service and landing page.
// Previously duplicated near-identically across 6 files with drifting spacing —
// this is the converged version. Each page keeps its own accent colour via
// `accent`, its own ground via `tone`, and its own label treatment via
// `labelStyle`, so consecutive pages don't repeat the same heading bar.

export type ServiceBandTone = "warm" | "white" | "mist" | "navy" | "dark";

/* `rule` is the original treatment and stays the default, so the nine existing
   service pages are untouched. Every rebuilt legacy page picks a different one. */
export type ServiceBandLabel =
  | "rule" // dash + caps (the hairline that ran to the right went with the site's lines, 17 Nov 2026)
  | "plain" // dash + caps, nothing else
  | "pill" // caps inside a rounded outline chip
  | "index" // large tabular numeral beside the caps
  | "centered" // caps, centred
  | "underline" // caps above a short thick accent bar
  | "topline" // caps only (its full-width hairline went with the site's lines)
  | "dot" // filled accent dot + caps
  | "none"; // no label band — content supplies its own heading

const toneClass: Record<ServiceBandTone, string> = {
  warm: "",
  white: "bg-surface",
  mist: "bg-tint-blue text-ink",
  // Black and white sections only (client, 29 Oct 2026). OLD navy #0e2035, dark #211a12.
  navy: "bg-inverse text-oninverse",
  dark: "bg-inverse text-oninverse",
};

const darkTones: ServiceBandTone[] = ["navy", "dark"];

export function ServiceBand({
  label,
  id,
  tone = "warm",
  accent = "bg-amber",
  labelStyle = "rule",
  index,
  className,
  children,
}: {
  label: string;
  id?: string;
  tone?: ServiceBandTone;
  accent?: string;
  labelStyle?: ServiceBandLabel;
  index?: number;
  /** Extra classes for the section, e.g. "hero-grid" when the band is a page hero. */
  className?: string;
  children: ReactNode;
}) {
  const dark = darkTones.includes(tone);

  return (
    <section id={id} className={[toneClass[tone], className].filter(Boolean).join(" ") || undefined} suppressHydrationWarning>
      <div className="container-omh section-md">
        {/* One label design site-wide (client, 21 Dec 2026): every style but "none" renders the shared Eyebrow chip;
            "centered" only centres it. The other style names stay so existing pages need no edits. */}
        {labelStyle !== "none" && (
          <div className={`mb-label ${labelStyle === "centered" ? "text-center" : ""}`}>
            <Eyebrow light={dark}>{label}</Eyebrow>
          </div>
        )}
        {children}
      </div>
    </section>
  );
}

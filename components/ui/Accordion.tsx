"use client";

import { useState, type ReactNode } from "react";

// The first 7 show; "See more" opens the rest (client, 30 Dec 2026). Every answer stays in the page HTML.
const LIMIT = 7;

// Native <details> accordion (FAQ pattern, brief §18). `group` name makes the
// set exclusive — no JS. Future Elementor widget: "OMH Accordion".
// ponytail: native details/summary; swap for shadcn/ui only if animated height is demanded.
export function Accordion({
  items,
  group,
  heading: Q = "span",
}: {
  items: readonly { q: string; a: ReactNode }[];
  group?: string;
  // Wrap each question in a real heading where the brief maps FAQs to H3s.
  heading?: "span" | "h3";
}) {
  const [all, setAll] = useState(false);
  return (
    <>
    <div className="divide-y divide-line border-y border-line">
      {items.map((item, i) => (
        <details key={item.q} name={group} hidden={!all && i >= LIMIT} className="group py-1">
          <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between gap-4 py-3 font-sans text-h4 font-semibold [&::-webkit-details-marker]:hidden">
            <Q>{item.q}</Q>
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              className="size-5 shrink-0 text-amber-deep transition-transform group-open:rotate-45"
              aria-hidden
            >
              <path d="M12 5v14M5 12h14" />
            </svg>
          </summary>
          <div className="pb-5 text-body text-ink/85">{item.a}</div>
        </details>
      ))}
    </div>
    {items.length > LIMIT && (
      <button type="button" aria-expanded={all} onClick={() => setAll(!all)} className="button-motion btn-secondary mt-6">
        {all ? "See less" : "See more"}
      </button>
    )}
    </>
  );
}

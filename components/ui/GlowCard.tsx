import type { CSSProperties, ReactNode } from "react";
import type { LucideIcon } from "lucide-react";

/** A black card lit from its own corner, with a ghost number: "What we offer" on /ai-ugc-video-ads and the goals on
    /case-studies. Put the cards in <AiUgcGlow> so the light follows the mouse. Only the button is a link (client, 23 Dec 2026). */
export function GlowCard({ i, icon: Icon, title, body, tags, children }: { i: number; icon: LucideIcon; title: string; body?: string; tags?: readonly string[]; children?: ReactNode }) {
  const from = { "--from-x": i % 2 ? "100%" : "0%", "--from-y": i > 1 ? "100%" : "0%" } as CSSProperties;
  return (
    <div className="ugc-glow relative flex h-full flex-col overflow-hidden rounded-card border border-oninverse/15 bg-inverse p-card-lg text-oninverse" style={from}>
      <span className={`pointer-events-none absolute select-none font-sans font-bold leading-none ${children ? "-bottom-5 right-5 text-9xl text-oninverse/[0.08]" : "right-[var(--card-pad-lg)] top-[var(--card-pad-lg)] text-[3.5rem] text-oninverse/15"}`} aria-hidden>0{i + 1}</span>
      <span className="flex size-14 items-center justify-center rounded-card bg-amber text-white" aria-hidden><Icon className="size-6" strokeWidth={1.75} /></span>
      <h3 className="mt-7 font-sans text-h3 font-semibold">{title}</h3>
      {body && <span className="mt-3 block max-w-lg text-body leading-relaxed text-oninverse/75">{body}</span>}
      {tags && <span className="mt-5 flex flex-wrap gap-2">{tags.map((t) => <span key={t} className="rounded-full border border-oninverse/20 bg-oninverse/[0.07] px-3 py-1 text-sm font-semibold text-oninverse/90">{t}</span>)}</span>}
      {children && <div className="relative mt-auto pt-9">{children}</div>}
    </div>
  );
}

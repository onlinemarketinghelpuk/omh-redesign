import { ArrowDown, ArrowRight, Check, ChevronDown, MapPin, Phone, Search, ShoppingBag, Star, type LucideIcon } from "lucide-react";
import { GoogleMark } from "@/components/ui/Proof";
import type { GrowthMock, SolutionPageContent } from "@/lib/content/solutions";

/* The hero's "growth path": each step of `content.signal` as a small, real-looking screen, joined by arrows (redrawn on
   30 Dec 2026; the black card before it is in GrowthPathOldv1.tsx). The words on the screens are illustrative, not a claim. */

const shell = "rounded-[10px] border border-line bg-surface";
const pill = "rounded-full bg-amber px-2.5 py-0.5 text-[13px] font-semibold text-white";
const ghostPill = "rounded-full border border-line bg-soft px-2.5 py-0.5 text-[13px] text-ink/75 dark:bg-oninverse/[0.07]";
const button = "rounded-[8px] bg-amber px-3.5 py-1.5 text-[14px] font-semibold text-white";
const stars = [0, 1, 2, 3, 4].map((i) => <Star key={i} className="size-3.5 fill-amber text-amber" aria-hidden />);

function SearchBar({ query, tag, dim = false }: { query: string; tag?: string; dim?: boolean }) {
  return (
    <div className={`${shell} flex flex-wrap items-center gap-x-2.5 gap-y-2 px-3.5 py-2.5 ${dim ? "border-dashed bg-transparent" : "shadow-[0_6px_18px_-10px_rgb(0_0_0/0.35)]"}`}>
      {dim ? <Search className="size-4 shrink-0 text-ink/50" aria-hidden /> : <GoogleMark className="size-4 shrink-0" />}
      <span className={`text-[15px] leading-snug ${dim ? "text-ink/60 line-through" : "font-semibold"}`}>{query}</span>
      {tag && <span className={`ml-auto ${dim ? ghostPill : pill}`}>{tag}</span>}
    </div>
  );
}

/* A street map: blocks, a park, a river and the roads between them. */
const map = (
  <svg viewBox="0 0 360 104" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 size-full" aria-hidden>
    <rect width="360" height="104" className="fill-soft dark:fill-oninverse/10" />
    <path d="M0 78c50-18 90 10 140-4s70-30 120-22 70 4 100-10v62H0z" className="fill-ink/[0.07]" />
    <rect x="206" y="8" width="62" height="34" rx="6" className="fill-amber/20" />
    <g className="stroke-surface" strokeWidth="7" fill="none"><path d="M-10 30 370 58M70-10 46 114M150-10l22 124M290-10 262 114M-10 66l200 24" /></g>
    <path d="M-10 48 370 22" className="stroke-surface" strokeWidth="11" />
  </svg>
);

function Mock({ mock }: { mock: GrowthMock }) {
  switch (mock.kind) {
    case "search":
      return (
        <div className="grid gap-2">
          <SearchBar query={mock.query} tag={mock.tag} />
          {mock.dim && <SearchBar query={mock.dim.query} tag={mock.dim.tag} dim />}
        </div>
      );
    case "map":
      return (
        <div className="grid gap-2">
          <SearchBar query={mock.query} />
          <div className="relative h-24 overflow-hidden rounded-[10px]">
            {map}
            <span className="absolute left-1/2 top-1/2 flex -translate-x-1/2 -translate-y-1/2 items-center gap-1.5">
              <MapPin className="size-8 fill-amber text-white drop-shadow" aria-hidden />
              <span className={`${pill} shadow-md`}>{mock.pin}</span>
            </span>
          </div>
        </div>
      );
    case "page":
      return (
        <div className={`${shell} overflow-hidden`}>
          <div className="flex gap-1.5 bg-ink/[0.05] px-3.5 py-2" aria-hidden>
            {[0, 1, 2].map((i) => <span key={i} className="size-2 rounded-full bg-ink/20" />)}
          </div>
          <div className="p-3.5">
            <div className="text-[15px] font-semibold leading-snug">{mock.title}</div>
            {mock.selects && (
              <div className="mt-3 grid grid-cols-2 gap-2">
                {mock.selects.map((s) => (
                  <span key={s} className="flex items-center justify-between gap-2 rounded-[8px] border border-line px-2.5 py-1.5 text-[13px] text-ink/75">{s}<ChevronDown className="size-3.5" aria-hidden /></span>
                ))}
              </div>
            )}
            <div className="mt-3 flex flex-wrap items-center gap-2">
              {mock.chips?.map((c) => <span key={c} className={ghostPill}>{c}</span>)}
              <span className={`${button} ml-auto`}>{mock.cta}</span>
            </div>
          </div>
        </div>
      );
    case "enquiry":
      return (
        <div className={`${shell} p-3.5`}>
          <div className="flex items-start gap-3">
            <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-amber text-[14px] font-bold text-white">{mock.initials}</span>
            <div className="min-w-0 flex-1">
              <div className="text-[15px] font-semibold leading-snug">{mock.title}</div>
              <div className="mt-0.5 text-[13px] leading-snug text-ink/70">{mock.sub}</div>
            </div>
            <span className={pill}>{mock.badge}</span>
          </div>
          <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1">
            {mock.checks.map((c) => <span key={c} className="flex items-center gap-1.5 text-[14px] text-ink/80"><Check className="size-4 text-amber-deep" strokeWidth={2.5} aria-hidden />{c}</span>)}
          </div>
        </div>
      );
    case "call":
      return (
        <div className={`${shell} flex items-center gap-3 p-3.5`}>
          <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-amber text-white"><Phone className="size-5 fill-current" strokeWidth={0} aria-hidden /></span>
          <div className="min-w-0 flex-1">
            <div className="text-[15px] font-semibold leading-snug">{mock.title}</div>
            <div className="mt-0.5 text-[13px] leading-snug text-ink/70">{mock.sub}</div>
          </div>
          <Check className="size-5 shrink-0 text-amber-deep" strokeWidth={2.5} aria-hidden />
        </div>
      );
    case "product":
      return (
        <div className={`${shell} p-3.5`}>
          <div className="flex items-center gap-3">
            <span className="flex size-14 shrink-0 items-center justify-center rounded-[8px] bg-soft text-amber-deep dark:bg-oninverse/10"><ShoppingBag className="size-6" strokeWidth={1.75} aria-hidden /></span>
            <div className="min-w-0">
              <div className="text-[15px] font-semibold leading-snug">{mock.title}</div>
              <div className="mt-1 flex items-center gap-0.5 text-[13px] text-ink/70">{stars}<span className="ml-1.5">{mock.rating}</span></div>
            </div>
          </div>
          <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
            <span className="text-[13px] text-ink/70">{mock.note}</span>
            <span className={button}>{mock.cta}</span>
          </div>
        </div>
      );
    case "steps":
      return (
        <ol className={`${shell} grid gap-2.5 p-3.5`}>
          {mock.items.map((item, i) => (
            <li key={item} className="flex items-center gap-2.5 text-[15px] font-semibold leading-none">
              <span className={`flex size-5.5 shrink-0 items-center justify-center rounded-full ${i < mock.done ? "bg-amber text-white" : "border-2 border-amber"}`}>{i < mock.done && <Check className="size-3.5" strokeWidth={3} aria-hidden />}</span>
              {item}
            </li>
          ))}
        </ol>
      );
    case "bars":
      return (
        <div className={`${shell} grid gap-x-2.5 p-3.5`} style={{ gridTemplateColumns: `repeat(${mock.labels.length},minmax(0,1fr))` }}>
          {mock.labels.map((label, i) => (
            <div key={label} className="text-center">
              <div className="flex h-20 items-end">
                <span className={`w-full rounded-t-[5px] ${i === mock.labels.length - 1 ? "bg-amber" : "bg-ink/20"}`} style={{ height: `${mock.heights[i]}%` }} />
              </div>
              <span className="mt-1.5 block text-[12px] leading-tight text-ink/75">{label}</span>
            </div>
          ))}
        </div>
      );
    case "tasks":
      return (
        <ul className="grid gap-2">
          {mock.items.map((item) => (
            <li key={item.label} className={`${shell} flex items-center justify-between gap-2 px-3 py-2`}>
              <span className="text-[15px] font-semibold leading-snug">{item.label}</span>
              <span className={`shrink-0 ${item.live ? pill : ghostPill}`}>{item.status}</span>
            </li>
          ))}
        </ul>
      );
    case "decision":
      return (
        <div className={`${shell} p-3.5`}>
          <div className="text-[15px] font-semibold">{mock.title}</div>
          <div className="mt-3 flex gap-2">
            <span className={`${button} flex items-center gap-1.5`}><Check className="size-4" strokeWidth={2.5} aria-hidden />{mock.options[0]}</span>
            <span className="rounded-[8px] border border-line px-3.5 py-1.5 text-[14px] text-ink/75">{mock.options[1]}</span>
          </div>
        </div>
      );
    case "form":
      return (
        <div className={`${shell} p-3.5`}>
          <div className="grid grid-cols-2 gap-2">
            {mock.fields.map((f) => <span key={f} className="rounded-[8px] border border-line px-3 py-2 text-[14px] text-ink/70">{f}</span>)}
          </div>
          <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
            <span className="flex items-center gap-1.5 text-[14px] font-medium"><Check className="size-4 text-amber-deep" strokeWidth={2.5} aria-hidden />{mock.done}</span>
            <span className={button}>{mock.cta}</span>
          </div>
        </div>
      );
    case "proof":
      return (
        <ul className="grid gap-2 sm:grid-cols-3">
          {mock.items.map((item, i) => (
            <li key={item} className={`${shell} flex items-center gap-2 px-3 py-2.5 text-[14px] font-semibold leading-tight sm:flex-col sm:justify-center sm:py-3 sm:text-center`}>
              {i === 0 ? <span className="flex gap-0.5">{stars}</span> : <Check className="size-4 text-amber-deep" strokeWidth={2.5} aria-hidden />}
              {item}
            </li>
          ))}
        </ul>
      );
  }
}

/** `row`: the steps side by side under a centred hero; otherwise one above the other beside it. */
export function GrowthPath({ content, icons, row = false }: { content: SolutionPageContent; icons: readonly LucideIcon[]; row?: boolean }) {
  const steps = content.signal.split(" → ");
  const four = steps.length === 4;
  const cols = !row ? "" : four ? "md:grid-cols-2 xl:grid-cols-4" : "lg:grid-cols-3";
  const note = <p className="text-body leading-snug text-white/80">{content.signalNote ?? "One connected journey. Measured against the action that matters."}</p>;
  return (
    <div className="rounded-card border border-white/15 bg-black/45 p-5 backdrop-blur-md max-sm:p-3.5">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-x-6 gap-y-1">
        <p className="eyebrow text-white">Growth path</p>
        {row && note}
      </div>
      <ol className={`grid gap-5 ${cols}`}>
        {steps.map((label, i) => {
          const Icon = icons[i];
          return (
            <li key={label} className="relative flex flex-col rounded-[14px] bg-surface p-4 text-ink shadow-[0_24px_48px_-28px_rgb(0_0_0/0.8)]">
              <p className="mb-3.5 flex items-center gap-3 font-sans text-h4 font-semibold leading-tight">
                <span className="flex size-9 shrink-0 items-center justify-center rounded-[10px] bg-soft text-amber-deep dark:bg-oninverse/10 dark:text-oninverse" aria-hidden><Icon className="size-4.5" strokeWidth={1.75} /></span>
                <span className="first-letter:uppercase">{label}</span>
              </p>
              {content.signalMocks?.[i] && <div className="flex flex-1 flex-col justify-center">{<Mock mock={content.signalMocks[i]} />}</div>}
              {i < steps.length - 1 && (
                <span aria-hidden className={`absolute z-10 flex size-8 items-center justify-center rounded-full border-2 border-black bg-amber text-white ${row ? (four ? "-bottom-[26px] left-1/2 -translate-x-1/2 md:max-xl:hidden xl:-right-[26px] xl:bottom-auto xl:left-auto xl:top-1/2 xl:-translate-y-1/2 xl:translate-x-0" : "-bottom-[26px] left-1/2 -translate-x-1/2 lg:-right-[26px] lg:bottom-auto lg:left-auto lg:top-1/2 lg:-translate-y-1/2 lg:translate-x-0") : "-bottom-[26px] left-1/2 -translate-x-1/2"}`}>
                  <ArrowDown className={`size-4 ${row ? (four ? "xl:hidden" : "lg:hidden") : ""}`} strokeWidth={2.5} />
                  {row && <ArrowRight className={`hidden size-4 ${four ? "xl:block" : "lg:block"}`} strokeWidth={2.5} />}
                </span>
              )}
            </li>
          );
        })}
      </ol>
      {!row && <div className="mt-4">{note}</div>}
    </div>
  );
}

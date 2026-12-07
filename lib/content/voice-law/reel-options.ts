// Three design options for the law firms video steps (client references, 7 Dec 2026), under the current grid so the
// client can compare them: A expanding panels, B a glowing step path, C a rotating arc. One will be kept and made
// shared, and the rest go with the "Option" tags. Same steps and popup as the grid (extras.ts, ReelPlayer.tsx); each
// list is a [data-reel-flow], so the popup plays the next step when one ends. Panel and arc script:
// LandingExtrasScript.tsx.
import { amp, clock, play, poster, steps, svg, two } from "@/lib/content/voice-law/extras";

type Step = (typeof steps)[number];
// Only icons in this page's sprite (lib/content/voice-law/markup.ts) render.
const icons = ["user", "calendar", "timer", "clipboard", "tag", "phone-missed"];
const short = ["New enquiry", "Consultation", "Urgent matter", "Case update", "Fees & services", "Missed lead"];

const srcset = (id: string, widths: number[]) => widths.map((w) => `${poster(id, w)} ${w}w`).join(", ");
const reel = ([title, seconds, id]: Step, i: number, option: string) =>
  `data-reel data-reel-youtube="${id}" data-reel-title="Step ${i + 1} of ${steps.length}: ${amp(title)}" aria-label="Play step ${i + 1} of ${steps.length}: ${amp(title)} (${clock(seconds)})" data-track="reel_play" data-track-name="Law firm (${option}): ${amp(title)}"`;
const watched = `<span class="absolute left-2 top-2 z-10 hidden items-center gap-1 rounded-full bg-paper/90 px-2 py-0.5 text-[12px] font-semibold text-ink group-data-seen:flex">${svg("check", "!size-3.5 text-amber-deep")}Watched</span>`;
const watch = (seconds: number, muted: string, size = "size-11") =>
  `<span class="flex items-center gap-3 text-[15px] font-semibold"><span class="grid ${size} place-items-center rounded-full bg-amber text-oninverse transition-transform duration-300 group-hover:scale-110">${play}</span>Watch<span class="font-normal ${muted} tnum">${clock(seconds)}</span></span>`;
const head = (option: string, center: boolean) => `
    <div class="${center ? "mx-auto max-w-[760px] text-center" : ""}">
      <span class="mb-5 inline-flex rounded-full border border-current/25 px-3 py-1 text-[12px] font-semibold uppercase tracking-[.12em] opacity-70">${option}</span>
      <p class="eyebrow${center ? " justify-center" : ""}"><span class="eyebrow-mark" aria-hidden="true"><i></i><i></i><i></i></span>Call scenarios</p>
      <h2>Law firm calls, <span class="hl">step by step</span></h2>
    </div>`;

/* ---------- A: expanding panels (reference: tall dark panels with vertical titles, one open at a time).
   From 1024px a row of panels: the one under the pointer or keyboard focus opens. Below that, rows that open
   downwards; a tap opens a closed row and the next tap plays it. */
const panel = (step: Step, i: number) => {
  const [title, seconds, id] = step;
  const t = amp(title);
  return `      <div data-panel${i === 0 ? " data-on" : ""} class="group/p relative h-[76px] overflow-hidden rounded-[20px] border border-band-line bg-band-surface transition-[height,flex-grow,border-color] duration-700 ease-[cubic-bezier(.16,1,.3,1)] data-on:h-[400px] data-on:border-band-hl/50 motion-reduce:transition-none lg:h-auto lg:min-w-0 lg:flex-1 lg:data-on:h-auto lg:data-on:flex-[4.6]">
        <button type="button" class="group absolute inset-0 block w-full text-left focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-amber" ${reel(step, i, "panels")}>
          <img src="${poster(id, 640)}" srcset="${srcset(id, [384, 640, 828])}" sizes="(min-width: 768px) 300px, 100vw" alt="" loading="lazy" decoding="async" draggable="false" class="absolute inset-0 h-full w-full object-cover opacity-30 transition-[opacity,filter,scale] duration-700 group-hover:opacity-45 group-data-on/p:opacity-100 md:group-data-on/p:scale-125 md:group-data-on/p:opacity-80 md:group-data-on/p:blur-3xl">
          <span class="absolute inset-0 bg-linear-to-t from-band-surface via-band-surface/60 to-band-surface/30 transition-opacity duration-700 md:group-data-on/p:opacity-50" aria-hidden="true"></span>
          <span class="absolute inset-0 flex items-center gap-4 px-5 transition-opacity duration-300 group-data-on/p:pointer-events-none group-data-on/p:opacity-0 lg:flex-col lg:gap-5 lg:px-0 lg:py-6" aria-hidden="true">
            <span class="text-[13px] font-semibold text-band-hl tnum">${two(i)}</span>
            <span class="min-w-0 flex-1 truncate text-[15px] font-semibold text-band-ink lg:[writing-mode:vertical-rl]">${t}</span>
            <span class="text-band-muted group-data-seen:hidden">${svg(icons[i])}</span><span class="hidden text-band-hl group-data-seen:block">${svg("check")}</span>
          </span>
          <span class="absolute inset-0 flex gap-6 p-5 opacity-0 transition-opacity duration-300 group-data-on/p:opacity-100 group-data-on/p:delay-300 sm:p-7">
            <span class="flex min-w-0 flex-1 flex-col text-band-ink">
              <span class="flex items-center gap-3"><span class="grid size-12 place-items-center rounded-full border border-band-line bg-band-surface/40 text-band-hl backdrop-blur-sm">${svg(icons[i])}</span><span class="text-[13px] font-semibold text-band-muted tnum">${two(i)} / ${two(steps.length - 1)}</span></span>
              <span class="mt-auto text-[12.5px] font-semibold uppercase tracking-[.14em] text-band-hl">Step ${two(i)}<span class="hidden group-data-seen:inline"> · Watched</span></span>
              <span class="mt-2 font-display text-[clamp(22px,18px+.7vw,30px)] font-semibold leading-tight">${t}</span>
              <span class="mt-6">${watch(seconds, "text-band-muted", "size-12")}</span>
            </span>
            <span class="relative hidden aspect-[9/16] h-full max-h-[340px] shrink-0 self-end overflow-hidden rounded-[14px] shadow-[0_24px_50px_-20px_rgb(0_0_0/0.8)] md:block lg:max-h-[300px] xl:max-h-[400px]">
              <img src="${poster(id, 384)}" srcset="${srcset(id, [384, 640])}" sizes="200px" alt="" loading="lazy" decoding="async" draggable="false" class="h-full w-full object-cover">
            </span>
          </span>
        </button>
      </div>`;
};

const panels = `
<section id="reels-panels" data-component="VideoPanels" class="on-band relative overflow-hidden bg-band text-band-ink">
  <div class="container-omh py-14 lg:py-20">${head("Option A · Panels", true)}
    <div data-panels data-reel-flow class="mt-10 flex flex-col gap-2.5 lg:h-[500px] lg:flex-row">
${steps.map(panel).join("\n")}
    </div>
  </div>
</section>
`;

/* ---------- B: a glowing path (reference: steps zig-zag down the page, joined by lit elbows with dots).
   From 768px the cards alternate sides and each elbow runs from the card above into this one's side; on phones a
   short line joins the stacked cards. The lines draw in as each card fades up (VoiceMotion.tsx adds .is-in). */
const draw = "transition-[clip-path] delay-500 duration-1000 ease-out [clip-path:inset(-12px)] [filter:drop-shadow(0_0_5px_var(--accent))] in-[.m-up:not(.is-in)]:[clip-path:inset(-12px_-12px_100%_-12px)]";
const dot = (pos: string) => `<i class="absolute ${pos} size-2.5 rounded-full bg-amber"></i>`;
const elbow = (i: number) => {
  if (i === 0) return "";
  // Card width 56%: an elbow a quarter of that wide puts its upright at 30% / 70% of the row, inside the card above.
  const [side, ends] = i % 2
    ? ["right-full rounded-bl-[28px] border-l-2", dot("-left-[6px] -top-[5px]") + dot("-bottom-[6px] -right-[5px]")]
    : ["left-full rounded-br-[28px] border-r-2", dot("-right-[6px] -top-[5px]") + dot("-bottom-[6px] -left-[5px]")];
  return `
        <span aria-hidden="true" class="pointer-events-none absolute left-9 top-[-40px] h-10 w-0.5 bg-amber md:hidden ${draw}">${dot("-left-1 -top-[5px]")}${dot("-left-1 -bottom-[5px]")}</span>
        <span aria-hidden="true" class="pointer-events-none absolute top-[-40px] hidden h-[calc(50%+40px)] w-1/4 border-b-2 border-amber md:block ${draw} ${side}">${ends}</span>`;
};
const pathCard = (step: Step, i: number) => {
  const [title, seconds, id] = step;
  return `      <li class="relative md:w-[56%] ${i % 2 ? "md:ml-auto" : ""}">
        <button type="button" class="group relative flex w-full items-stretch gap-5 rounded-[22px] border border-band-line bg-band-ink/[.04] p-4 text-left shadow-[0_30px_60px_-30px_rgb(0_0_0/0.9)] transition-[border-color,background-color,box-shadow] duration-300 hover:border-band-hl/70 hover:bg-band-ink/[.07] hover:shadow-[0_0_0_1px_var(--accent),0_24px_60px_-24px_var(--accent)] focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-amber sm:gap-6 sm:p-5" ${reel(step, i, "path")}>
          <span class="flex min-w-0 flex-1 flex-col py-1 text-band-ink">
            <span class="text-[12.5px] font-semibold uppercase tracking-[.14em] text-band-hl">Step ${two(i)}</span>
            <span class="mt-3 font-display text-[clamp(20px,17px+.75vw,28px)] font-semibold leading-tight">${amp(title)}</span>
            <span class="mt-auto pt-5">${watch(seconds, "text-band-muted")}</span>
          </span>
          <span class="relative aspect-[9/16] h-[150px] shrink-0 overflow-hidden rounded-[14px] bg-band-surface sm:h-[160px]">
            <img src="${poster(id, 384)}" srcset="${srcset(id, [256, 384])}" sizes="110px" alt="" loading="lazy" decoding="async" draggable="false" class="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.06]">
            ${watched}
          </span>
        </button>${elbow(i)}
      </li>`;
};

const path = `
<section id="reels-path" data-component="VideoPath" class="on-band relative overflow-hidden bg-band text-band-ink">
  <div class="container-omh py-14 lg:py-20">${head("Option B · Path", true)}
    <ol data-reel-flow class="mx-auto mt-12 flex max-w-[1080px] flex-col gap-10">
${steps.map(pathCard).join("\n")}
    </ol>
  </div>
</section>
`;

/* ---------- C: a rotating arc (reference: numbers on a dotted arc, the chosen one big at the top, its picture
   in colour with grey neighbours below). Picking a step, a side poster, a swipe or an arrow key turns the arc
   and the posters until that step is in the middle; the middle poster plays. It moves on by itself every 4.5 s
   while on screen; picking a step starts the count again. --k is a step's distance from the middle. */
const onArc = "top:calc(var(--apex) + var(--r));transform:rotate(calc(var(--k) * var(--step))) translateY(calc(var(--r) * -1)) rotate(calc(var(--k) * var(--step) * -1)) translate(-50%, calc(-100% + 5px))";
const arcDot = ([title, seconds]: Step, i: number) => `        <button type="button" data-arc-go data-d="${Math.min(i, 4)}"${i === 0 ? ' data-on aria-current="step"' : ""} data-title="${amp(title)}" data-meta="Step ${i + 1} of ${steps.length} · ${clock(seconds)}" aria-label="Step ${i + 1}: ${amp(title)}" style="--k:${i};${onArc}" class="group absolute left-1/2 flex w-max flex-col items-center px-2 text-center transition-[transform,opacity] duration-700 ease-[cubic-bezier(.16,1,.3,1)] data-[d=4]:pointer-events-none data-[d=4]:opacity-0 motion-reduce:transition-none">
          <span class="font-display text-[30px] font-semibold leading-none text-ink/45 tnum transition-[font-size,color] duration-500 group-hover:text-ink group-data-on:text-[56px] group-data-on:text-amber-deep md:text-[38px] md:group-data-on:text-[72px]">${two(i)}</span>
          <span class="mt-1.5 text-[12.5px] text-muted transition-colors group-data-on:font-semibold group-data-on:text-ink">${amp(short[i])}</span>
          <span class="mt-3 size-2.5 rounded-full bg-ink ring-4 ring-soft transition-transform duration-500 group-data-on:scale-[1.6]" aria-hidden="true"></span>
        </button>`;
const arcCard = (step: Step, i: number) => `        <button type="button" data-arc-card data-d="${Math.min(i, 4)}"${i === 0 ? " data-on" : ""} style="--k:${i};transform:translateX(calc(-50% + var(--k) * var(--gap)))" class="group absolute left-1/2 top-0 aspect-[9/16] h-full overflow-hidden rounded-[22px] bg-ink shadow-[0_30px_60px_-30px_rgb(0_0_0/0.6)] transition-[transform,scale,opacity,filter] duration-700 ease-[cubic-bezier(.16,1,.3,1)] focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-amber data-on:z-10 data-[d=1]:scale-[.8] data-[d=1]:opacity-85 data-[d=1]:grayscale data-[d=2]:scale-[.64] data-[d=2]:opacity-50 data-[d=2]:grayscale data-[d=3]:pointer-events-none data-[d=3]:opacity-0 data-[d=4]:pointer-events-none data-[d=4]:opacity-0 motion-reduce:transition-none" ${reel(step, i, "arc")}>
          <img src="${poster(step[2], 640)}" srcset="${srcset(step[2], [384, 640])}" sizes="260px" alt="" loading="lazy" decoding="async" draggable="false" class="absolute inset-0 h-full w-full object-cover">
          <span class="absolute inset-0 grid place-items-center opacity-0 transition-opacity duration-300 group-data-on:opacity-100" aria-hidden="true"><span class="grid size-16 place-items-center rounded-full bg-amber text-oninverse shadow-[0_12px_30px_-10px_rgb(0_0_0/0.6)] transition-transform duration-300 group-hover:scale-110">${play.replace("size-4", "size-6")}</span></span>
          ${watched}
        </button>`;

const arc = `
<section id="reels-arc" data-component="VideoArc" class="relative overflow-clip bg-soft">
  <div data-arc-wrap class="py-14 lg:py-20">
    <div class="container-omh">${head("Option C · Arc", true)}</div>
    <div class="relative mt-10 h-[240px] overflow-clip [--apex:92px] [--r:560px] [--step:15deg] md:h-[270px] md:[--apex:112px] md:[--r:900px] md:[--step:11.5deg] lg:[--r:1150px] lg:[--step:9.5deg]">
      <span class="pointer-events-none absolute left-1/2 top-(--apex) aspect-square w-[calc(var(--r)*2)] -translate-x-1/2 rounded-full border-2 border-dotted border-ink/30" aria-hidden="true"></span>
${steps.map(arcDot).join("\n")}
      <div class="absolute inset-x-0 px-6 text-center" style="top:calc(var(--apex) + 30px)">
        <p data-arc-title aria-live="polite" class="mx-auto max-w-[300px] font-display text-[clamp(19px,16px+.7vw,26px)] font-semibold leading-snug text-amber-deep md:max-w-[380px]">${amp(steps[0][0])}</p>
        <p data-arc-meta class="mt-1 text-[14px] text-muted tnum">Step 1 of ${steps.length} · ${clock(steps[0][1])}</p>
      </div>
    </div>
    <div data-reel-flow class="relative mt-2 h-[400px] touch-pan-y select-none [--gap:212px] md:h-[460px] md:[--gap:250px] lg:[--gap:285px]">
${steps.map(arcCard).join("\n")}
    </div>
  </div>
</section>
`;

// Page order keeps neighbours different colours: grid (white), A (black), C (tan), B (black), then the day chart.
export const lawReelOptionsMarkup = panels + arc + path;

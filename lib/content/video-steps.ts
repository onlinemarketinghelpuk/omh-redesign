// Portrait video walkthroughs for the voice agent industry pages (client, 7 Dec 2026): six YouTube Shorts in order, as
// one of two sections. Both are a [data-reel-flow] of [data-reel] buttons, so the shared popup
// (components/voice-agents/ReelPlayer.tsx) opens a step, marks it watched (data-seen) and plays the next when one ends.
//   videoPanels: tall dark panels, one open at a time (law firms, dentists, builders, cars, plumbers, salons). Script: LandingExtrasScript.tsx.
//   videoPath:   cards zig-zag down the page joined by lit elbows (estate agents, clinics, accountants). The elbows draw in as each card
//                fades up (VoiceMotion.tsx adds .is-in to [data-reel-flow] > li).
// Each section has id "reels"; add "reels" to the page's runs. An icon must be in that page's sprite (its markup.ts).
export type VideoStep = [title: string, seconds: number, youtubeId: string, icon?: string];
type Section = { steps: VideoStep[]; h2: string; track: string; eyebrow?: string };

// oardefault is the full portrait frame (hqdefault pillarboxes a Short). Served through next/image's endpoint
// (i.ytimg.com is allowed in next.config.ts), since these sections are HTML strings: 1080x1920 down to card size.
const poster = (id: string, w: number) =>
  `/_next/image?url=${encodeURIComponent(`https://i.ytimg.com/vi/${id}/oardefault.jpg`)}&amp;w=${w}&amp;q=75`;
const srcset = (id: string, widths: number[]) => widths.map((w) => `${poster(id, w)} ${w}w`).join(", ");
const svg = (name: string, cls = "") => `<svg class="icon ${cls}" aria-hidden="true" focusable="false"><use href="#i-${name}"/></svg>`;
const play = `<svg viewBox="0 0 24 24" class="relative size-4 translate-x-px" fill="currentColor" aria-hidden="true" focusable="false"><path d="M8 5.6v12.8a1 1 0 0 0 1.5.86l10.2-6.4a1 1 0 0 0 0-1.72L9.5 4.74A1 1 0 0 0 8 5.6z"/></svg>`;
const two = (i: number) => String(i + 1).padStart(2, "0");
const amp = (t: string) => t.replace(/&/g, "&amp;");
const clock = (s: number) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;

const reel = ([title, seconds, id]: VideoStep, i: number, n: number, track: string) =>
  `data-reel data-reel-youtube="${id}" data-reel-title="Step ${i + 1} of ${n}: ${amp(title)}" aria-label="Play step ${i + 1} of ${n}: ${amp(title)} (${clock(seconds)})" data-track="reel_play" data-track-name="${amp(track)}: ${amp(title)}"`;
const watched = `<span class="absolute left-2 top-2 z-10 hidden items-center gap-1 rounded-full bg-paper/90 px-2 py-0.5 text-[12px] font-semibold text-ink group-data-seen:flex">${svg("check", "!size-3.5 text-amber-deep")}Watched</span>`;
const watch = (seconds: number, size = "size-11", muted = "text-band-muted") =>
  `<span class="flex items-center gap-3 text-[15px] font-semibold"><span class="grid ${size} place-items-center rounded-full bg-amber text-oninverse transition-transform duration-300 group-hover:scale-110">${play}</span>Watch<span class="font-normal ${muted} tnum">${clock(seconds)}</span></span>`;
// A white section like its neighbours (client, 7 Dec 2026). The panels keep their own dark ground (band tokens).
const section = (component: string, o: Section, list: string) => `
<section id="reels" data-component="${component}" class="relative overflow-hidden border-y border-line bg-surface">
  <div class="container-omh py-14 lg:py-20">
    <div class="mx-auto max-w-[760px] text-center">
      <p class="eyebrow justify-center"><span class="eyebrow-mark" aria-hidden="true"><i></i><i></i><i></i></span>${o.eyebrow ?? "Call scenarios"}</p>
      <h2>${o.h2}</h2>
    </div>
${list}
  </div>
</section>
`;

/* ---------- Panels. From 1024px a row of panels: the one under the pointer or keyboard focus opens. Below that,
   rows that open downwards; a tap opens a closed row and the next tap plays it. The open panel's own poster,
   blurred, is its backdrop. */
const panel = (n: number, track: string) => (step: VideoStep, i: number) => {
  const [title, seconds, id, icon = "phone"] = step;
  const t = amp(title);
  return `      <div data-panel${i === 0 ? " data-on" : ""} class="group/p relative h-[76px] overflow-hidden rounded-[20px] border border-band-line bg-band-surface transition-[height,flex-grow,border-color] duration-700 ease-[cubic-bezier(.16,1,.3,1)] data-on:h-[400px] data-on:border-band-hl/50 motion-reduce:transition-none lg:h-auto lg:min-w-0 lg:flex-1 lg:data-on:h-auto lg:data-on:flex-[4.6]">
        <button type="button" class="group absolute inset-0 block w-full text-left focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-amber" ${reel(step, i, n, track)}>
          <img src="${poster(id, 640)}" srcset="${srcset(id, [384, 640, 828])}" sizes="(min-width: 768px) 300px, 100vw" alt="" loading="lazy" decoding="async" draggable="false" class="absolute inset-0 h-full w-full object-cover opacity-30 transition-[opacity,filter,scale] duration-700 group-hover:opacity-45 group-data-on/p:opacity-100 md:group-data-on/p:scale-125 md:group-data-on/p:opacity-80 md:group-data-on/p:blur-3xl!">
          <span class="absolute inset-0 bg-linear-to-t from-band-surface via-band-surface/60 to-band-surface/30 transition-opacity duration-700 md:group-data-on/p:opacity-50" aria-hidden="true"></span>
          <span class="absolute inset-0 flex items-center gap-4 px-5 transition-opacity duration-300 group-data-on/p:pointer-events-none group-data-on/p:opacity-0 lg:flex-col lg:gap-5 lg:px-0 lg:py-6" aria-hidden="true">
            <span class="text-[13px] font-semibold text-band-hl tnum">${two(i)}</span>
            <span class="min-h-0 min-w-0 flex-1 text-[15px] leading-snug font-semibold text-balance text-band-ink lg:[writing-mode:vertical-rl]">${t}</span>
            <span class="text-band-muted group-data-seen:hidden">${svg(icon)}</span><span class="hidden text-band-hl group-data-seen:block">${svg("check")}</span>
          </span>
          <span class="absolute inset-0 flex gap-6 p-5 opacity-0 transition-opacity duration-300 group-data-on/p:opacity-100 group-data-on/p:delay-300 sm:p-7">
            <span class="flex min-w-0 flex-1 flex-col text-band-ink">
              <span class="flex items-center gap-3"><span class="grid size-12 place-items-center rounded-full border border-band-line bg-band-surface/40 text-band-hl backdrop-blur-sm">${svg(icon)}</span><span class="text-[13px] font-semibold text-band-muted tnum">${two(i)} / ${two(n - 1)}</span></span>
              <span class="mt-auto text-[12.5px] font-semibold uppercase tracking-[.14em] text-band-hl">Step ${two(i)}<span class="hidden group-data-seen:inline"> · Watched</span></span>
              <span class="mt-2 font-display text-[clamp(22px,18px+.7vw,30px)] font-semibold leading-tight">${t}</span>
              <span class="mt-6">${watch(seconds, "size-12")}</span>
            </span>
            <span class="relative hidden aspect-[9/16] h-full max-h-[340px] shrink-0 self-end overflow-hidden rounded-[14px] shadow-[0_24px_50px_-20px_rgb(0_0_0/0.8)] md:block lg:max-h-[300px] xl:max-h-[400px]">
              <img src="${poster(id, 384)}" srcset="${srcset(id, [384, 640])}" sizes="200px" alt="" loading="lazy" decoding="async" draggable="false" class="h-full w-full object-cover">
            </span>
          </span>
        </button>
      </div>`;
};

export const videoPanels = (o: Section) =>
  section("VideoPanels", o, `    <div data-panels data-reel-flow class="mt-10 flex flex-col gap-2.5 lg:h-[500px] lg:flex-row">
${o.steps.map(panel(o.steps.length, o.track)).join("\n")}
    </div>`);

/* ---------- Path. From 768px the cards alternate sides and each elbow runs from the card above into this one's
   side; on phones a short line joins the stacked cards. */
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
const pathCard = (n: number, track: string) => (step: VideoStep, i: number) => {
  const [title, seconds, id] = step;
  return `      <li class="relative md:w-[56%] ${i % 2 ? "md:ml-auto" : ""}">
        <button type="button" class="group relative flex w-full items-stretch gap-5 rounded-[22px] border border-line bg-surface p-4 text-left shadow-[0_24px_48px_-32px_rgb(0_0_0/0.35)] transition-[border-color,box-shadow] duration-300 hover:border-amber hover:shadow-[0_0_0_1px_var(--accent),0_24px_60px_-28px_var(--accent)] focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-amber sm:gap-6 sm:p-5" ${reel(step, i, n, track)}>
          <span class="flex min-w-0 flex-1 flex-col py-1 text-ink">
            <span class="text-[12.5px] font-semibold uppercase tracking-[.14em] text-hl">Step ${two(i)}</span>
            <span class="mt-3 font-display text-[clamp(20px,17px+.75vw,28px)] font-semibold leading-tight">${amp(title)}</span>
            <span class="mt-auto pt-5">${watch(seconds, "size-11", "text-muted")}</span>
          </span>
          <span class="relative aspect-[9/16] h-[150px] shrink-0 overflow-hidden rounded-[14px] bg-band-surface sm:h-[160px]">
            <img src="${poster(id, 384)}" srcset="${srcset(id, [256, 384])}" sizes="110px" alt="" loading="lazy" decoding="async" draggable="false" class="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.06]">
            ${watched}
          </span>
        </button>${elbow(i)}
      </li>`;
};

export const videoPath = (o: Section) =>
  section("VideoPath", o, `    <ol data-reel-flow class="mx-auto mt-12 flex max-w-[1080px] flex-col gap-10">
${o.steps.map(pathCard(o.steps.length, o.track)).join("\n")}
    </ol>`);

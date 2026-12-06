// Law firm section with no counterpart on /ai-voice-agents (21 Oct 2026): a firm's day of calls, with illustrative
// figures. It takes
// the place of the main page's comparison table and fit checker. Template: lib/content/voice-extras.ts.
import { extrasMarkup } from "@/lib/content/voice-extras";

// Six portrait sample videos (YouTube Shorts, client 6 Dec 2026), above the day of calls, as a numbered flow in the
// client's order. One row of six from 1280px; below that a scrolling row with prev/next buttons (768px+, script in
// LandingExtrasScript.tsx) or a swipe on phones. Cards are [data-reel] buttons in a [data-reel-flow] list, so the
// shared popup (ReelPlayer.tsx) opens them and plays the next step when one ends.
const steps: [title: string, seconds: number, youtubeId: string][] = [
  ["New Client Enquiry & Case Qualification", 65, "vNiZMTKVLvE"],
  ["Legal Consultation Booking", 67, "tB4gfO50Z6Q"],
  ["Urgent Legal Matter & Priority Routing", 74, "xYfKu4Hxae4"],
  ["Existing Client - Case Update Request", 60, "yN0PuhsQbak"],
  ["Legal Fees & Service Information", 65, "58aKBK1VUmE"],
  ["Missed Lead Follow-Up & Callback Booking", 65, "HP_DxLc4hKI"],
];

// oardefault is the full portrait frame (hqdefault pillarboxes a Short). Served through next/image's endpoint
// (i.ytimg.com is allowed in next.config.ts), since this section is an HTML string: 1080x1920 down to card size.
const poster = (id: string, w: number) =>
  `/_next/image?url=${encodeURIComponent(`https://i.ytimg.com/vi/${id}/oardefault.jpg`)}&amp;w=${w}&amp;q=75`;
const svg = (name: string, cls: string) => `<svg class="icon ${cls}" aria-hidden="true" focusable="false"><use href="#i-${name}"/></svg>`;

const step = ([title, seconds, id]: (typeof steps)[number], i: number) => {
  const n = String(i + 1).padStart(2, "0");
  const time = `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, "0")}`;
  const t = title.replace(/&/g, "&amp;");
  const label = `Step ${i + 1} of ${steps.length}: ${t}`;
  // The arrow between two videos, centred in the gap: the flow's connector (no lines, design rule 29).
  const next = i < steps.length - 1
    ? `\n          <span class="absolute right-[calc(var(--flow-gap)/-2)] top-1/2 z-10 grid size-9 -translate-y-1/2 translate-x-1/2 place-items-center rounded-full bg-amber text-oninverse shadow-[0_8px_18px_-8px_rgb(0_0_0/0.5)] ring-4 ring-paper" aria-hidden="true">${svg("arrow-right", "!size-4")}</span>`
    : "";
  return `      <li class="flex flex-col max-xl:shrink-0 max-xl:snap-start max-sm:w-[46%] sm:max-md:w-[31%] md:max-lg:w-[30%] lg:max-xl:w-[23%]">
        <p class="mb-3 flex items-baseline justify-between gap-2 text-[13px] font-semibold" aria-hidden="true"><span class="uppercase tracking-[.14em] text-amber-deep">Step ${n}</span><span class="text-muted tnum">${time}</span></p>
        <div class="relative">
          <button type="button" class="reel-poster group relative block aspect-[9/16] w-full overflow-hidden rounded-[18px] bg-ink shadow-[0_22px_44px_-26px_rgb(0_0_0/0.6)] ring-1 ring-ink/10" data-reel data-reel-youtube="${id}" data-reel-title="${label}" aria-label="Play ${label} (${time})" data-track="reel_play" data-track-name="Law firm: ${t}">
            <img src="${poster(id, 384)}" srcset="${poster(id, 384)} 384w, ${poster(id, 640)} 640w" sizes="(min-width: 1280px) 230px, (min-width: 640px) 30vw, 46vw" alt="" loading="lazy" decoding="async" draggable="false" class="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]">
            <span class="absolute inset-0 bg-black/10 transition-colors duration-300 group-hover:bg-black/0" aria-hidden="true"></span>
            <span class="absolute left-1/2 top-1/2 grid size-12 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border border-white/50 bg-white/15 text-white backdrop-blur-md transition duration-300 group-hover:scale-110 group-hover:bg-white group-hover:text-black" aria-hidden="true"><svg viewBox="0 0 24 24" class="size-[18px] translate-x-px" fill="currentColor" aria-hidden="true" focusable="false"><path d="M8 5.6v12.8a1 1 0 0 0 1.5.86l10.2-6.4a1 1 0 0 0 0-1.72L9.5 4.74A1 1 0 0 0 8 5.6z"/></svg></span>
          </button>${next}
        </div>
        <p class="mt-4 font-display text-[clamp(15px,14px+.25vw,17px)] font-semibold leading-snug">${t}</p>
      </li>`;
};

const move = (dir: -1 | 1) =>
  `<button type="button" data-flow-move="${dir}" aria-label="${dir < 0 ? "Previous" : "Next"} steps" class="grid size-11 place-items-center rounded-full border border-[var(--va-line-strong)] transition-colors hover:border-ink hover:bg-ink hover:text-paper disabled:pointer-events-none disabled:opacity-35">${svg(dir < 0 ? "arrow-left" : "arrow-right", "")}</button>`;

const reels = `
<section id="reels" data-component="VideoReels" class="bg-paper">
  <div class="container-omh py-14 lg:py-20">
    <div class="flex items-end justify-between gap-6">
      <div>
        <p class="eyebrow"><span class="eyebrow-mark" aria-hidden="true"><i></i><i></i><i></i></span>Call scenarios</p>
        <h2>Law firm calls, <span class="hl">step by step</span></h2>
      </div>
      <div class="flex shrink-0 gap-2 max-md:hidden xl:hidden">${move(-1)}${move(1)}</div>
    </div>
    <ol data-reel-flow class="mt-10 flex snap-x snap-mandatory gap-(--flow-gap) overflow-x-auto pb-2 [--flow-gap:16px] [scrollbar-width:none] sm:[--flow-gap:20px] max-xl:-mx-(--gutter) max-xl:scroll-px-(--gutter) max-xl:px-(--gutter) xl:grid xl:grid-cols-6 xl:overflow-visible xl:pb-0 xl:[--flow-gap:24px]">
${steps.map(step).join("\n")}
    </ol>
  </div>
</section>
`;

export const lawExtrasMarkup = reels + extrasMarkup({
  day: {
    eyebrow: "A day at your firm",
    h2: `Calls don't arrive evenly.<br class="max-sm:hidden"> <span class="hl">Neither do the misses.</span>`,
    intro: "An illustrative weekday at a busy high street firm with four fee earners. Most missed calls land as the office opens, over lunch and after closing, when fee earners are in meetings, in court or gone home.",
    // Hour, calls, answered by the team, closed (illustrative): 211 calls, 82 missed.
    hours: [
      ["08", 5, 0, true], ["09", 30, 18], ["10", 24, 19], ["11", 20, 17], ["12", 18, 12], ["13", 19, 10], ["14", 17, 15],
      ["15", 16, 14], ["16", 15, 13], ["17", 18, 11], ["18", 11, 0, true], ["19", 8, 0, true], ["20", 6, 0, true], ["21", 4, 0, true],
    ],
    axis: 36,
    aria: "Bar chart of calls by hour from 8am to 9pm. 211 calls, 82 missed, mostly as the office opens, at lunch and after closing.",
    unit: "firm",
    moments: [
      ["09:00", "The morning rush", "New enquiries and clients after news ring as the office opens. Fee earners are already in meetings or on their way to court."],
      ["13:00", "Lunch cover", "One person on reception, or nobody. The phone rings out while they greet a client at the desk."],
      ["17:30", "After closing", "People ring a solicitor after work. Voicemail picks up and many hang up and try the next firm."],
    ],
  },
});

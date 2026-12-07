// Law firm section with no counterpart on /ai-voice-agents (21 Oct 2026): a firm's day of calls, with illustrative
// figures. It takes
// the place of the main page's comparison table and fit checker. Template: lib/content/voice-extras.ts.
import { extrasMarkup } from "@/lib/content/voice-extras";

// Six portrait sample videos (YouTube Shorts, client 6 Dec 2026), above the day of calls: a numbered grid in the
// client's order (one column on phones, two from 768px, three from 1024px) with an arrow between steps. Each card is
// one [data-reel] button in the [data-reel-flow] list, so the shared popup (ReelPlayer.tsx) opens it, marks it watched
// (data-seen) and plays the next step when one ends; "Play all" opens step 1 (LandingExtrasScript.tsx). The cards
// fade up in turn (VoiceMotion.tsx).
export const steps: [title: string, seconds: number, youtubeId: string][] = [
  ["New Client Enquiry & Case Qualification", 65, "vNiZMTKVLvE"],
  ["Legal Consultation Booking", 67, "tB4gfO50Z6Q"],
  ["Urgent Legal Matter & Priority Routing", 74, "xYfKu4Hxae4"],
  ["Existing Client - Case Update Request", 60, "yN0PuhsQbak"],
  ["Legal Fees & Service Information", 65, "58aKBK1VUmE"],
  ["Missed Lead Follow-Up & Callback Booking", 65, "HP_DxLc4hKI"],
];

// oardefault is the full portrait frame (hqdefault pillarboxes a Short). Served through next/image's endpoint
// (i.ytimg.com is allowed in next.config.ts), since this section is an HTML string: 1080x1920 down to card size.
export const poster = (id: string, w: number) =>
  `/_next/image?url=${encodeURIComponent(`https://i.ytimg.com/vi/${id}/oardefault.jpg`)}&amp;w=${w}&amp;q=75`;
export const svg = (name: string, cls = "") => `<svg class="icon ${cls}" aria-hidden="true" focusable="false"><use href="#i-${name}"/></svg>`;
export const play = `<svg viewBox="0 0 24 24" class="relative size-4 translate-x-px" fill="currentColor" aria-hidden="true" focusable="false"><path d="M8 5.6v12.8a1 1 0 0 0 1.5.86l10.2-6.4a1 1 0 0 0 0-1.72L9.5 4.74A1 1 0 0 0 8 5.6z"/></svg>`;
export const two = (i: number) => String(i + 1).padStart(2, "0");
export const amp = (t: string) => t.replace(/&/g, "&amp;");
export const clock = (s: number) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
const total = clock(steps.reduce((sum, [, s]) => sum + s, 0));

const card = ([title, seconds, id]: (typeof steps)[number], i: number) => {
  const t = amp(title);
  const label = `Step ${i + 1} of ${steps.length}: ${t}`;
  // The arrow to the next step, centred in the gap: below the card in one column, to its right in a row, none at a
  // row's end. The walkthrough's connector (no lines, design rule 29).
  const rowEnd = [(i + 1) % 2 ? "" : "md:max-lg:hidden", (i + 1) % 3 ? "" : "lg:hidden"].join(" ").trim();
  const next = i < steps.length - 1
    ? `\n        <span class="absolute left-1/2 top-full z-10 grid size-9 -translate-x-1/2 translate-y-[calc(var(--flow-gap)/2_-_50%)] rotate-90 place-items-center rounded-full bg-amber text-oninverse ring-4 ring-paper md:left-full md:top-1/2 md:translate-x-[calc(var(--flow-gap)/2_-_50%)] md:-translate-y-1/2 md:rotate-0 ${rowEnd}" aria-hidden="true">${svg("arrow-right", "!size-4")}</span>`
    : "";
  // Step 1 pulses until it has been opened: where to start.
  const ping = i === 0 ? `<span class="absolute inset-0 animate-ping rounded-full bg-amber/50 group-data-seen:hidden motion-reduce:hidden" aria-hidden="true"></span>` : "";
  // z-index falls step by step, so each arrow sits above the next card while the cards fade in.
  return `      <li class="relative" style="z-index:${steps.length - i}">
        <button type="button" class="group flex h-full w-full gap-4 rounded-[22px] border border-line bg-surface p-3 text-left transition-[translate,border-color,box-shadow] duration-300 hover:-translate-y-1 hover:border-[var(--va-line-strong)] hover:shadow-[0_24px_48px_-30px_rgb(0_0_0/0.5)] focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-amber motion-reduce:hover:translate-y-0 xl:p-4" data-reel data-reel-youtube="${id}" data-reel-title="${label}" aria-label="Play ${label} (${clock(seconds)})" data-track="reel_play" data-track-name="Law firm: ${t}">
          <span class="relative block aspect-[9/16] h-[210px] shrink-0 overflow-hidden rounded-[14px] bg-ink shadow-[0_14px_30px_-20px_rgb(0_0_0/0.6)] xl:h-[260px]">
            <img src="${poster(id, 384)}" srcset="${poster(id, 256)} 256w, ${poster(id, 384)} 384w" sizes="146px" alt="" loading="lazy" decoding="async" draggable="false" class="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.06]">
            <span class="absolute left-2 top-2 hidden items-center gap-1 rounded-full bg-paper/90 px-2 py-0.5 text-[12px] font-semibold text-ink group-data-seen:flex">${svg("check", "!size-3.5 text-amber-deep")}Watched</span>
          </span>
          <span class="flex min-w-0 flex-1 flex-col py-1">
            <span class="text-[12.5px] font-semibold uppercase tracking-[.14em] text-amber-deep">Step ${two(i)}</span>
            <span class="mt-2 font-display text-[clamp(17px,15px+.4vw,20px)] font-semibold leading-snug text-ink">${t}</span>
            <span class="mt-auto flex items-center gap-2.5 pt-4 text-[15px] font-semibold text-ink"><span class="relative grid size-10 place-items-center rounded-full bg-ink text-paper transition duration-300 group-hover:scale-110 group-hover:bg-amber group-hover:text-oninverse">${ping}${play}</span>Watch<span class="font-normal text-muted tnum">${clock(seconds)}</span></span>
          </span>
        </button>${next}
      </li>`;
};

const reels = `
<section id="reels" data-component="VideoReels" class="bg-paper">
  <div class="container-omh py-14 lg:py-20">
    <div class="flex flex-wrap items-end justify-between gap-x-8 gap-y-5">
      <div>
        <p class="eyebrow"><span class="eyebrow-mark" aria-hidden="true"><i></i><i></i><i></i></span>Call scenarios</p>
        <h2>Law firm calls, <span class="hl">step by step</span></h2>
      </div>
      <button type="button" class="btn btn-secondary" data-flow-play data-track="reel_play_all">${svg("play")}Play all ${steps.length}<span class="font-normal opacity-75 tnum">${total}</span></button>
    </div>
    <ol data-reel-flow aria-label="Call scenarios, in order" class="mt-10 grid gap-(--flow-gap) [--flow-gap:24px] md:grid-cols-2 lg:grid-cols-3 xl:[--flow-gap:28px]">
${steps.map(card).join("\n")}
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

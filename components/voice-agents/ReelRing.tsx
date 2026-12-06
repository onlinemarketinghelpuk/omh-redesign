"use client";

import Image from "next/image";
import { useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import { Coverflow } from "@/components/Coverflow";

/*
  Sample video reels on a voice page (client, 6 Dec 2026): the home page's Instagram ring (Coverflow) with 9:16
  YouTube Shorts. The page's HTML section holds an empty [data-reel-ring] box, which this fills on the client. Each
  card is a [data-reel] button, so it opens the shared popup player (ReelPlayer.tsx).
*/

export type Reel = [title: string, seconds: number, youtubeId: string];

const clock = (s: number) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
const subscribeNever = () => () => {};

export function ReelRing({ name, reels }: { name: string; reels: Reel[] }) {
  // null on the server and during hydration, the box once the page is live.
  const host = useSyncExternalStore(subscribeNever, () => document.querySelector("#va-page [data-reel-ring]"), () => null);
  if (!host) return null;

  return createPortal(
    <Coverflow
      count={reels.length}
      label="video"
      fade={false}
      ringClass="h-[356px] sm:h-[427px] lg:h-[498px] lg:[--ring-step:92%]"
      renderCard={(index, position) => {
        const [title, seconds, id] = reels[index];
        const poster = `https://i.ytimg.com/vi/${id}/oardefault.jpg`; // full portrait frame; hqdefault pillarboxes Shorts
        return (
          <button
            key={id}
            type="button"
            data-reel
            data-reel-youtube={id}
            data-reel-title={title}
            data-reel-poster={poster}
            data-track="reel_play"
            data-track-name={`${name}: ${title}`}
            aria-label={`Play the video: ${title} (${clock(seconds)})`}
            tabIndex={position.tabIndex}
            style={position.style}
            className={`${position.className} reel-poster group aspect-[9/16] w-[200px] rounded-[20px] lg:w-[280px] bg-ink text-left shadow-[0_30px_70px_-28px_var(--accent)] sm:w-[240px]`}
          >
            <Image src={poster} alt="" fill sizes="(min-width: 1024px) 280px, 240px" draggable={false} className="object-cover" />
            <span aria-hidden className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/5 to-black/25" />
            <span aria-hidden className="absolute right-3 top-3 rounded-full bg-black/55 px-2 py-0.5 text-[12.5px] font-semibold text-white tnum backdrop-blur-sm">
              {clock(seconds)}
            </span>
            <span
              aria-hidden
              className="absolute left-1/2 top-1/2 grid size-12 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border border-white/50 bg-white/15 text-white backdrop-blur-md transition duration-300 group-hover:scale-110 group-hover:bg-white group-hover:text-black"
            >
              <svg viewBox="0 0 24 24" className="size-[18px] translate-x-px" fill="currentColor" aria-hidden>
                <path d="M8 5.6v12.8a1 1 0 0 0 1.5.86l10.2-6.4a1 1 0 0 0 0-1.72L9.5 4.74A1 1 0 0 0 8 5.6z" />
              </svg>
            </span>
            <span className="absolute inset-x-0 bottom-0 p-4 font-display text-[16px] font-semibold leading-snug text-white">{title}</span>
          </button>
        );
      }}
    />,
    host,
  );
}

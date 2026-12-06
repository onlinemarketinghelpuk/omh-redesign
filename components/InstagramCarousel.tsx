"use client";

import Image from "next/image";
import { Play, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Coverflow } from "@/components/Coverflow";
import type { InstagramReel } from "@/lib/instagram";

// Brand colours, not Instagram's gradient (client, 18 Nov 2026): the accent brown for the ring, active dot, glow
// and button, and the site's black for the cards and arrows.

export function InstagramCarousel({ reels, profileUrl, handle }: { reels: InstagramReel[]; profileUrl: string; handle: string }) {
  // The reel playing in the popup. The video only exists while it is open, so closing it stops the sound.
  const [playing, setPlaying] = useState<InstagramReel | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    if (playing) dialog.current?.showModal();
  }, [playing]);

  return (
    <div className="relative w-full overflow-hidden pt-10">
      <a href={profileUrl} target="_blank" rel="noreferrer" className="mx-auto mb-8 flex w-fit items-center gap-3">
        <span className={`grid size-11 place-items-center rounded-full bg-amber p-[2px]`}>
          <span className="grid size-full place-items-center rounded-full bg-inverse">
            {/* The footer's Instagram mark: lucide-react v1 dropped its brand icons. */}
            <svg viewBox="0 0 24 24" className="size-5" fill="currentColor" fillRule="evenodd" aria-hidden>
              <path d="M7 0h10a7 7 0 0 1 7 7v10a7 7 0 0 1-7 7H7a7 7 0 0 1-7-7V7a7 7 0 0 1 7-7Zm0 2.2A4.8 4.8 0 0 0 2.2 7v10A4.8 4.8 0 0 0 7 21.8h10a4.8 4.8 0 0 0 4.8-4.8V7A4.8 4.8 0 0 0 17 2.2H7Zm5 4.2a5.6 5.6 0 1 1 0 11.2 5.6 5.6 0 0 1 0-11.2Zm0 2a3.6 3.6 0 1 0 0 7.2 3.6 3.6 0 0 0 0-7.2Zm6.2-4a1.4 1.4 0 1 1 0 2.8 1.4 1.4 0 0 1 0-2.8Z" />
            </svg>
          </span>
        </span>
        <span className="font-sans text-lg font-semibold">@{handle}</span>
      </a>

      <Coverflow
        count={reels.length}
        label="reel"
        held={!!playing}
        ringClass="h-[360px] sm:h-[440px]"
        renderCard={(index, position) => {
          const reel = reels[index];
          return (
            <a
              key={reel.id}
              href={reel.permalink}
              target="_blank"
              rel="noreferrer"
              tabIndex={position.tabIndex}
              onClick={(e) => {
                // Plays here when there is a video; the link stays for the snapshot and for new-tab clicks.
                if (!reel.video || e.ctrlKey || e.metaKey || e.shiftKey) return;
                e.preventDefault();
                setPlaying(reel);
              }}
              className={`${position.className} group w-[240px] rounded-[22px] border border-oninverse/12 bg-inverse shadow-[0_30px_80px_-20px_var(--accent)] sm:w-[300px]`}
              style={position.style}
            >
              <div className="relative aspect-square">
                {/* Goes through the image optimiser: Instagram's thumbnails are far larger than this card needs. */}
                <Image src={reel.image} alt={reel.caption.slice(0, 80) || "Instagram reel"} fill sizes="300px" className="object-cover" />
                <Play className="absolute right-3 top-3 size-6 fill-oninverse text-oninverse drop-shadow" aria-hidden />
              </div>
              <p className="line-clamp-2 p-4 text-sm text-oninverse">{reel.caption}</p>
            </a>
          );
        }}
      />

      <div className="mt-6 flex justify-center">
        <a
          href={profileUrl}
          target="_blank"
          rel="noreferrer"
          className="button-motion btn-primary"
        >
          Follow us on Instagram
        </a>
      </div>

      {/* Native modal: Esc, focus trapping and the backdrop come with it. A click on the backdrop closes it. */}
      <dialog
        ref={dialog}
        aria-label={playing ? playing.caption.slice(0, 80) || "Instagram reel" : undefined}
        onClose={() => setPlaying(null)}
        onClick={(e) => e.target === e.currentTarget && e.currentTarget.close()}
        className="m-auto overflow-visible bg-transparent p-0 backdrop:bg-black/80"
      >
        {playing && (
          <div className="relative">
            <video
              src={playing.video}
              poster={playing.image}
              controls
              autoPlay
              playsInline
              className="max-h-[85vh] w-[min(92vw,420px)] rounded-[22px] bg-black"
            />
            <button
              type="button"
              aria-label="Close reel"
              onClick={() => dialog.current?.close()}
              className="absolute -top-3 -right-3 grid size-10 cursor-pointer place-items-center rounded-full bg-white text-black shadow-lg"
            >
              <X className="size-5" aria-hidden />
            </button>
          </div>
        )}
      </dialog>
    </div>
  );
}

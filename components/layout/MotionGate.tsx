"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

/* Pauses every CSS animation in a band that is off screen (client, 22 Dec 2026: scrolling lagged). The looping
   decorations (section-label orbits, drifting chips, hero glows, the footer glint) kept repainting while out of view;
   measured on /law-firm-ppc, pausing them doubled the frame rate while scrolling. Bands are the page's sections and the
   footer; .motion-off in globals.css holds their animations still until they come back near the viewport. */
export function MotionGate() {
  const pathname = usePathname();
  useEffect(() => {
    // Pausing restyles everything in the band. All bands at once, as the page opened, held up a phone for ~400ms
    // (27 Dec 2026), so they are paused one by one. Starting again is immediate.
    const leaving = new Set<Element>();
    let timer = 0;
    const pauseNext = () => {
      const [el] = leaving;
      timer = 0;
      if (!el) return;
      leaving.delete(el);
      el.classList.add("motion-off");
      timer = window.setTimeout(pauseNext, 32);
    };
    const io = new IntersectionObserver(
      (entries) => {
        for (const { target, isIntersecting } of entries) {
          if (!isIntersecting) leaving.add(target);
          else {
            leaving.delete(target);
            target.classList.remove("motion-off");
          }
        }
        if (!timer && leaving.size) timer = window.setTimeout(pauseNext, 32);
      },
      { rootMargin: "200px 0px" },
    );
    const watch = () => document.querySelectorAll("main section, body > footer, footer").forEach((el) => io.observe(el));
    watch();
    // Sections that render after hydration (client pages, CMS content) join on the next change of the page.
    const mo = new MutationObserver(watch);
    const main = document.querySelector("main");
    if (main) mo.observe(main, { childList: true, subtree: false });
    return () => {
      io.disconnect();
      clearTimeout(timer);
      mo.disconnect();
    };
  }, [pathname]);
  return null;
}

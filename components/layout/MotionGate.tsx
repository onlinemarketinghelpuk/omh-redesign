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
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.target.classList.toggle("motion-off", !e.isIntersecting)),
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
      mo.disconnect();
    };
  }, [pathname]);
  return null;
}

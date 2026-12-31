"use client";

import { useEffect } from "react";

/* The city strip (#city-strip in landing-v2.ts): runs right to left without end and can be dragged either way (client,
   31 Dec 2026: no pause button, no stop on hover). Reduced motion keeps it still; it scrolls by hand there. */
const COPIES = 4; // enough to fill the 1440px strip at any point of the loop
const LOOP = 48000;

export function CityStrip() {
  useEffect(() => {
    const strip = document.getElementById("city-strip");
    const track = strip?.querySelector<HTMLElement>(".marquee-track");
    const list = track?.querySelector("ul");
    if (!strip || !track || !list || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const copies = Array.from({ length: COPIES - 1 }, () => {
      const copy = list.cloneNode(true) as HTMLElement;
      copy.setAttribute("aria-hidden", "true");
      track.append(copy);
      return copy;
    });
    const run = track.animate([{ transform: "translateX(0)" }, { transform: `translateX(-${100 / COPIES}%)` }], { duration: LOOP, iterations: Infinity });

    const ac = new AbortController();
    let x: number | null = null;
    strip.addEventListener("pointerdown", (e) => {
      if (e.button) return;
      x = e.clientX;
      strip.setPointerCapture(e.pointerId);
      strip.classList.add("is-dragging");
      run.pause();
    }, ac);
    strip.addEventListener("pointermove", (e) => {
      if (x === null) return;
      const t = Number(run.currentTime) - ((e.clientX - x) / list.offsetWidth) * LOOP;
      run.currentTime = ((t % LOOP) + LOOP) % LOOP;
      x = e.clientX;
    }, ac);
    const drop = () => {
      if (x === null) return;
      x = null;
      strip.classList.remove("is-dragging");
      run.play();
    };
    strip.addEventListener("pointerup", drop, ac);
    strip.addEventListener("pointercancel", drop, ac);
    return () => {
      ac.abort();
      run.cancel();
      copies.forEach((c) => c.remove());
    };
  }, []);
  return null;
}

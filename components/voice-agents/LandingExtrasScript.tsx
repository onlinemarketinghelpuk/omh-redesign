"use client";

import { useEffect } from "react";

// The widgets of the industry-only sections (lib/content/voice-extras.ts): the day chart's "today / with an
// AI agent" switch (summaries come from the chart's data-sum-today / data-sum-ai), the checklist count and the
// video panels (lib/content/video-steps.ts).
export function LandingExtrasScript() {
  useEffect(() => {
    const off: (() => void)[] = [];
    const on = (el: EventTarget, type: string, fn: EventListener) => {
      el.addEventListener(type, fn);
      off.push(() => el.removeEventListener(type, fn));
    };

    const chart = document.querySelector<HTMLElement>("[data-day-chart]");
    const sum = document.querySelector<HTMLElement>("[data-day-sum]");
    const key = document.querySelector<HTMLElement>("[data-day-key]");
    const radios = Array.from(document.querySelectorAll<HTMLElement>("[data-day-mode]"));
    const text = {
      today: [chart?.dataset.sumToday ?? "", "Missed"],
      ai: [chart?.dataset.sumAi ?? "", "Answered by your AI agent"],
    };
    const setMode = (i: number, focus = false) => {
      const mode = radios[i].dataset.dayMode as keyof typeof text;
      radios.forEach((r, n) => {
        r.setAttribute("aria-checked", String(n === i));
        r.tabIndex = n === i ? 0 : -1;
      });
      if (focus) radios[i].focus();
      if (chart) chart.dataset.mode = mode;
      if (sum) sum.textContent = text[mode][0];
      if (key) key.textContent = text[mode][1];
    };
    radios.forEach((r, i) => {
      on(r, "click", () => setMode(i));
      on(r, "keydown", (e) => {
        const k = (e as KeyboardEvent).key;
        const step = k === "ArrowRight" || k === "ArrowDown" ? 1 : k === "ArrowLeft" || k === "ArrowUp" ? -1 : 0;
        if (!step) return;
        e.preventDefault();
        setMode((i + step + radios.length) % radios.length, true);
      });
    });

    // Follows the popup: when it moves on to the next step (data-seen, ReelPlayer.tsx), that step is shown here too.
    const follow = (root: HTMLElement, show: (el: HTMLElement) => void) => {
      const mo = new MutationObserver((list) => list.forEach((r) => show(r.target as HTMLElement)));
      mo.observe(root, { attributes: true, attributeFilter: ["data-seen"], subtree: true });
      off.push(() => mo.disconnect());
    };

    // Video panels (lib/content/video-steps.ts, law firms page): the panel under the mouse or keyboard focus
    // opens. A tap on a closed panel opens it instead of playing; the popup listens on document, so stop it there.
    document.querySelectorAll<HTMLElement>("[data-panels]").forEach((group) => {
      const panels = Array.from(group.querySelectorAll<HTMLElement>("[data-panel]"));
      const open = (p: HTMLElement | null) => p && panels.forEach((q) => q.toggleAttribute("data-on", q === p));
      panels.forEach((p) => {
        on(p, "pointerenter", (e) => (e as PointerEvent).pointerType === "mouse" && open(p));
        on(p, "focusin", () => p.querySelector(":focus-visible") && open(p));
        on(p, "click", (e) => {
          if (p.hasAttribute("data-on")) return;
          e.preventDefault();
          e.stopPropagation();
          open(p);
        });
      });
      follow(group, (el) => open(el.closest<HTMLElement>("[data-panel]")));
    });

    return () => off.forEach((f) => f());
  }, []);
  return null;
}

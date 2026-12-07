"use client";

import { useEffect } from "react";

// The widgets of the industry-only sections (lib/content/voice-extras.ts): the day chart's "today / with an
// AI agent" switch (summaries come from the chart's data-sum-today / data-sum-ai), the checklist count and the
// law firms video steps' "Play all" button, and the panels and arc of the video design options.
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

    // The law firms video steps: "Play all" opens step 1, and the popup plays each step into the next.
    document.querySelectorAll<HTMLElement>("[data-flow-play]").forEach((b) =>
      on(b, "click", () => document.querySelector<HTMLElement>("[data-reel-flow] [data-reel]")?.click()),
    );
    // Follows the popup: when it moves on to the next step (data-seen, ReelPlayer.tsx), that step is shown here too.
    const follow = (root: HTMLElement, show: (el: HTMLElement) => void) => {
      const mo = new MutationObserver((list) => list.forEach((r) => show(r.target as HTMLElement)));
      mo.observe(root, { attributes: true, attributeFilter: ["data-seen"], subtree: true });
      off.push(() => mo.disconnect());
    };

    // Video option A, panels (lib/content/voice-law/reel-options.ts): the panel under the mouse or keyboard focus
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

    // Video option C, arc: --k is each step's distance from the middle and data-d that distance capped at 4, which
    // the markup turns into place, size and fade. A side poster brings its step to the middle; the middle one plays.
    document.querySelectorAll<HTMLElement>("[data-arc-wrap]").forEach((wrap) => {
      const dots = Array.from(wrap.querySelectorAll<HTMLElement>("[data-arc-go]"));
      const cards = Array.from(wrap.querySelectorAll<HTMLElement>("[data-arc-card]"));
      const title = wrap.querySelector<HTMLElement>("[data-arc-title]");
      const meta = wrap.querySelector<HTMLElement>("[data-arc-meta]");
      let active = 0;
      const place = (el: HTMLElement, i: number, hiddenFrom: number) => {
        const d = Math.min(Math.abs(i - active), 4);
        el.style.setProperty("--k", String(i - active));
        el.dataset.d = String(d);
        el.toggleAttribute("data-on", i === active);
        el.tabIndex = d >= hiddenFrom ? -1 : 0;
      };
      const set = (n: number) => {
        active = Math.max(0, Math.min(cards.length - 1, n));
        dots.forEach((el, i) => {
          place(el, i, 4);
          if (i === active) el.setAttribute("aria-current", "step");
          else el.removeAttribute("aria-current");
        });
        cards.forEach((el, i) => place(el, i, 3));
        if (title) title.textContent = dots[active].dataset.title ?? "";
        if (meta) meta.textContent = dots[active].dataset.meta ?? "";
      };
      // Autoplay (client: keeps going on hover): one step every 4.5 s while the arc is on screen, from step 6 back
      // to 1. Picking a step starts the count again; it waits only while a video plays in the popup.
      let seen = false;
      let timer = 0;
      const autoplay = !matchMedia("(prefers-reduced-motion: reduce)").matches;
      const tick = () => {
        if (seen && !document.hidden && !document.querySelector("dialog[open]")) set((active + 1) % cards.length);
      };
      const restart = () => {
        clearInterval(timer);
        if (autoplay) timer = window.setInterval(tick, 4500);
      };
      const pick = (n: number) => { set(n); restart(); };
      if (autoplay) {
        const io = new IntersectionObserver(([e]) => (seen = e.isIntersecting), { threshold: 0.35 });
        io.observe(wrap);
        off.push(() => io.disconnect(), () => clearInterval(timer));
        restart();
      }
      dots.forEach((el, i) => on(el, "click", () => pick(i)));
      cards.forEach((el, i) =>
        on(el, "click", (e) => {
          if (i === active) return;
          e.preventDefault();
          e.stopPropagation();
          pick(i);
        }),
      );
      on(wrap, "keydown", (e) => {
        const step = ({ ArrowLeft: -1, ArrowRight: 1 } as Record<string, number>)[(e as KeyboardEvent).key];
        if (!step) return;
        e.preventDefault();
        pick(active + step);
      });
      // A sideways swipe on the posters moves one step; the click that ends a mouse drag must not open a poster.
      const stage = cards[0]?.parentElement;
      let x0: number | null = null;
      let swiped = false;
      if (stage) {
        on(stage, "pointerdown", (e) => { x0 = (e as PointerEvent).clientX; swiped = false; });
        on(stage, "pointerup", (e) => {
          if (x0 === null) return;
          const dx = (e as PointerEvent).clientX - x0;
          x0 = null;
          if (Math.abs(dx) < 40) return;
          swiped = true;
          pick(active - Math.sign(dx));
        });
        const eat = (e: Event) => {
          if (!swiped) return;
          swiped = false;
          e.preventDefault();
          e.stopPropagation();
        };
        stage.addEventListener("click", eat, true);
        off.push(() => stage.removeEventListener("click", eat, true));
      }
      follow(wrap, (el) => cards.includes(el) && set(cards.indexOf(el)));
      set(0);
    });

    return () => off.forEach((f) => f());
  }, []);
  return null;
}

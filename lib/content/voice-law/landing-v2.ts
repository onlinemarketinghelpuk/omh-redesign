// /ai-voice-agents/law-firms-v2: a copy of landing.ts for the client to approve (31 Dec 2026); the live page still reads
// landing.ts. Changed here: the hero video (class law2: grows on scroll, words circling the play button), the row of
// cities under it (CityStrip.tsx moves it), "How it works" as linked panels, and no Local cover. Styles: app/ai-voice-agents/law-firms-v2/law-v2.css.
const icon = (name: string) => `<svg class="icon" aria-hidden="true"><use href="#v4-i-${name}"/></svg>`;
// A joining line. The lead flow script (LandingV4Script) lights it by its data-lf name.
const wire = (id: string, cls: string) => `<span class="hw-wire ${cls}"${id && ` data-lf="${id}"`} aria-hidden="true"><i></i><i></i></span>`;
// An icon in a dashed ring with its words curved along the bottom.
const ring = (id: string, name: string, text: string, cls = "") =>
  `<div class="hw-ring ${cls}"><svg viewBox="0 0 160 160" aria-hidden="true" focusable="false"><circle cx="80" cy="80" r="78"/><path id="hw-${id}" d="M80 17a63 63 0 1 0 .01 0"/><text text-anchor="middle"><textPath href="#hw-${id}" startOffset="50%">${text}</textPath></text></svg><span class="hw-disc">${icon(name)}</span><span class="sr-only">${text}</span></div>`;
const tick = `<span class="hw-tick">${icon("check")}</span>`;
const wave = (n: number) => `<span class="hw-wave">${Array.from({ length: n }, (_, i) => `<i style="--h:${[35, 70, 50, 100, 60, 85, 40, 75, 55, 90, 45, 65][i % 12]}%;--i:${i}"></i>`).join("")}</span>`;

// Setup: each step has its own small drawing, headed by its proof line. The rows inside repeat the step's own words, so
// screen readers skip them.
const rows = (names: string[]) => names.map((n) => `<span class="hw-row">${tick}${n}</span>`).join("");
const SETUP = [
  ["Connect", "phone", "Office line diverted", "You divert your firm's line. We link your diary, plus your case management software on Growth and Scale where it allows.",
    `<span class="hw-link">${icon("calendar")}<b>Diary</b>${tick}</span><span class="hw-link">${icon("clipboard")}<b>Case management software</b>${tick}</span>`],
  ["Train", "book", "Routing rules set", "We load your practice areas, fee scales, urgent route and booking rules.",
    rows(["Practice areas", "Fee scales", "Urgent route", "Booking rules"])],
  ["Test together", "mic", "3 test calls passed", "You and your reception team ring it and try to trip it up. Nothing goes live without your sign-off.",
    [18, 18, 18].map((n) => `<span class="hw-row hw-call">${icon("phone")}${wave(n)}${tick}</span>`).join("")],
  ["Go live", "check", "Live and answering", "It answers on the first ring, from the Monday morning rush to bank holidays. We check and tune the first two weeks of live calls at no extra cost.",
    `<span class="hw-onair">${wave(9)}<span class="hw-disc">${icon("phone")}</span>${wave(9)}</span>`],
];
const setupPanel = ([title, name, proof, text, art]: string[], i: number) => `      <li class="hw-panel${i === 3 ? " hw-live" : ""}">
        <h4 class="hw-title"><span class="hw-num">0${i + 1}</span>${title}</h4>
        <div class="hw-art"><p class="hw-pill">${icon(name)}${proof}</p><div class="hw-mock" data-mock aria-hidden="true">${art}</div></div>${i < 3 ? wire("", "hw-step") : ""}
        <p class="hw-text">${text}</p>
      </li>`;

// A month of dots with one day taken.
const month = `<span class="hw-month" data-mock aria-hidden="true">${Array.from({ length: 15 }, (_, i) => `<i${i === 8 ? ' class="on"' : ""}></i>`).join("")}</span>`;
const card = (id: string, name: string, title: string, text: string, more = "", attrs = "") =>
  `<div class="hw-card" data-lf="${id}"${attrs}><span class="hw-ico">${icon(name)}</span><p><b>${title}</b> <span>${text}</span></p>${more}</div>`;
const OUTCOMES = [
  ["calendar", "A first consultation booked", "In your diary", month],
  ["transfer", "A warm transfer", "Put through to a fee earner", ""],
  ["message", "A follow-up", "If they are not ready yet", ""],
];
const outcome = ([name, title, text, more]: string[], i: number) =>
  `          <li>${wire(`s${i + 1}`, "hw-branch")}${card(`b${i + 1}`, name, title, text, more, ' tabindex="0"')}${wire(`m${i + 1}`, "hw-merge")}</li>`;

// The call types in the ring round the barrister.
const CALLS = [
  ["user", "New Clients"],
  ["calendar", "Consultations &amp; Meetings"],
  ["home", "Conveyancing Quotes"],
  ["shield", "Urgent Matters"],
  ["clipboard", "Conflict Check Details"],
  ["message", "Existing Clients"],
  ["book", "Wills &amp; Probate"],
  ["moon", "After Hours"],
];

// "Works alongside your case management": the software logos (each company's own, 31 Dec 2026) in an endless strip.
// law-v2.css moves it by half its length, so the six stand in it four times. No pause, drag or hover stop (client).
// [file, name, width, height, name written beside it, one-colour logo that turns white in the dark theme]
const APPS: [string, string, number, number, boolean, boolean][] = [
  ["clio.svg", "Clio", 116, 40, false, true],
  ["leap.svg", "LEAP", 577, 170, false, false],
  ["actionstep.svg", "Actionstep", 173, 37, false, true],
  ["osprey.webp", "Osprey Approach", 604, 166, false, false],
  ["google-calendar.svg", "Google Calendar", 192, 192, true, false],
  ["microsoft.svg", "Microsoft 365", 23, 23, true, false],
];
const apps = APPS.map(([file, name, w, h, named, mono]) =>
  `<li><img src="/images/voice-agents/apps/${file}" alt="${named ? "" : name}" width="${w}" height="${h}" loading="lazy" decoding="async" draggable="false"${mono ? ' class="is-mono"' : ""}>${named ? `<b>${name}</b>` : ""}</li>`).join("");
export const lawAppsStrip = `<div class="law2-apps"><div class="law2-apps-track">${[0, 1, 2, 3].map((i) => `<ul ${i ? 'aria-hidden="true"' : 'aria-label="Software law firms use"'}>${apps}</ul>`).join("")}</div></div>`;

// The headline's words, each in its own mask, so law-v2.css can bring them in from the first paint. data-split on the h1
// tells VoiceMotion, which would do the same only once its script has loaded, to leave it alone.
const words = (text: string, from: number) => text.split(" ").map((w, i) => `<span class="law2-w"><span style="--i:${from + i}">${w}</span></span>`).join(" ");

export const lawLandingV2Markup = String.raw`
<svg width="0" height="0" style="position:absolute" aria-hidden="true" focusable="false">
  <defs>
    <symbol id="v4-i-check" viewBox="0 0 24 24"><path d="M20 6 9 17l-5-5"/></symbol>
    <symbol id="v4-i-x" viewBox="0 0 24 24"><path d="M18 6 6 18M6 6l12 12"/></symbol>
    <symbol id="v4-i-minus" viewBox="0 0 24 24"><path d="M5 12h14"/></symbol>
    <symbol id="v4-i-plus" viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></symbol>
    <symbol id="v4-i-chev" viewBox="0 0 24 24"><path d="m6 9 6 6 6-6"/></symbol>
    <symbol id="v4-i-arrow" viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6"/></symbol>
    <symbol id="v4-i-arrow-right" viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6"/></symbol>
    <symbol id="v4-i-arrow-left" viewBox="0 0 24 24"><path d="M19 12H5M11 6l-6 6 6 6"/></symbol>
    <symbol id="v4-i-play" viewBox="0 0 24 24"><path d="M8 5.2v13.6a.8.8 0 0 0 1.2.7l10.6-6.8a.8.8 0 0 0 0-1.4L9.2 4.5A.8.8 0 0 0 8 5.2z"/></symbol>
    <symbol id="v4-i-pause" viewBox="0 0 24 24"><rect x="6.5" y="5" width="4" height="14" rx="1"/><rect x="13.5" y="5" width="4" height="14" rx="1"/></symbol>
    <symbol id="v4-i-phone" viewBox="0 0 24 24"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z"/></symbol>
    <symbol id="v4-i-phone-missed" viewBox="0 0 24 24"><path d="m16 2 6 6M22 2l-6 6"/><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z"/></symbol>
    <symbol id="v4-i-timer" viewBox="0 0 24 24"><circle cx="12" cy="13" r="8"/><path d="M12 9v4l2.5 2M10 2h4"/></symbol>
    <symbol id="v4-i-clock" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9.5"/><path d="M12 7v5l3.5 2"/></symbol>
    <symbol id="v4-i-calendar" viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/></symbol>
    <symbol id="v4-i-clipboard" viewBox="0 0 24 24"><rect x="8" y="2" width="8" height="4" rx="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2M12 11h4M12 16h4M8 11h.01M8 16h.01"/></symbol>
    <symbol id="v4-i-user" viewBox="0 0 24 24"><circle cx="12" cy="8" r="4"/><path d="M4 21v-1a6 6 0 0 1 6-6h4a6 6 0 0 1 6 6v1"/></symbol>
    <symbol id="v4-i-users" viewBox="0 0 24 24"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/></symbol>
    <symbol id="v4-i-megaphone" viewBox="0 0 24 24"><path d="m3 11 18-5v12L3 14v-3z"/><path d="M11.6 16.8a3 3 0 1 1-5.8-1.6"/></symbol>
    <symbol id="v4-i-mail" viewBox="0 0 24 24"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-10 5L2 7"/></symbol>
    <symbol id="v4-i-globe" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></symbol>
    <symbol id="v4-i-wrench" viewBox="0 0 24 24"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/></symbol>
    <symbol id="v4-i-refresh" viewBox="0 0 24 24"><path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8M21 3v5h-5M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16M8 16H3v5"/></symbol>
    <symbol id="v4-i-message" viewBox="0 0 24 24"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></symbol>
    <symbol id="v4-i-filter" viewBox="0 0 24 24"><path d="M22 3H2l8 9.46V19l4 2v-8.54L22 3z"/></symbol>
    <symbol id="v4-i-transfer" viewBox="0 0 24 24"><path d="m16 3 4 4-4 4M20 7H4M8 21l-4-4 4-4M4 17h16"/></symbol>
    <symbol id="v4-i-inbox" viewBox="0 0 24 24"><path d="M22 12h-6l-2 3h-4l-2-3H2"/><path d="M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"/></symbol>
    <symbol id="v4-i-home" viewBox="0 0 24 24"><path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><path d="M9 22V12h6v10"/></symbol>
    <symbol id="v4-i-mic" viewBox="0 0 24 24"><path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2M12 19v3"/></symbol>
    <symbol id="v4-i-info" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><path d="M12 16v-4M12 8h.01"/></symbol>
    <symbol id="v4-i-building" viewBox="0 0 24 24"><rect x="4" y="2" width="16" height="20" rx="2"/><path d="M9 22v-4h6v4M8 6h.01M12 6h.01M16 6h.01M8 10h.01M12 10h.01M16 10h.01M8 14h.01M12 14h.01M16 14h.01"/></symbol>
    <symbol id="v4-i-keypad" viewBox="0 0 24 24"><circle cx="6" cy="5" r="1.2"/><circle cx="12" cy="5" r="1.2"/><circle cx="18" cy="5" r="1.2"/><circle cx="6" cy="11" r="1.2"/><circle cx="12" cy="11" r="1.2"/><circle cx="18" cy="11" r="1.2"/><circle cx="6" cy="17" r="1.2"/><circle cx="12" cy="17" r="1.2"/><circle cx="18" cy="17" r="1.2"/></symbol>
    <symbol id="v4-i-volume" viewBox="0 0 24 24"><path d="M11 5 6 9H2v6h4l5 4z"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07M19.07 4.93a10 10 0 0 1 0 14.14"/></symbol>
    <symbol id="v4-i-tooth" viewBox="0 0 24 24"><path d="M7.5 3C5 3 3.5 5 3.5 7.7c0 2.8 1.2 4.6 1.8 7.3.6 2.8 1.1 6 2.8 6 1.8 0 1.6-4.6 3.9-4.6s2.1 4.6 3.9 4.6c1.7 0 2.2-3.2 2.8-6 .6-2.7 1.8-4.5 1.8-7.3C20.5 5 19 3 16.5 3c-1.9 0-2.8 1-4.5 1S9.4 3 7.5 3z"/></symbol>
    <symbol id="v4-i-medical" viewBox="0 0 24 24"><path d="M9 3h6v6h6v6h-6v6H9v-6H3V9h6z"/></symbol>
    <symbol id="v4-i-drop" viewBox="0 0 24 24"><path d="M12 2.7S5 10.2 5 14.6A7 7 0 0 0 19 14.6C19 10.2 12 2.7 12 2.7z"/></symbol>
    <symbol id="v4-i-flame" viewBox="0 0 24 24"><path d="M12 2.5c1 4 6 6 6 11.5a6 6 0 0 1-12 0c0-3 1.8-4.6 2.8-6.1.4 1.9 1.4 3 2.6 3-.6-3-.4-5.8.6-8.4z"/></symbol>
    <symbol id="v4-i-hardhat" viewBox="0 0 24 24"><path d="M2.5 18h19M4 18v-2a8 8 0 0 1 16 0v2M10 9.2V5.5h4v3.7M4 18v2.5h16V18"/></symbol>
    <symbol id="v4-i-scale" viewBox="0 0 24 24"><path d="M12 3v18M7 21h10M5 7h14M5 7l-3 7h6zM19 7l-3 7h6zM12 3l0 0"/></symbol>
    <symbol id="v4-i-car" viewBox="0 0 24 24"><path d="M3.5 15.5 5.2 9.6A3 3 0 0 1 8.1 7.5h7.8a3 3 0 0 1 2.9 2.1l1.7 5.9V19h-16zM3.5 15.5h17M7 19v2M17 19v2"/><circle cx="7.5" cy="12.6" r=".6"/><circle cx="16.5" cy="12.6" r=".6"/></symbol>
    <symbol id="v4-i-shield" viewBox="0 0 24 24"><path d="M12 22s8-3.5 8-10V5l-8-3-8 3v7c0 6.5 8 10 8 10z"/><path d="m9 12 2 2 4-4"/></symbol>
    <symbol id="v4-i-sparkle" viewBox="0 0 24 24"><path d="M12 3v4M12 17v4M3 12h4M17 12h4M5.6 5.6l2.8 2.8M15.6 15.6l2.8 2.8M18.4 5.6l-2.8 2.8M8.4 15.6l-2.8 2.8"/></symbol>
    <symbol id="v4-i-languages" viewBox="0 0 24 24"><path d="m5 8 6 6M4 14l6-6 2-3M2 5h12M7 2h1M22 22l-5-10-5 10M14 18h6"/></symbol>
    <symbol id="v4-i-key" viewBox="0 0 24 24"><path d="M2.6 17.4A2 2 0 0 0 2 18.8V21a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h1a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h.2a2 2 0 0 0 1.4-.6l.8-.8a6.5 6.5 0 1 0-4-4z"/><circle cx="16.5" cy="7.5" r="1"/></symbol>
    <symbol id="v4-i-tag" viewBox="0 0 24 24"><path d="M12.6 2.6A2 2 0 0 0 11.2 2H4a2 2 0 0 0-2 2v7.2a2 2 0 0 0 .6 1.4l8.7 8.7a2.4 2.4 0 0 0 3.4 0l6.6-6.6a2.4 2.4 0 0 0 0-3.4z"/><circle cx="7.5" cy="7.5" r="1"/></symbol>
    <symbol id="v4-i-moon" viewBox="0 0 24 24"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9z"/></symbol>
    <symbol id="v4-i-book" viewBox="0 0 24 24"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20V3H6.5A2.5 2.5 0 0 0 4 5.5z"/><path d="M4 19.5A2.5 2.5 0 0 0 6.5 22H20v-5"/></symbol>
  </defs>
</svg>

<section id="top" class="law2 hero4 hero-grid" aria-labelledby="hero-title">
  <div class="law2-band">
  <picture class="law2-photo"><source media="(max-width: 767.98px)" srcset="/images/voice-agents/law-hero-bg-phone.webp"><img src="/images/voice-agents/law-hero-bg-1920.webp" srcset="/images/voice-agents/law-hero-bg-1200.webp 1200w, /images/voice-agents/law-hero-bg-1920.webp 1920w" sizes="100vw" alt="" fetchpriority="high" decoding="async" draggable="false"></picture>
  <div class="law2-top container-omh pt-12 text-center md:pt-16 lg:pt-20">
    <div class="law2-copy">
    <p class="eyebrow justify-center">AI voice agents · Law firms &amp; solicitors</p>
    <h1 class="h1-c mx-auto mt-6" id="hero-title" data-split="1">${words("AI Receptionist for Law Firms &amp; Solicitors", 0)}<span class="sr-only">:</span> <br class="max-md:hidden"><span class="hl">${words("Every Client Call Answered", 7)}</span></h1>
    <p class="lead mx-auto mt-6">In court or with a client? Our AI receptionist for law firms and solicitors answers on the first ring and books the consultation. It never gives legal advice.</p>
    <div class="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row" id="hero-form">
      <a href="#book-demo-form" class="btn btn-primary w-full sm:w-auto" data-track="hero_book_demo">Book a 30-minute demo</a>
      <a href="#hero-video" class="btn btn-secondary w-full sm:w-auto" data-track="hero_watch_demo">Watch the demo</a>
    </div>
    </div>
    <div class="law2-stage">
      <svg class="law2-band-ring" viewBox="0 0 100 100" aria-hidden="true" focusable="false"><defs><linearGradient id="law2-gold" x2="0" y2="1"><stop/><stop offset=".34"/><stop offset=".62"/><stop offset=".92"/></linearGradient></defs><circle cx="50" cy="50" r="50" fill="none" stroke="url(#law2-gold)"/></svg>
      <img class="law2-man" src="/images/voice-agents/law-hero-barrister-v2.webp" alt="A barrister in a black gown taking a phone call" width="800" height="1550" fetchpriority="high" decoding="async" draggable="false">
      <ul class="law2-ring" aria-label="Built for every call your firm gets">
${CALLS.map(([name, label], i) => `        <li style="--i:${i}"><span>${icon(name)}<b>${label}</b></span></li>`).join("\n")}
      </ul>
    </div>
  </div>
  </div>

  <div class="container-omh pt-10 md:pt-12">
    <div class="hero-video ugc-grow" id="hero-video">
      <div class="video-frame" data-video data-youtube-id="7FqTZQfB5Hs" data-video-title="The OMH voice agent and CRM for law firms">
        <a class="video-poster on-band has-thumb is-light" draggable="false" href="https://www.youtube.com/watch?v=7FqTZQfB5Hs" target="_blank" rel="noopener" data-video-play aria-label="Watch the demo: The OMH voice agent and CRM for law firms (3:22)">
          <img class="vp-thumb" src="/images/voice-agents/law-firm-voice-agent-crm-poster.webp" alt="The OMH law firm dashboard: calls answered, new enquiries and meetings booked" width="1920" height="1080" decoding="async" draggable="false">
          <span class="vp-play" aria-hidden="true"><span class="vp-play-core"><svg class="vp-play-ico" viewBox="0 0 24 24" focusable="false"><path d="M8 5.6v12.8l10.4-6.4z"/></svg></span><svg class="law2-orbit" viewBox="0 0 200 200" focusable="false"><path id="law2-orbit" d="M100 25a75 75 0 1 1-.01 0"/><text><textPath href="#law2-orbit" textLength="464">Watch the demo • Watch the demo •</textPath></text></svg></span>
          <span class="vp-bottom" aria-hidden="true">
            <span class="vp-cap"><span class="vp-kicker"><span class="voice-mark"><i></i><i></i><i></i></span>Online Marketing Help</span><span class="vp-title">The OMH voice agent and CRM for law firms</span></span>
            <span class="vp-time tnum">3:22</span>
          </span>
        </a>
      </div>
    </div>
  </div>

  <!-- Cities strip (client, 31 Dec 2026): the Local cover skylines and names only, in the call-type strip's design. -->
  <div class="law2-cities" id="cities-strip">
    <div class="container-omh flex items-center justify-center gap-3">
      <p class="t-small font-display font-semibold text-muted" id="city-strip-title">Law firms across the UK</p>
    </div>
    <div class="mx-auto mt-4 max-w-[1440px]">
      <div class="marquee" id="city-strip">
        <div class="marquee-track">
          <ul aria-labelledby="city-strip-title">
          <li><span class="ind"><span class="ind-ico" aria-hidden="true"><svg viewBox="84 24 162 106" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M84 128H246"/><path d="M18 128 V96 H44 V128 M52 128 V84 H74 V128 M250 128 V90 H276 V128 M284 128 V100 H306 V128 M96 128 V60 L104 46 L112 60 V128 M96 74 H112 M156 128 L176 70 L196 128 M134 70 a42 42 0 1 0 84 0 a42 42 0 1 0 -84 0 M134 70 H218 M176 28 V112 M146 40 L206 100 M146 100 L206 40 M224 128 V84 H242 V128"/></svg></span><b>London</b></span></li>
          <li><span class="ind"><span class="ind-ico" aria-hidden="true"><svg viewBox="84 24 162 106" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M84 128H246"/><path d="M18 128 V96 H44 V128 M52 128 V84 H74 V128 M250 128 V90 H276 V128 M284 128 V100 H306 V128 M100 128 V58 H130 V128 M100 58 a15 6 0 0 1 30 0 M100 72 H130 M100 86 H130 M100 100 H130 M100 114 H130 M146 128 C146 92 168 76 190 80 C214 84 226 100 226 128 M160 110 a3 3 0 1 0 0.01 0 M176 98 a3 3 0 1 0 0.01 0 M194 104 a3 3 0 1 0 0.01 0 M210 114 a3 3 0 1 0 0.01 0"/></svg></span><b>Birmingham</b></span></li>
          <li><span class="ind"><span class="ind-ico" aria-hidden="true"><svg viewBox="84 24 162 106" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M84 128H246"/><path d="M18 128 V96 H44 V128 M52 128 V84 H74 V128 M250 128 V90 H276 V128 M284 128 V100 H306 V128 M96 128 V62 L110 52 L124 62 V128 M168 128 V30 H186 V128 M164 70 H190 V128 M168 50 H186 M200 128 V74 H228 V128 M208 84 V96 M220 84 V96"/></svg></span><b>Manchester</b></span></li>
          <li><span class="ind"><span class="ind-ico" aria-hidden="true"><svg viewBox="84 24 162 106" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M84 128H246"/><path d="M18 128 V96 H44 V128 M52 128 V84 H74 V128 M250 128 V90 H276 V128 M284 128 V100 H306 V128 M118 128 V92 H210 V128 M126 128 V100 M140 128 V100 M154 128 V100 M174 128 V100 M188 128 V100 M202 128 V100 M146 92 V64 H182 V92 M152 64 V48 H176 V64 M152 48 C152 32 176 32 176 48 M164 36 V26 M164 56 a4 4 0 1 0 0.01 0"/></svg></span><b>Leeds</b></span></li>
          <li><span class="ind"><span class="ind-ico" aria-hidden="true"><svg viewBox="84 24 162 106" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M84 128H246"/><path d="M18 128 V96 H44 V128 M52 128 V84 H74 V128 M250 128 V90 H276 V128 M284 128 V100 H306 V128 M144 128 V62 H196 V128 M152 62 V44 H164 V62 M176 62 V44 H188 V62 M152 44 C152 34 164 34 164 44 M176 44 C176 34 188 34 188 44 M158 36 V30 M182 36 V30 M206 128 V84 H236 V128 M0 120 C20 116 40 124 60 120 S100 116 120 120"/></svg></span><b>Liverpool</b></span></li>
          <li><span class="ind"><span class="ind-ico" aria-hidden="true"><svg viewBox="84 24 162 106" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M84 128H246"/><path d="M0 128 C40 128 60 108 80 108 V128 M240 108 C260 108 280 128 320 128 M80 108 H240 M96 108 V46 H108 V108 M212 108 V46 H224 V108 M96 46 L102 38 L108 46 M212 46 L218 38 L224 46 M102 50 C130 96 190 96 218 50 M118 76 V108 M134 86 V108 M150 90 V108 M166 90 V108 M182 86 V108 M198 76 V108 M18 128 V100 H40 V128 M282 128 V96 H304 V128"/></svg></span><b>Bristol</b></span></li>
          <li><span class="ind"><span class="ind-ico" aria-hidden="true"><svg viewBox="84 24 162 106" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M84 128H246"/><path d="M18 128 V96 H44 V128 M52 128 V84 H74 V128 M250 128 V90 H276 V128 M284 128 V100 H306 V128 M110 128 V40 H150 V128 M118 52 H142 M118 64 H142 M118 76 H142 M118 88 H142 M118 100 H142 M160 128 V96 H230 V128 M170 106 H220 M170 116 H220"/></svg></span><b>Sheffield</b></span></li>
          <li><span class="ind"><span class="ind-ico" aria-hidden="true"><svg viewBox="84 24 162 106" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M84 128H246"/><path d="M18 128 V96 H44 V128 M52 128 V84 H74 V128 M250 128 V90 H276 V128 M284 128 V100 H306 V128 M110 128 V84 H210 V128 M140 84 V64 H180 V84 M140 64 C140 44 180 44 180 64 M160 50 V36 M122 98 V128 M134 98 V128 M186 98 V128 M198 98 V128"/></svg></span><b>Nottingham</b></span></li>
          <li><span class="ind"><span class="ind-ico" aria-hidden="true"><svg viewBox="84 24 162 106" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M84 128H246"/><path d="M18 128 V96 H44 V128 M52 128 V84 H74 V128 M250 128 V90 H276 V128 M284 128 V100 H306 V128 M150 128 V70 H170 V128 M146 70 L160 44 L174 70 M160 44 V36 M154 86 a6 6 0 1 0 12 0 a6 6 0 1 0 -12 0 M112 128 V96 H140 V128 M180 128 V100 H214 V128"/></svg></span><b>Leicester</b></span></li>
          <li><span class="ind"><span class="ind-ico" aria-hidden="true"><svg viewBox="84 24 162 106" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M84 128H246"/><path d="M18 128 V96 H44 V128 M52 128 V84 H74 V128 M250 128 V90 H276 V128 M284 128 V100 H306 V128 M86 118 H234 M96 118 C110 40 210 40 224 118 M112 118 V80 M128 118 V63 M144 118 V54 M160 118 V51 M176 118 V54 M192 118 V63 M208 118 V80"/></svg></span><b>Newcastle</b></span></li>
          </ul>
        </div>
      </div>
    </div>
  </div>

<section id="how" class="section border-y border-line bg-surface" aria-labelledby="how-title">
  <div class="container-omh">
    <div class="hw-head">
      <p class="eyebrow"><span class="voice-mark" aria-hidden="true"><i></i><i></i><i></i></span>How it works</p>
      <h2 class="h2 mt-3" id="how-title">Live in 3 to 15 working days,<br class="hidden md:block"> <span class="hl">answering every client after that</span></h2>
      <p class="lead mt-4">Starter goes live in 3 working days, Growth in 5 to 7 and Scale in 12 to 15. The clock starts once we have your fee scales, routing rules and diary access.</p>
    </div>

    <h3 class="smallcaps mt-12 text-muted">Part 1: Setup, done for you</h3>
    <ol class="hw-setup mt-5">
${SETUP.map(setupPanel).join("\n")}
    </ol>

    <h3 class="smallcaps mt-14 text-muted">Part 2: What happens to a new client enquiry (Growth and Scale)</h3>
    <p class="h3 mt-3">From website enquiry to a call back in under a minute</p>
    <div class="hw-flow mt-6" data-lf-flow role="group" aria-label="How a new client enquiry moves from your website to your diary" data-lf-routes='["Route 1 of 3: the client books a first consultation","Route 2 of 3: the client asks for a fee earner and is put through","Route 3 of 3: not ready yet, so the client gets a follow-up"]'>
      <div class="hw-panel">
        <p class="hw-title"><span class="sr-only">Step 1: </span>A client finds you</p>
        <div class="hw-find" data-lf="n1">
          <span class="hw-disc hw-halo">${icon("user")}</span>${wire("", "hw-h")}
          <div class="hw-search"><span class="hw-field" data-mock aria-hidden="true">${icon("globe")}<i></i></span><p>On Google or your website</p></div>
        </div>
        ${wire("a1", "hw-drop")}
        <div class="hw-enquire" data-lf="n2">
          <ul class="hw-ways" aria-hidden="true"><li>${icon("clipboard")}A form</li><li>${icon("mail")}An email</li><li>${icon("phone")}A call</li></ul>${wire("", "hw-h")}
          <p class="sr-only">Step 2: </p>${ring("n2", "message", "They enquire")}<p class="sr-only">A form, an email or a call</p>
        </div>
        ${wire("a2", "hw-drop hw-drop-r")}
        ${card("n3", "inbox", `<span class="sr-only">Step 3: </span>The lead lands`, "In your case management system")}
        ${wire("a3", "hw-cross")}
      </div>
      <div class="hw-panel">
        <p class="hw-title"><span class="sr-only">Step 4: </span>Your agent rings them</p>
        <div class="hw-node" data-lf="n4">${ring("n4", "phone", "Within 60 seconds", "hw-main")}</div>
        <div class="hw-fork">${wire("sm", "hw-split")}<p><span class="sr-only">Step 5: </span>Then one of three things happens:</p></div>
        <ul class="hw-outcomes" aria-label="Step 5: the outcome">
${OUTCOMES.map(outcome).join("\n")}
        </ul>
        ${wire("mm", "hw-join")}
      </div>
      <div class="hw-panel hw-last">
        <p class="hw-title"><span class="sr-only">Step 6: </span>A summary and tags</p>
        <div class="hw-node" data-lf="n5">${ring("n5", "refresh", "Written back to your system")}${wire("", "hw-down")}</div>
        <div class="hw-record" data-mock aria-hidden="true">
          <span class="hw-who"><span class="hw-ico">${icon("user")}</span><span class="hw-lines"><i style="width:62%"></i><i style="width:40%"></i></span>${tick}</span>
          <span class="hw-tags"><b>${icon("tag")}New client</b><b>${icon("calendar")}Consultation</b><b>${icon("home")}Conveyancing</b></span>
          <span class="hw-play">${icon("phone")}${wave(24)}</span>
          <span class="hw-lines"><i style="width:100%"></i><i style="width:92%"></i><i style="width:68%"></i></span>
        </div>
      </div>
    </div>
    <p class="lf-status" aria-hidden="true" data-lf-status>Follow a lead through it. Hover or tap an outcome to trace its route.</p>
    <dl class="hw-stats mt-8">
      <div><dt class="sr-only">Answer speed</dt><dd><b>1st ring</b><span>answer speed</span></dd></div>
      <div><dt class="sr-only">New lead call time</dt><dd><b>60 sec</b><span>to call new client enquiries</span><small>(Growth and Scale)</small></dd></div>
      <div><dt class="sr-only">Hours</dt><dd><b>24/7</b><span>bank holidays included</span></dd></div>
      <div><dt class="sr-only">Legal advice given</dt><dd><b>0</b><span>legal advice given</span></dd></div>
    </dl>
  </div>
`;

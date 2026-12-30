// Every built page: no heading ends in a full stop, and the label above an h1 or h2 is the shared chip (design rule 27c).
// No button says "my", "me" or "your": "Check local visibility", "Get a free SEO audit" (client, 30 Dec 2026).
//   npm run build, start it (next start -p 3111), then: node scripts/check-headings.mjs [--base http://localhost:3111]
// Exits 1 when it finds any. Frozen -old copies, the dashboard and pages that answer 404 are left out.
// It reads the HTML the server sends, so it cannot see inside the embedded ROI calculators (public/roi-calculator, generated):
// components/voice-agents/fitRoiFrames.ts gives those the same chip, heading size and fonts.
import { readFileSync } from "node:fs";

const base = process.argv[process.argv.indexOf("--base") + 1 || 99] ?? "http://localhost:3111";
const read = (file) => JSON.parse(readFileSync(file, "utf8"));
const routes = [...new Set([
  ...Object.keys(read(".next/prerender-manifest.json").routes),
  ...Object.entries(read(".next/app-path-routes-manifest.json")).filter(([k]) => k.endsWith("/page")).map(([, v]) => v),
])].filter((p) => !/\[|^\/_|\/api\/|\.\w+$|-image|studio|dashboard|^\/(content|enquiries)|-old|home-2|design-system/.test(p));

const text = (html) => html.replace(/<svg[\s\S]*?<\/svg>/g, "").replace(/<[^>]+>/g, "").replace(/&#x27;|&#39;/g, "'").replace(/&amp;/g, "&").replace(/\s+/g, " ").trim();
const stops = {}, labels = {}, mine = {}; let pages = 0, missing = 0, headings = 0;
const add = (list, key, page) => (list[key] ??= new Set()).add(page);

const queue = [...routes];
await Promise.all(Array.from({ length: 8 }, async () => {
  for (let route; (route = queue.shift()); ) {
    const res = await fetch(base + route);
    if (res.status === 404) { missing++; continue; }
    if (!res.ok) throw new Error(`${route} answered ${res.status}`);
    pages++;
    const html = (await res.text()).replace(/<(script|style|template)\b[\s\S]*?<\/\1>/g, "").replace(/<!--[\s\S]*?-->/g, "");
    // Titles in all but the tag: a paragraph or bold line at a heading size, or a step's own bold title line.
    for (const m of html.matchAll(/<(p|span|strong)\b[^>]*class="[^"]*(?:\bh[1-4]\b|text-h[1-4]|\bblock font-display)[^"]*"[^>]*>([^<]*[^<.]\.)<\/\1>/g)) add(stops, `${m[1]} ${text(m[2])}`, route);
    for (const m of html.matchAll(/<(a|button)\b[^>]*class="[^"]*\b(?:btn|text-link|link-tap)\b[^>]*>([\s\S]*?)<\/\1>/g)) if (/\b(my|me|yours?)\b/i.test(text(m[2]))) add(mine, text(m[2]), route);
    for (const m of html.matchAll(/<(h[1-6])\b[^>]*>([\s\S]*?)<\/\1>/g)) {
      headings++;
      const words = text(m[2]);
      // "P.S." and "..." keep theirs.
      if (/\.$/.test(words) && !/(\.\.|\b[A-Z]\.[A-Z]\.)$/.test(words)) add(stops, `${m[1]} ${words}`, route);
      if (m[1] > "h2" || /^<h\d[^>]*sr-only(?!:)[^>]*>/.test(m[0]) && !/max-\w+:sr-only/.test(m[0])) continue; // a title only screen readers get has no label above it
      // Two sentences in one of our own headings (Sanity's titles are the author's).
      if (/[a-z]\. ?[A-Z]/.test(words) && /class=|hl/.test(m[0]) && !/insight-prose/.test(html)) add(stops, `${m[1]} (inside) ${words}`, route);
      // The short line right before the heading, with nothing but closing and opening tags between.
      const before = html.slice(Math.max(0, m.index - 1500), m.index).match(/<(p|span|div)\b([^>]*)>((?:(?!<\/?(?:p|div|h\d|ul|section|nav)\b)[\s\S])*)<\/\1>(?:\s|<\/?div[^>]*>)*$/);
      // Article paragraphs carry no class; an article's chip has its reading time beside it.
      if (before && /class=/.test(before[2]) && !/eyebrow|btn-(primary|secondary)/.test(before[0])) { const label = text(before[3]); if (words && label && label.length < 60 && !/^\d+ min read$/.test(label)) add(labels, `"${label}" above "${words}"`, route); }
    }
  }
}));

const show = (title, list) => { console.log(`\n${title}: ${Object.keys(list).length}`); for (const [k, v] of Object.entries(list).sort()) console.log(`  ${k}  | ${v.size > 2 ? `${v.size} pages, e.g. ${[...v][0]}` : [...v].join(" ")}`); };
show("Headings ending in a full stop", stops);
show("Labels that are not the chip", labels);
show("Buttons that say my, me or your", mine);
console.log(`\n${pages} pages, ${headings} headings (${missing} addresses answer 404 and were skipped)`);
process.exit([stops, labels, mine].some((list) => Object.keys(list).length) ? 1 : 0);

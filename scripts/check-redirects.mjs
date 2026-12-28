// Three promises about addresses (redirect sheet, 28 Dec 2026):
//   1. every redirect, with or without a final slash, lands on a live page in one step
//   2. a made-up address is a real 404
//   3. no page in the sitemap links to an address of ours that redirects or is missing
// Needs a production build being served: node scripts/check-redirects.mjs [http://localhost:3111]
import { readFileSync } from "node:fs";

const base = process.argv[2] ?? "http://localhost:3111";
const OURS = /^https?:\/\/(www\.)?onlinemarketinghelp\.co\.uk(?=\/|$)/;
const problems = [];

const get = (path) => fetch(base + path, { redirect: "manual" });
const pool = async (items, run, size = 8) => {
  const queue = [...items];
  await Promise.all(Array.from({ length: size }, async () => { while (queue.length) await run(queue.shift()); }));
};
const seen = new Map();
const status = (path) => {
  if (!seen.has(path)) seen.set(path, get(path).then(async (r) => { await r.arrayBuffer(); return { code: r.status, to: r.headers.get("location")?.replace(base, "") }; }));
  return seen.get(path);
};

const { redirects } = JSON.parse(readFileSync(".next/routes-manifest.json", "utf8"));
const rules = redirects.filter((r) => !r.internal && !/^\/:\w+\+/.test(r.source));
const sample = (s) => s.replace(/:city/g, "london").replace(/:path\*/g, "sample/old-page").replace(/:\w+[*+?]?/g, "sample");
await pool(rules.flatMap((r) => [sample(r.source), `${sample(r.source)}/`]), async (from) => {
  const first = await status(from);
  if (first.code !== 308 || !first.to) return problems.push(`redirect ${from}: answers ${first.code}`);
  const end = await status(first.to);
  if (end.code !== 200) problems.push(`redirect ${from} -> ${first.to}: answers ${end.code}`);
});

for (const path of ["/zz-not-real", "/zz-test/not-real", "/services/anything", "/case-studies/zz-not-real", "/solutions/zz-not-real"]) {
  const { code } = await status(path);
  if (code !== 404) problems.push(`made-up address ${path}: answers ${code}, not 404`);
}

const pages = [...(await (await get("/sitemap.xml")).text()).matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1].replace(OURS, "") || "/");
let links = 0;
await pool(pages, async (page) => {
  const res = await get(page);
  if (res.status !== 200) problems.push(`sitemap page ${page}: answers ${res.status}`);
  const found = new Set([...(await res.text()).matchAll(/<a\b[^>]*?\shref="([^"]+)"/g)].map((m) => m[1].replace(/&amp;/g, "&").replace(OURS, "") || "/"));
  for (const href of found) {
    const path = href.split(/[?#]/)[0];
    if (!path.startsWith("/") || path.startsWith("//")) continue;
    links += 1;
    const { code, to } = await status(path);
    if (code !== 200) problems.push(`link on ${page}: ${href} answers ${code}${to ? ` -> ${to}` : ""}`);
  }
});

console.log(problems.sort().join("\n"));
console.log(`${rules.length} redirects, ${pages.length} pages, ${links} links checked: ${problems.length} problems`);
process.exit(problems.length ? 1 : 0);

// npm run images:webp. The site shows only WebP; the PNG/JPG originals stay beside it, untouched (client, 27 Dec 2026).
// 1. Every PNG/JPG in public/ without one gets a <name>.webp.
// 2. Every /images/ picture the code names gets <name>-384.webp ... <name>-1920.webp, cut straight from the original.
//    SiteImage picks the size, so nothing is resized or compressed a second time on the server. At quality 90 they are
//    closer to the original than what the server used to send ("do not reduce any quality", client, 27 Dec 2026).
// Left out: public/email (Outlook cannot show WebP), the favicon, ai-ugc/floating (cut to size already), and public/portfolio (portfolio-shots.mjs makes those).
import fs from "node:fs";
import sharp from "sharp";

const WIDTHS = [384, 640, 750, 828, 1200, 1920]; // the same list is in components/ui/SiteImage.tsx
const files = (dir) => fs.readdirSync(dir, { recursive: true }).map((f) => `${dir}/${f.replaceAll("\\", "/")}`);
const isSize = new RegExp(`-(${WIDTHS.join("|")})\\.webp$`);
const code = ["app", "components", "lib"].flatMap(files).filter((f) => /\.tsx?$/.test(f)).map((f) => fs.readFileSync(f, "utf8")).join("\n");
// Names put together in code, `/images/clients/${slug}.webp`: everything that starts that way counts as used.
const builtNames = [...code.matchAll(/`(\/images\/[^`$]+)\$\{/g)].map((m) => m[1]);

// How close two versions of a picture are, colour included (dB, higher is closer).
const pixels = (image) => sharp(image).flatten({ background: "#888" }).raw().toBuffer();
const closeness = async (a, b) => {
  const [x, y] = [await pixels(a), await pixels(b)];
  let sum = 0;
  for (let i = 0; i < x.length; i++) sum += (x[i] - y[i]) ** 2;
  return 10 * Math.log10(65025 / (sum / x.length || 1e-9));
};
async function write(from, width, to) {
  if (fs.existsSync(to)) return 0;
  const exact = await sharp(from).rotate().resize({ width, withoutEnlargement: true }).png({ compressionLevel: 1 }).toBuffer();
  let webp = await sharp(exact).webp({ quality: 90, smartSubsample: true, effort: 6 }).toBuffer();
  // Ordinary WebP dulls thin coloured lines (dashboards, charts). Where that would be worse than the AVIF the server made
  // before 27 Dec 2026, use near-lossless: 3 to 5 times heavier, so only there (not photos: a fraction of a dB nobody can see).
  const before = await sharp(exact).avif({ quality: 55, effort: 3 }).toBuffer();
  if (width <= 1920 && !/\.jpe?g$/i.test(from) && (await closeness(exact, webp)) < (await closeness(exact, before)) - 0.3) webp = await sharp(exact).webp({ nearLossless: true, quality: 40, effort: 6 }).toBuffer();
  fs.writeFileSync(to, webp);
  return 1;
}

const jobs = [];
const all = files("public").filter((f) => !/^public\/(email|portfolio|images\/ai-ugc\/floating)\/|\/favicon\.png$/.test(f));
const originals = new Map(all.filter((f) => /\.(png|jpe?g)$/i.test(f)).map((f) => [f.replace(/\.\w+$/, ".webp"), f]));
for (const [webp, original] of originals) jobs.push(() => write(original, 3840, webp));
for (const webp of new Set([...originals.keys(), ...all.filter((f) => f.endsWith(".webp") && !isSize.test(f))])) {
  if (!webp.startsWith("public/images/") || !(code.includes(webp.slice(6)) || builtNames.some((p) => webp.startsWith("public" + p)))) continue;
  for (const width of WIDTHS) jobs.push(() => write(originals.get(webp) ?? webp, width, webp.replace(/\.webp$/, `-${width}.webp`)));
}
let made = 0;
await Promise.all(Array.from({ length: 6 }, async () => { while (jobs.length) { const n = await jobs.shift()(); made += n; } }));
console.log(`${made} WebP files made`);

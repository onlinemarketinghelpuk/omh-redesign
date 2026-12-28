// Grows each ROI calculator frame (lib/content/roi-calculator.ts) to its content: about 2,060px on
// desktop and 3,500px on mobile, against a 1400px starting height, so the lead form is never behind
// an inner scrollbar. Runs from the page scripts after hydration; an inline onload ran before it,
// changed the markup React was about to hydrate and logged a mismatch.
//
// body.offsetHeight, not scrollHeight, so the frame can shrink again. The ResizeObserver must be the
// frame's own: a parent-window one never fires for elements inside the frame.
// The calculators are generated files with a light palette built on CSS variables. In dark mode the page hands
// them a dark set of the same variables (they are same-origin, so the parent can add a style element), and
// follows the theme toggle. The files themselves stay untouched.
const DARK_CALC = `:root{--ink:#ebebeb;--muted:#acacac;--line:#363636;--warm:#000;--surface:#202020;--amber-deep:#7d5c33;--good:#ebebeb;--bad:#f4a69b;color-scheme:dark}
.src.study .grade,.planbox,.modes button.on,.segments button.on,.tip-b:hover,.tip.open .tip-b,.has-tip:hover .tip-b{color:#000}
.src.vendor .grade{background:#2b2414}.src.ours .grade{background:#292929}
input,select,textarea{background:var(--surface);color:var(--ink);border-color:var(--line)}
.panel-in{background:linear-gradient(180deg,#262626,var(--surface))}
.hero .badge{border-color:rgb(255 255 255/.15);background:rgb(255 255 255/.07);color:rgb(255 255 255/.85)}
.highlight{background:#2a2316}.cta,button.cta{color:#000}
.panel{box-shadow:0 24px 60px -34px rgba(0,0,0,.8)}`;

// Their label and headline become the site's own (design rule 27c): the chip of voice-agents.css, the h2 size, the
// site's fonts. The frame shares none of the page's CSS, so the page's @font-face rules go in with their addresses made absolute.
function siteHeading(doc: Document) {
  if (doc.getElementById("omh-site-heading")) return;
  const root = getComputedStyle(document.documentElement);
  const token = (name: string) => root.getPropertyValue(name);
  const faces = [...document.styleSheets].flatMap((sheet) => {
    try {
      return [...sheet.cssRules].filter((rule) => rule instanceof CSSFontFaceRule)
        .map((rule) => rule.cssText.replace(/url\("?([^")]+)"?\)/g, (_, url) => `url("${new URL(url, sheet.href ?? location.href)}")`));
    } catch { return []; } // another site's stylesheet may not be read
  });
  const style = doc.createElement("style");
  style.id = "omh-site-heading";
  style.textContent = `${faces.join("")}
h1,h2,h3,.badge{font-family:${token("--font-instrument")},"Helvetica Neue",Arial,sans-serif}
.hero h1{font-size:${token("--text-h2")};line-height:1.12;letter-spacing:0;font-weight:600;text-wrap:balance}
.hero .badge{gap:6px;margin-bottom:${token("--gap-label")};padding:4px 12px;border:1px solid color-mix(in srgb,var(--amber) 20%,transparent);background:color-mix(in srgb,var(--amber) 8%,transparent);line-height:1.375;letter-spacing:.12em;text-transform:uppercase}
.badge svg{display:none}
.badge::before{content:"";width:14px;height:14px;background:currentColor;mask:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 16'%3E%3Ccircle cx='8' cy='8' r='6' fill='none' stroke='%23000' stroke-width='1.5' stroke-dasharray='2 2.2'/%3E%3Ccircle cx='8' cy='8' r='2.4'/%3E%3C/svg%3E") center/contain no-repeat}`;
  doc.head.append(style);
}

function syncTheme(doc: Document) {
  const dark = document.documentElement.dataset.theme === "dark";
  let style = doc.getElementById("omh-dark-theme");
  if (dark && !style) {
    style = doc.createElement("style");
    style.id = "omh-dark-theme";
    style.textContent = DARK_CALC;
    doc.head.append(style);
  } else if (!dark && style) style.remove();
}

export function fitRoiFrames(root: ParentNode): () => void {
  const undo: (() => void)[] = [];
  const docs = new Set<Document>();
  const themeWatch = new MutationObserver(() => docs.forEach(syncTheme));
  themeWatch.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
  undo.push(() => themeWatch.disconnect());
  root.querySelectorAll<HTMLIFrameElement>("iframe[data-roi-frame]").forEach((frame) => {
    const attach = () => {
      const doc = frame.contentDocument;
      const win = frame.contentWindow as (Window & typeof globalThis) | null;
      if (!doc?.body || !win || doc.URL === "about:blank") return;
      docs.add(doc);
      siteHeading(doc);
      syncTheme(doc);
      const fit = () => (frame.style.height = doc.body.offsetHeight + "px");
      fit();
      const ro = new win.ResizeObserver(fit);
      ro.observe(doc.body);
      undo.push(() => ro.disconnect());
    };
    if (frame.contentDocument?.readyState === "complete") attach();
    frame.addEventListener("load", attach);
    undo.push(() => frame.removeEventListener("load", attach));
  });
  return () => undo.forEach((fn) => fn());
}

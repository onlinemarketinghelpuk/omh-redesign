import assert from 'node:assert/strict';

// Uses /pricing like a visitor: node scripts/check-pricing.mjs [url] [use|widths] [widths, e.g. 1440,390] (both parts and every width when left out).
// Run against an isolated Chrome started with --remote-debugging-port=9231.
const target = await (await fetch('http://localhost:9231/json/new?about:blank', { method: 'PUT' })).json();
const socket = new WebSocket(target.webSocketDebuggerUrl);
await new Promise(resolve => socket.addEventListener('open', resolve, { once: true }));
let sequence = 0;
const pending = new Map();
socket.addEventListener('message', ({ data }) => {
  const message = JSON.parse(data);
  if (pending.has(message.id)) {
    const { resolve, reject } = pending.get(message.id);
    pending.delete(message.id);
    if (message.error) reject(new Error(message.error.message));
    else resolve(message.result);
  }
});
function send(method, params = {}) {
  return new Promise((resolve, reject) => {
    const id = ++sequence;
    pending.set(id, { resolve, reject });
    socket.send(JSON.stringify({ id, method, params }));
  });
}
async function evaluate(expression) {
  const result = await send('Runtime.evaluate', { expression, returnByValue: true, awaitPromise: true });
  assert.ok(!result.exceptionDetails, JSON.stringify(result.exceptionDetails));
  return result.result.value;
}
async function waitFor(expression) {
  for (let attempt = 0; attempt < 100; attempt++) {
    if (await evaluate(expression)) return;
    await new Promise(resolve => setTimeout(resolve, 100));
  }
  throw new Error(`Timed out: ${expression}`);
}
const url = process.argv[2] || 'http://localhost:3000/pricing', part = process.argv[3];
const sizes = (process.argv[4] ?? '1904,1440,1280,1024,768,650,390,320').split(',').map(Number);
const sleep = ms => new Promise(resolve => setTimeout(resolve, ms));
const size = (width, height = 1000) => send('Emulation.setDeviceMetricsOverride', { width, height, deviceScaleFactor: 1, mobile: width < 768 });
const open = async (hash = '') => {
  await send('Page.navigate', { url: 'about:blank' });
  await send('Page.navigate', { url: url + hash });
  await waitFor('document.readyState === "complete" && !!document.querySelector(".price-panel")');
  await sleep(900);
};
const key = async (name, code) => {
  for (const type of ['keyDown', 'keyUp']) await send('Input.dispatchKeyEvent', { type, key: name, code: name, windowsVirtualKeyCode: code });
  await sleep(150);
};
// The one price list on screen.
const shown = () => evaluate('[...document.querySelectorAll(".price-panel")].filter(e => e.getClientRects().length).map(e => e.id).join()');
const panel = '[...document.querySelectorAll(".price-panel")].find(e => e.getClientRects().length)';
const click = async (selector, text) => {
  await evaluate(`[...document.querySelectorAll(${JSON.stringify(selector)})].find(e => e.getClientRects().length && e.textContent.includes(${JSON.stringify(text)})).click()`);
  await sleep(200);
};
async function visit() {
  await size(1440);
  await open();
  assert.equal(await evaluate('document.querySelectorAll(".price-panel").length'), 14);
  assert.equal(await shown(), 'wordpress');
  assert.ok(await evaluate(`${panel}.querySelector("thead").innerText.includes("£200")`));
  assert.ok(!await evaluate(`${panel}.querySelector("thead").innerText.includes("*")`));
  // Categories and services, by mouse and by keyboard.
  await click('[role=tab]', 'Search & advertising');
  assert.equal(await shown(), 'seo');
  assert.equal(await evaluate('location.hash'), '#seo');
  await click('[role=tab]', 'Amazon PPC');
  assert.equal(await shown(), 'amazon-ppc');
  await evaluate('document.querySelector("#tab-search").focus()');
  await key('ArrowRight', 39);
  assert.equal(await shown(), 'smm');
  assert.equal(await evaluate('document.activeElement.id'), 'tab-social');
  await evaluate('document.querySelector("[role=tab][aria-controls=smm]").focus()');
  await key('ArrowDown', 40);
  assert.equal(await shown(), 'facebook');
  // One package is always chosen, from its card at the head of its column; the closing card names it.
  const chosen = () => evaluate(`[...${panel}.querySelectorAll(".price-card:has([aria-pressed=true])")].map(e => e.dataset.package).join() + " " + ${panel}.querySelector("[aria-live]").innerText`);
  await click('[role=tab]', 'Search & advertising');
  assert.equal(await chosen(), '1 SEO Shoot');
  await click('.price-card button', 'SEO Tree');
  assert.equal(await chosen(), '3 SEO Tree');
  await click('[role=tab]', 'Ecommerce SEO');
  assert.equal(await chosen(), '1 SEO Shoot');
  // One badge per service with packages, always on the second one (client, 28 Dec 2026).
  assert.deepEqual(await evaluate('Object.fromEntries([...document.querySelectorAll(".price-panel")].map(p => [p.id, [...p.querySelectorAll(".price-card")].flatMap(e => [...e.querySelectorAll(":scope > span")].map(b => e.dataset.package + " " + b.textContent)).join()]))'), {
    wordpress: '1 Recommended', Shopify: '1 Recommended', maintenence: '1 Recommended', 'website-designs': '',
    seo: '1 Recommended', 'ecommerce-seo': '1 Most UK stores choose this', 'local-seo': '1 Recommended', ppc: '1 Recommended', 'amazon-ppc': '1 Recommended',
    smm: '1 Recommended', facebook: '1 Recommended', instagram: '1 Recommended', smp: '1 Recommended',
    'ai-voice-agents': '1 Where most clients start',
  });
  // No fixed price, and the voice plans.
  await click('[role=tab]', 'Websites & maintenance');
  await click('[role=tab]', 'Website Designs');
  assert.ok(await evaluate(`${panel}.innerText.includes("Request a quote") && !${panel}.querySelector("table")`));
  await click('[role=tab]', 'AI services');
  for (const text of ['£249 a month', '£449', 'a month + VAT, billed monthly', 'Then 60p a minute past your allowance.', 'Where most clients should start.', 'Up to three enquiry routes', 'Writing into a CRM', 'Each extra one is £495 setup'])
    assert.ok(await evaluate(`${panel}.parentElement.innerText.includes(${JSON.stringify(text)})`), text);
  assert.equal(await evaluate(`[...${panel}.querySelectorAll(".price-card a")].filter(e => e.textContent.includes("Book a 30-minute demo")).length`), 3);
  // Links to one price list, to a category, and from the page itself.
  await open('#ppc');
  assert.equal(await shown(), 'ppc');
  assert.ok(await evaluate('Math.abs(document.querySelector("#tab-search").getBoundingClientRect().top) < 200'), 'deep link scrolls to the window');
  await open('#social');
  assert.equal(await shown(), 'smm');
  await evaluate('location.hash = "local-seo"');
  await sleep(300);
  assert.equal(await shown(), 'local-seo');
  console.log('PASS use: tabs, arrow keys, choosing a package, one badge per service, custom quote, voice plans, deep links.');
}
async function widths() {
  const ids = ['wordpress', 'Shopify', 'maintenence', 'website-designs', 'seo', 'ecommerce-seo', 'local-seo', 'ppc', 'amazon-ppc', 'smm', 'facebook', 'instagram', 'smp', 'ai-voice-agents'];
  for (const width of sizes) {
    await size(width);
    await open();
    for (const id of ids) {
      if (!await evaluate(`!!document.getElementById(${JSON.stringify(id)})`)) continue;
      await evaluate(`location.hash = ${JSON.stringify(id)}`);
      await waitFor(`!document.getElementById(${JSON.stringify(id)}).hidden`);
      // Nothing is folded away (client, 28 Dec 2026: "you have removed most of the real content").
      assert.equal(await evaluate(`${panel}.querySelectorAll("[hidden], details:not([open]), [aria-expanded=false]").length + [...${panel}.querySelectorAll("tbody th")].filter(e => !e.getClientRects().length).length`), 0, `Content folded away: ${id} at ${width}px`);
      await sleep(120);
      const at = `${id} at ${width}px`;
      assert.ok(await evaluate(`document.documentElement.scrollWidth <= ${width}`), `Page overflow: ${at}`);
      assert.deepEqual(await evaluate(`[...document.querySelectorAll("main section:nth-of-type(2) *")].filter(e => e.getClientRects().length && e.tagName !== "SELECT" && [...e.childNodes].some(n => n.nodeType === 3 && n.textContent.trim()) && e.scrollWidth > e.clientWidth + 1 && getComputedStyle(e).display !== "inline" && !/sr-only/.test(e.className.baseVal ?? e.className)).map(e => e.tagName + " " + e.textContent.slice(0, 40))`), [], `Text wider than its box: ${at}`);
      assert.deepEqual(await evaluate('[...document.querySelectorAll("main section:nth-of-type(2) *")].filter(e => e.getClientRects().length && !e.closest(".sr-only") && [...e.childNodes].some(n => n.nodeType === 3 && n.textContent.trim()) && parseFloat(getComputedStyle(e).fontSize) < 16).map(e => e.textContent.trim())'), [], `Text below 16px: ${at}`);
      assert.deepEqual(await evaluate(`[...document.querySelectorAll("main section:nth-of-type(2) :is(button, select, summary, a)")].filter(e => e.getClientRects().length && e.getBoundingClientRect().height < 43.5 && !/tap-target|after:inset-0/.test(e.className)).map(e => e.textContent)`), [], `Small tap target: ${at}`);
      // The strip over the recommended card keeps clear of what is above it.
      const clear = await evaluate(`(() => { const p = ${panel}, best = p.querySelector("div.price-best, th.price-best"), strip = best?.querySelector(".price-badge"); if (!strip?.getClientRects().length) return 99; const above = ${width} < 768 ? best.previousElementSibling : p.parentElement.querySelector(".ugc-glow").lastElementChild; return Math.round(strip.getBoundingClientRect().top - above.getBoundingClientRect().bottom); })()`);
      assert.ok(clear >= 6, `Badge strip ${clear}px from what is above it: ${at}`);
      const room = await evaluate(`(() => { const strip = [...${panel}.querySelectorAll(".price-best .price-badge, td.price-best > span")].find(e => e.getClientRects().length); if (!strip) return 99; const words = document.createRange(); words.selectNodeContents(strip.firstElementChild.lastChild); const all = [...words.getClientRects(), ...strip.querySelector("svg").getClientRects()], box = strip.getBoundingClientRect(); return Math.round(Math.min(...all.flatMap(r => [r.left - box.left, box.right - r.right, r.top - box.top + 3, box.bottom - r.bottom + 3]))); })()`);
      assert.ok(room >= 6, `Badge words ${room}px from the edge of the strip: ${at}`);
      // Every feature is on screen once (client, 28 Dec 2026: "one thing is placed multiple times").
      assert.deepEqual(await evaluate(`(() => { const own = e => [...e.childNodes].filter(n => n.nodeType === 3).map(n => n.textContent).join("").replace(/:\\s*$/, "").trim(), all = [...${panel}.querySelectorAll("*")].filter(e => e.getClientRects().length && !e.closest(".sr-only")).map(own).filter(Boolean); return [...new Set([...${panel}.querySelectorAll("tbody th, li > span:last-child")].filter(e => e.getClientRects().length).map(own))].filter(label => label && all.filter(text => text === label).length > 1); })()`), [], `Said twice: ${at}`);
    }
  }
  // On a phone a pressed plan stays under the finger while the one above it closes, and the package buttons switch the list.
  await size(390);
  await send('Page.bringToFront'); // a tab hidden behind another test's does not run its scroll handlers, and then jumps 71px
  await open('#ai-voice-agents');
  const moved = await evaluate(`(async () => { const card = ${panel}.querySelectorAll(".price-card")[2], wait = () => new Promise(r => setTimeout(r, 500)); card.scrollIntoView({ block: "center", behavior: "instant" }); await wait(); const top = card.getBoundingClientRect().top; card.querySelector("h3 button").click(); await wait(); return Math.round(card.getBoundingClientRect().top - top); })()`);
  assert.ok(Math.abs(moved) < 8, `the pressed card moved ${moved}px`);
  await open('#seo');
  const lines = () => evaluate(`new Set([...${panel}.querySelectorAll("th.price-card")].map(e => Math.round(e.getBoundingClientRect().top))).size`);
  assert.equal(await lines(), 2, 'four packages sit on two lines');
  const hours = () => evaluate(`[...${panel}.querySelectorAll("tbody tr")].find(e => e.textContent.includes("Included Hours")).innerText.split("\\n").pop().trim()`);
  assert.match(await hours(), /30 hours$/);
  await click('.price-card button', 'Tree');
  assert.match(await hours(), /75 hours$/);
  await click('[role=tab]', 'Our Local SEO Packages');
  assert.equal(await shown(), 'local-seo');
  await sleep(700); // the cards slide in one after another
  assert.equal(await lines(), 1);
  console.log(`PASS widths ${sizes}: every price list, nothing folded away or said twice, no overflow, no small text or tap targets, phone switcher.`);
}
try {
  await send('Page.enable');
  await send('Page.bringToFront');
  if (part !== 'widths') await visit();
  if (part !== 'use') await widths();
} finally {
  await send('Page.close');
  socket.close();
}

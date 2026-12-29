"use client";

import { useEffect, useRef, useState, type CSSProperties, type KeyboardEvent, type MouseEvent, type PointerEvent, type ReactNode } from "react";
import { flushSync } from "react-dom";
import { BadgeCheck, Bot, Check, ChevronDown, FileText, MessageCircleHeart, MessagesSquare, Minus, MonitorSmartphone, PoundSterling, Search } from "lucide-react";
import { Button, TextLink } from "@/components/ui/Button";
import { Heading } from "@/components/ui/Heading";
import Image from "@/components/ui/SiteImage";
import { priceList, type PriceTable } from "@/lib/content/price-list";
import type { mainPagePricing } from "@/lib/content/voice-pricing";

/* /pricing, one price list at a time (client, 28 Dec 2026, after their pricing-page samples): category cards, a black panel
   with that category's services, and the package cards laid over its lower edge. Each card is the head of its own column in
   the comparison, so a feature is on the page once: cards with facts, a table and a popup said it three times ("one thing is
   placed multiple times"). Every feature, plan line and note is on show: behind "Show all" and closed accordions the client
   read them as removed. One package is always chosen (`pick`): its column, on phones the only list, and the closing card.
   Bars under figures were turned down. All panels are in the HTML (hidden), so search engines read every price. */

const groups = [
  { id: "websites", icon: MonitorSmartphone, title: "Websites & maintenance", description: "Build a website, launch a store or look after the site you have.", services: ["wordpress", "Shopify", "maintenence", "website-designs"] },
  { id: "search", icon: Search, title: "Search & advertising", description: "Reach people searching for your business, locally and beyond.", services: ["seo", "ecommerce-seo", "local-seo", "ppc", "amazon-ppc"] },
  { id: "social", icon: MessageCircleHeart, title: "Social media", description: "Compare ongoing content management with paid social campaigns.", services: ["smm", "facebook", "instagram", "smp"] },
  { id: "ai", icon: Bot, title: "AI services", description: "An AI voice agent that answers every call, books appointments and follows up, set up and managed for you.", services: ["ai-voice-agents"] },
];

/** Every service has one badge, on its second package (client, 28 Dec 2026). These two are what the site already says: the
    voice plans' own badge, and "Most UK stores choose our SEO Shoot package" on /ecommerce-seo-services. "Most popular" is a
    claim about sales, so only once the client confirms it. */
const BADGES: Record<string, string> = { "ai-voice-agents": "Where most clients start", "ecommerce-seo": "Most UK stores choose this" };
const badgeOf = ({ id }: PriceTable) => BADGES[id] ?? "Recommended";
/** Over one of four narrow columns this badge needs two lines, below 1360px. */
const twoLines = (table: PriceTable) => table.tiers.length > 3 && badgeOf(table).length > 15;

/** The packages are named after a growing tree, so their mark is one that grows: acorn, shoot, sapling, tree.
    The voice plans are three sizes: bars filling up. */
function Mark({ table, index }: { table: PriceTable; index: number }) {
  if (table.id === "ai-voice-agents")
    return (
      <svg viewBox="0 0 24 24" className="size-6" fill="currentColor" aria-hidden>
        {[0, 1, 2].map((bar) => <rect key={bar} x={3.5 + bar * 6.5} y={14 - bar * 5} width="4" height={6 + bar * 5} rx="1.2" opacity={bar > index ? 0.3 : 1} />)}
      </svg>
    );
  return (
    <svg viewBox="0 0 24 24" className="size-6" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      {[
        <path key="seed" d="M12 5.5V3M4.8 11c0-3.4 3-5.5 7.2-5.5s7.2 2.1 7.2 5.5c0 .6-.4 1-1 1H5.8c-.6 0-1-.4-1-1ZM6.5 12c.2 4.3 2.4 7.3 5.5 9 3.1-1.7 5.3-4.7 5.5-9" />,
        <path key="shoot" d="M4 20.5h16M12 20.5v-9M12 14c0-3.4-2.3-5.6-6.4-5.6 0 3.6 2.3 5.6 6.4 5.6ZM12 11.5c0-3.4 2.3-5.6 6.4-5.6 0 3.6-2.3 5.6-6.4 5.6Z" />,
        <path key="sapling" d="M4 20.5h16M12 20.5V6.5M12 17.5c-.2-2.6-2.1-4.1-5.5-4.1 0 2.7 2.1 4.1 5.5 4.1ZM12 15.5c.2-2.6 2.1-4.1 5.5-4.1 0 2.7-2.1 4.1-5.5 4.1ZM12 11c-.2-2.3-1.8-3.6-4.8-3.6 0 2.4 1.8 3.6 4.8 3.6ZM12 9c.2-2.3 1.8-3.6 4.8-3.6 0 2.4-1.8 3.6-4.8 3.6ZM12 6.5c-1.1-1.2-1.1-2.6 0-4 1.1 1.4 1.1 2.8 0 4Z" />,
        <path key="tree" d="M4 20.5h16M12 20.5v-9M12 16.5l2.8-2.5M7.8 14.5a4 4 0 0 1-1.3-7.8 5.7 5.7 0 0 1 11 0 4 4 0 0 1-1.3 7.8Z" />,
      ][index]}
    </svg>
  );
}

const DESIGNS = ["ecommerce/1-home-comfort-living", "fitness/1-ironclad-strength-sheffield", "real-estate/1-ashcombe-and-vane-chelsea-london"];

type Voice = Pick<typeof mainPagePricing, "plans" | "notes">;

/** The voice plans in the price list's shape: same prices and words as their cards on /ai-voice-agents. */
const voiceTable = ({ plans }: Voice): PriceTable => ({
  id: "ai-voice-agents",
  title: "AI Voice Agents",
  tiers: plans.map((p) => p.name),
  rows: [
    { label: "Included", values: plans.map((p) => `${p.minutes} a month`) },
    { label: "Setup", values: plans.map((p) => `${p.setup} one-off fee`) },
    { label: "Live in", values: plans.map((p) => p.delivery.replace("Live in ", "")) },
    { label: "Pricing", values: plans.map((p) => `£${p.price}`) },
  ],
  notes: [],
});

const pricesOf = (table: PriceTable) => table.rows.find((row) => row.label.startsWith("Pricing"))?.values as string[] | undefined;

const offerOf = (table: PriceTable) => {
  const prices = pricesOf(table);
  return prices ? ["Starting from", prices[0]] : ["Bespoke pricing", "Custom quote"];
};

/** "Seed" for "Seed Social Media Marketing", where the service is named right above. */
const shortName = (tier: string) => tier.match(/Seed|Shoot|Sapling|Tree/)?.[0] ?? tier;

/** Notes that change what someone pays are "Pricing notes"; the rest are "Package details & terms". */
const COST_NOTE = /^\*|advertising spend|cost of Shopify|minimum (3|three)/i;

function arrowKeys(event: KeyboardEvent<HTMLElement>) {
  const step = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[event.key];
  const tabs = [...event.currentTarget.querySelectorAll<HTMLElement>("[role=tab]")];
  const at = tabs.indexOf(document.activeElement as HTMLElement);
  if (!step || at < 0) return;
  event.preventDefault();
  const next = tabs[(at + step + tabs.length) % tabs.length];
  next.focus();
  next.click();
}

export function PricingExplorer({ voice }: { voice: Voice }) {
  const [service, setService] = useState("wordpress");
  const [pick, setPick] = useState(1);
  const frame = useRef<HTMLDivElement>(null);
  const tables = [...priceList.tables, voiceTable(voice)];
  const tableOf = (id: string) => tables.find((table) => table.id === id)!;

  const show = (id: string) => {
    setService(id);
    setPick(1);
  };
  const open = (id: string) => {
    show(id);
    window.history.replaceState(null, "", `#${id}`); // a price list can be linked to
  };
  // /pricing#seo opens that price list; #search opens the first one in its category.
  useEffect(() => {
    const openLinked = () => {
      const hash = window.location.hash.slice(1);
      const group = groups.find(({ id, services }) => id === hash || services.includes(hash));
      if (!group) return;
      show(group.id === hash ? group.services[0] : hash);
      frame.current?.scrollIntoView({ block: "start", behavior: "instant" });
    };
    openLinked();
    window.addEventListener("hashchange", openLinked);
    return () => window.removeEventListener("hashchange", openLinked);
  }, []);

  return (
    <section className="bg-warm" suppressHydrationWarning>
      <div ref={frame} className="container-omh section-md scroll-mt-20 lg:scroll-mt-24">
        <div role="tablist" aria-label="Pricing categories" onKeyDown={arrowKeys} className="grid grid-cols-2 gap-3 md:grid-cols-4 xl:gap-4">
          {groups.map(({ id, icon: Icon, title, description, services }) => {
            const on = services.includes(service);
            return (
              <button
                key={id}
                type="button"
                role="tab"
                id={`tab-${id}`}
                aria-controls={`category-${id}`}
                aria-selected={on}
                tabIndex={on ? 0 : -1}
                onClick={() => open(services[0])}
                className={`group/tab relative flex cursor-pointer flex-col rounded-card border p-3 text-left transition duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber xl:p-5 ${
                  on
                    ? "border-inverse bg-inverse text-oninverse dark:border-amber md:after:absolute md:after:-bottom-2 md:after:left-8 md:after:size-4 md:after:rotate-45 md:after:bg-inverse dark:md:after:border-r dark:md:after:border-b dark:md:after:border-amber"
                    : "border-line bg-surface text-ink hover:-translate-y-0.5 hover:border-amber hover:shadow-[0_18px_36px_-26px_rgb(0_0_0/0.5)]"
                }`}
              >
                <span className="flex items-center justify-between gap-2">
                  <span className={`grid size-10 shrink-0 place-items-center rounded-button transition-colors xl:size-11 ${on ? "bg-amber text-white" : "bg-amber/10 text-amber-deep group-hover/tab:bg-amber group-hover/tab:text-white dark:text-ink"}`}>
                    <Icon className="size-5" aria-hidden />
                  </span>
                  <span className={`text-base leading-snug max-[359px]:hidden ${on ? "text-oninverse/75" : "text-muted"}`}>{services.length} {services.length > 1 ? "services" : "service"}</span>
                </span>
                <span className="mt-3 font-sans text-base font-semibold leading-snug xl:text-body">{title}</span>
                <span className={`mt-1.5 text-base leading-snug max-xl:hidden ${on ? "text-oninverse/75" : "text-ink/70"}`}>{description}</span>
              </button>
            );
          })}
        </div>

        {groups.map((group) => {
          const current = tableOf(group.services.includes(service) ? service : group.services[0]);
          const several = group.services.length > 1;
          const [offer, price] = offerOf(current);
          return (
            <div key={group.id} role="tabpanel" id={`category-${group.id}`} aria-labelledby={`tab-${group.id}`} hidden={!group.services.includes(service)}>
              <p className="mt-4 text-body text-ink/75 xl:hidden">{group.description}</p>
              <div onPointerMove={light} className={`ugc-glow mt-4 rounded-card bg-inverse px-4 pt-5 pb-24 text-oninverse md:px-6 md:pt-7 xl:mt-5 xl:px-10 xl:pt-9 dark:outline dark:outline-line ${twoLines(current) ? "md:pb-52 min-[85rem]:pb-46" : "md:pb-46"}`} style={{ "--from-x": "100%" } as CSSProperties}>
                {several && (
                  <>
                    <p className="font-sans text-h4 font-semibold">Find your service</p>
                    <p className="mt-1.5 text-base text-oninverse/75">Open a service to compare packages. Prices, contract lengths and extra costs are listed together.</p>
                    <div
                      role="tablist"
                      aria-label={group.title}
                      onKeyDown={arrowKeys}
                      className={`mt-4 grid gap-2 md:mt-5 md:gap-3 ${group.services.length > 4 ? "md:grid-cols-3 lg:grid-cols-5" : "md:grid-cols-2 lg:grid-cols-4"}`}
                    >
                      {group.services.map((id) => {
                        const on = id === current.id;
                        const [label, amount] = offerOf(tableOf(id));
                        return (
                          <button
                            key={id}
                            type="button"
                            role="tab"
                            aria-controls={id}
                            aria-selected={on}
                            tabIndex={on ? 0 : -1}
                            onClick={() => open(id)}
                            className={`flex cursor-pointer flex-col justify-between gap-1 rounded-button border px-4 py-3 text-left md:gap-3 md:py-4 transition duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-oninverse ${
                              on ? "border-amber bg-amber text-white" : "border-oninverse/15 bg-oninverse/[0.07] hover:-translate-y-0.5 hover:border-oninverse/50 hover:bg-oninverse/[0.12]"
                            }`}
                          >
                            <span className="font-sans text-base font-semibold leading-snug xl:text-body xl:leading-snug">{tableOf(id).title}</span>
                            <span className="flex flex-wrap items-baseline justify-between gap-x-2 text-base leading-snug">
                              <span className={on ? "" : "text-oninverse/75"}>{label}</span>
                              <span className="font-semibold tabular-nums">{amount}</span>
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </>
                )}
                {/* The h2 of each price list is in its own panel, for the services that are not on screen too. Its name is not
                    set large again here: the chosen service is right above. */}
                {!several && (
                  <>
                    <div className="flex flex-wrap items-baseline justify-between gap-x-8 gap-y-1">
                      <p aria-hidden className="font-sans text-h3 font-semibold xl:text-h2">{current.title}</p>
                      <p className="text-body text-oninverse/75">{offer} <strong className="font-semibold text-oninverse">{price} a month</strong></p>
                    </div>
                    <p className="mt-3 max-w-4xl text-body text-oninverse/75">
                      Three plans, billed monthly, no minimum contract. Every plan includes a managed agent, a British voice, a summary of every call and a monthly report. Prices exclude VAT.
                    </p>
                  </>
                )}
              </div>
              {group.services.map((id) => (
                <PriceListPanel key={id} table={tableOf(id)} shown={id === current.id} pick={id === service ? pick : 1} setPick={setPick} voice={id === "ai-voice-agents" ? voice : undefined} />
              ))}
            </div>
          );
        })}
      </div>
    </section>
  );
}

/** The black panel is lit where the mouse is (.ugc-glow in globals.css). */
function light(event: PointerEvent<HTMLElement>) {
  if (event.pointerType !== "mouse") return;
  const box = event.currentTarget.getBoundingClientRect();
  event.currentTarget.style.setProperty("--mx", `${event.clientX - box.left}px`);
  event.currentTarget.style.setProperty("--my", `${event.clientY - box.top}px`);
}

type Picking = { pick: number; setPick: (index: number) => void };

function PriceListPanel({ table, shown, pick, setPick, voice }: Picking & { table: PriceTable; shown: boolean; voice?: Voice }) {
  const prices = pricesOf(table);
  const four = table.tiers.length === 4; // on phones: two lines of two buttons (client, 28 Dec 2026)
  const rows = table.rows.filter((row) => !row.label.startsWith("Pricing"));
  const costNotes = table.notes.filter((note) => COST_NOTE.test(note));
  const terms = table.notes.filter((note) => !COST_NOTE.test(note));

  return (
    <div role="tabpanel" id={table.id} aria-label={table.title} hidden={!shown} className="price-panel">
      <Heading size="h3" title={table.title} className="sr-only" />

      {!prices && (
        <div className="relative -mt-18 px-3 md:-mt-32 md:px-6 xl:px-10">
          <div className="grid items-center gap-8 rounded-card border border-line bg-surface p-5 shadow-[0_24px_50px_-34px_rgb(0_0_0/0.55)] md:p-8 lg:grid-cols-2">
            <div>
              <p className="text-body text-muted">A design tailored to your project</p>
              <h3 className="mt-2 font-sans text-h3 font-semibold">Let’s scope your website design</h3>
              <p className="mt-3 text-body text-ink/75">There is no fixed package price for this service. Share your requirements and we’ll help you choose a design and prepare a quote.</p>
              <TextLink href="/website-designs" className="mt-4 dark:text-ink">Browse website designs</TextLink>
            </div>
            <div className="grid grid-cols-3 items-center gap-3" aria-hidden>
              {DESIGNS.map((name, index) => (
                <Image key={name} unoptimized src={`/portfolio/${name}-thumb.webp`} alt="" width={760} height={475} className={`h-auto w-full rounded-media border border-line ${index === 1 ? "scale-110 shadow-[0_18px_36px_-20px_rgb(0_0_0/0.6)]" : ""}`} />
              ))}
            </div>
          </div>
        </div>
      )}

      {voice && prices && (
        <div className="relative -mt-18 grid gap-3 px-3 md:-mt-32 md:grid-cols-3 md:px-6 xl:gap-4 xl:px-10">
          {voice.plans.map((plan, index) => (
            <PlanCard key={plan.id} table={table} plan={plan} index={index} price={prices[index]} rows={rows} on={index === pick} onPick={() => setPick(index)} />
          ))}
        </div>
      )}

      {/* From 768px each package is a card that runs on down its own column. On phones the cards are a row of buttons that stays
          in view, with the chosen package's whole list under it: four columns of values were too narrow to read. */}
      {!voice && prices && (
        <div className="relative -mt-18 px-3 md:-mt-32 md:px-6 xl:px-10">
          <div className="max-md:overflow-clip max-md:rounded-card max-md:border max-md:border-line max-md:bg-surface max-md:shadow-[0_24px_50px_-34px_rgb(0_0_0/0.55)] md:-mx-3">
            <table className="price-table w-full table-fixed border-spacing-x-3 border-spacing-y-0 text-left md:border-separate" style={{ "--per-line": four ? 2 : table.tiers.length } as CSSProperties}>
              <caption className="sr-only">{table.title}: prices and included features</caption>
              <thead className="max-md:sticky max-md:top-17 max-md:z-10 max-md:border-b max-md:border-line">
                <tr>
                  <td className="w-[24%] max-md:hidden" />
                  {table.tiers.map((tier, index) => {
                    const on = index === pick;
                    return (
                      <th
                        key={tier}
                        scope="col"
                        data-package={index}
                        style={{ "--i": index } as CSSProperties}
                        className={`price-card relative p-0 align-bottom font-sans font-semibold transition-colors duration-300 max-md:text-center md:sticky md:top-2 ${index === 1 ? `price-best md:z-20 ${twoLines(table) ? "md:[--band-h:3.25rem] min-[85rem]:[--band-h:2.25rem]" : ""}` : "md:z-10"} md:rounded-t-card md:border md:border-b-0 ${
                          on ? "border-amber bg-amber text-white" : "border-line bg-surface text-ink hover:md:border-amber"
                        }`}
                      >
                        {index === 1 && <Badge className={`price-badge max-md:hidden ${four ? "md:max-lg:[&_svg]:hidden" : ""} ${twoLines(table) ? "lg:max-[85rem]:px-4" : ""}`}>{badgeOf(table)}</Badge>}
                        <button type="button" aria-pressed={on} onClick={() => setPick(index)} className={`block w-full cursor-pointer px-0.5 py-3.5 focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-current md:p-3 md:text-left lg:p-4 xl:p-5 ${four ? "max-md:grid max-md:grid-cols-[auto_1fr] max-md:items-center max-md:gap-x-3 max-md:px-4 max-md:text-left" : ""}`}>
                          <span className={`flex items-center justify-between ${four ? "max-md:row-span-2" : "max-md:mb-1.5 max-md:justify-center"}`}>
                            <span className={`grid place-items-center rounded-button md:size-11 ${on ? "md:bg-white/15" : "text-amber-deep md:bg-amber/10 dark:text-ink"}`}><Mark table={table} index={index} /></span>
                            <Radio on={on} />
                          </span>
                          <span className="block text-base leading-snug md:mt-4 lg:hidden">{shortName(tier)}</span>
                          <span className="mt-4 block text-base leading-snug max-lg:hidden xl:text-body xl:leading-snug">{tier}</span>
                          <span className="mt-0.5 block text-lg leading-tight tabular-nums min-[360px]:text-xl md:mt-1.5 md:leading-none lg:text-h3 lg:leading-none xl:text-h2 xl:leading-none">{prices[index]}</span>
                        </button>
                      </th>
                    );
                  })}
                </tr>
              </thead>
              <tbody className="md:hidden">
                {pick === 1 && <tr><td className="price-best bg-(--band)"><Badge className="px-4 py-2">{badgeOf(table)}</Badge></td></tr>}
                <tr>
                  <td className="px-4 py-3.5 font-sans text-body font-semibold leading-snug text-ink">
                    {table.tiers[pick]}
                  </td>
                </tr>
              </tbody>
              <tbody>
                {rows.map((row) => (
                  <tr key={row.label} className="group/row max-md:border-t max-md:border-line">
                    <th scope="row" className="py-2.5 pl-4 text-base font-normal leading-snug text-ink transition-colors md:border-t md:border-line md:pr-2 md:pl-0 md:font-medium lg:text-body lg:leading-snug md:group-hover/row:text-amber-deep dark:md:group-hover/row:text-ink">{row.label}</th>
                    {row.values.map((value, column) => (
                      <td
                        key={column}
                        className={`${column === 1 ? "price-best" : ""} py-2.5 pr-4 text-base leading-snug tabular-nums transition-colors md:border-x md:px-3 lg:px-4 lg:text-body lg:leading-snug xl:px-5 ${
                          column === pick ? "font-semibold text-ink md:border-amber md:bg-amber/[0.09] md:shadow-[inset_0_1px_0_var(--rule)] md:[--rule:rgb(var(--accent-rgb)/0.25)] dark:md:bg-amber/20" : "text-ink/80 max-md:hidden md:border-line md:bg-surface md:shadow-[inset_0_1px_0_var(--color-line)]"
                        }`}
                      >
                        {typeof value === "boolean" ? <Tick on={value} strong={column === pick} /> : value}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
              {/* The rounded lower edge of each card. */}
              <tfoot aria-hidden className="max-md:hidden">
                <tr>
                  <td />
                  {table.tiers.map((tier, index) => <td key={tier} className={`${index === 1 ? "price-best" : ""} h-4 rounded-b-card border border-t-0 transition-colors ${index === pick ? "border-amber bg-amber/[0.09] dark:bg-amber/20" : "border-line bg-surface"}`} />)}
                </tr>
              </tfoot>
            </table>
          </div>
        </div>
      )}

      <div className={`mt-8 grid gap-4 lg:mt-10 xl:gap-5 ${costNotes.length && terms.length ? "lg:grid-cols-[2fr_3fr]" : ""}`}>
        {voice && (
          <Card icon={PoundSterling} title="Pricing notes">
            <dl className="grid gap-x-10 gap-y-4 md:grid-cols-2">
              {voice.notes.map(([name, text]) => (
                <div key={name}>
                  <dt className="text-base font-semibold text-ink">{name}</dt>
                  <dd className="mt-0.5 text-base leading-relaxed text-ink/75">{text}</dd>
                </div>
              ))}
            </dl>
          </Card>
        )}
        {costNotes.length > 0 && (
          <Card icon={PoundSterling} title="Pricing notes">
            <div className="space-y-2.5">{costNotes.map((note) => <p key={note} className="text-base leading-relaxed text-ink/75">{note}</p>)}</div>
          </Card>
        )}
        {terms.length > 0 && (
          <details open className="group rounded-card border border-line bg-surface">
            <summary className="flex cursor-pointer list-none items-center gap-3 rounded-card p-5 font-sans text-body font-semibold text-ink focus-visible:outline-2 focus-visible:outline-amber md:p-6 [&::-webkit-details-marker]:hidden">
              <Tile icon={FileText} />
              <span className="flex-1">Package details & terms</span>
              <ChevronDown className="size-5 shrink-0 transition-transform group-open:rotate-180 motion-reduce:transition-none" aria-hidden />
            </summary>
            <ul className="-mt-1 list-disc space-y-2.5 pr-5 pb-5 pl-10 text-base leading-relaxed text-ink/75 md:pr-6 md:pb-6 md:pl-11">
              {terms.map((note) => <li key={note} className={note.endsWith(":") ? "-ml-5 list-none font-semibold text-ink" : ""}>{note}</li>)}
            </ul>
          </details>
        )}
      </div>

      <div className="mt-4 flex items-center justify-between gap-x-8 gap-y-5 rounded-card border border-amber/40 bg-amber/[0.07] p-5 max-lg:flex-col max-lg:items-stretch md:p-6 xl:mt-5">
        <div className="flex items-center gap-4">
          <span className="grid size-12 shrink-0 place-items-center rounded-button bg-amber text-white">{prices ? <Mark table={table} index={pick} /> : <MessagesSquare className="size-6" aria-hidden />}</span>
          <div>
            {prices && !voice && <p className="font-sans text-body font-semibold text-ink" aria-live="polite">{table.tiers[pick]}</p>}
            <p className="text-body leading-snug text-ink/75">{voice ? "See what it sounds like before choosing a plan." : "Discuss your requirements before choosing a package."}</p>
          </div>
        </div>
        <Button href={voice ? "/ai-voice-agents" : "/book-a-consultation"} className="shrink-0" data-event="pricing_service_enquiry" data-service={table.id} data-plan={prices ? table.tiers[pick] : table.title}>
          {voice ? "See AI voice agents" : prices ? "Discuss this service" : "Request a quote"}
        </Button>
      </div>
    </div>
  );
}

/** A voice plan, with everything it does. Press anywhere to choose it; on phones only the chosen one is open. */
function PlanCard({ table, plan, index, price, rows, on, onPick }: {
  table: PriceTable; plan: Voice["plans"][number]; index: number; price: string; rows: PriceTable["rows"]; on: boolean; onPick: () => void;
}) {
  const quiet = on ? "text-white/85" : "text-ink/75";
  // On phones the open card above closes as this one opens; keep the pressed card where the finger is.
  const choose = ({ currentTarget }: MouseEvent<HTMLElement>) => {
    const top = currentTarget.getBoundingClientRect().top;
    flushSync(onPick);
    window.scrollBy({ top: currentTarget.getBoundingClientRect().top - top, behavior: "instant" });
  };
  return (
    <div
      data-package={index}
      style={{ "--i": index } as CSSProperties}
      className={`price-card relative flex flex-col rounded-card border p-4 transition duration-300 xl:p-6 ${index === 1 ? "price-best max-md:mt-10" : ""} ${
        on ? "border-amber bg-amber text-white shadow-[0_30px_60px_-30px_rgb(var(--accent-rgb)/0.9)]" : "border-line bg-surface text-ink shadow-[0_24px_50px_-34px_rgb(0_0_0/0.55)] hover:border-amber"
      }`}
    >
      {index === 1 && <Badge className="price-badge">{badgeOf(table)}</Badge>}
      <div className="price-card__top">
        <span className={`grid size-11 place-items-center rounded-button [grid-area:icon] ${on ? "bg-white/15" : "bg-amber/10 text-amber-deep dark:text-ink"}`}><Mark table={table} index={index} /></span>
        <span className="justify-self-end [grid-area:radio]"><Radio on={on} /><ChevronDown className={`size-5 md:hidden ${on ? "rotate-180" : ""}`} aria-hidden /></span>
        <h3 className="font-sans text-body font-semibold leading-snug [grid-area:name] md:mt-4">
          <button type="button" aria-pressed={on} onClick={choose} className="cursor-pointer text-left after:absolute after:inset-0 after:rounded-card focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:outline-offset-2 focus-visible:after:outline-amber">
            {plan.name}
          </button>
        </h3>
        <p className="font-sans text-h3 font-semibold leading-none tabular-nums [grid-area:price] md:mt-1.5 md:text-h2 md:leading-none">{price}</p>
      </div>
      <div className={`flex-1 flex-col ${on ? "flex" : "hidden md:flex"}`}>
        <p className={`mt-2 text-base ${quiet}`}>a month + VAT, billed monthly</p>
        <p className={`mt-3 text-base leading-snug lg:min-h-[4lh] xl:min-h-[2lh] ${quiet}`}>{plan.strap}</p>
        <dl className={`mt-4 divide-y border-y text-base leading-snug ${on ? "divide-white/20 border-white/20" : "divide-line border-line"}`}>
          {rows.map((row) => (
            <div key={row.label} className="flex flex-wrap items-center justify-between gap-x-3 py-2.5">
              <dt className={quiet}>{row.label}</dt>
              <dd className="font-semibold tabular-nums">{row.values[index]}</dd>
            </div>
          ))}
        </dl>
        <p className={`mt-3 text-base ${quiet}`}>Then 60p a minute past your allowance.</p>
        <ul className="mt-5 space-y-2.5">{plan.features.slice(0, 4).map((feature) => <Item key={feature} on inherit={on}>{feature}</Item>)}</ul>
        <p className="mt-6 text-base font-semibold">Everything included and what isn’t</p>
        <ul className="mt-3 space-y-2.5">{plan.features.slice(4).map((feature) => <Item key={feature} on inherit={on}>{feature}</Item>)}</ul>
        <p className="mt-6 text-base font-semibold">Not included</p>
        <ul className="mt-3 mb-6 space-y-2.5">{plan.excluded.map((feature) => <Item key={feature} inherit={on}>{feature}</Item>)}</ul>
        <Button href="/ai-voice-agents#book-demo-form" variant="secondary" className="relative z-10 mt-auto w-full" data-event="pricing_book_demo" data-package={plan.name}>Book a 30-minute demo</Button>
      </div>
    </div>
  );
}

/** The words on the strip over the recommended card (.price-best and .price-badge in globals.css). */
function Badge({ className, children }: { className: string; children: ReactNode }) {
  return (
    <span className={`flex items-center justify-center text-center font-body text-base font-semibold leading-snug text-amber-deep dark:text-ink ${className}`}>
      {/* A solid seal, its tick cut out in the strip's colour. Part of the line, so it stays beside the words when they need two. */}
      <span className="text-balance"><BadgeCheck className="-mt-0.5 mr-1.5 inline size-5 fill-current [&>path:last-child]:stroke-(--band)" aria-hidden />{children}</span>
    </span>
  );
}

/** Which card is chosen, for the eye; the button says it to screen readers (aria-pressed). */
function Radio({ on }: { on: boolean }) {
  return (
    <span aria-hidden className={`grid size-6 place-items-center rounded-full border-[1.5px] max-md:hidden ${on ? "border-white bg-white text-amber" : "border-ink/30"}`}>
      {on && <Check className="size-4" strokeWidth={3} />}
    </span>
  );
}

function Tile({ icon: Icon }: { icon: typeof Check }) {
  return <span className="grid size-10 shrink-0 place-items-center rounded-button bg-amber/10 text-amber-deep dark:text-ink"><Icon className="size-5" aria-hidden /></span>;
}

function Card({ icon, title, children }: { icon: typeof Check; title: string; children: ReactNode }) {
  return (
    <div className="rounded-card border border-line bg-surface p-5 md:p-6">
      <p className="mb-4 flex items-center gap-3 font-sans text-body font-semibold text-ink"><Tile icon={icon} />{title}</p>
      {children}
    </div>
  );
}

/** `strong`: in the chosen column. */
function Tick({ on, strong }: { on: boolean; strong?: boolean }) {
  const Icon = on ? Check : Minus;
  return (
    <>
      <span className={`grid size-6 place-items-center rounded-full ${!on ? "text-muted/70" : strong ? "bg-amber text-white" : "bg-amber/[0.14] text-amber-deep dark:text-ink"}`}><Icon className="size-4" strokeWidth={2.5} aria-hidden /></span>
      <span className="sr-only">{on ? "Included" : "Not included"}</span>
    </>
  );
}

/** `inherit`: on the brown card, in the card's own white. */
function Item({ on, inherit, children }: { on?: boolean; inherit?: boolean; children: ReactNode }) {
  const Icon = on ? Check : Minus;
  return (
    <li className={`flex items-start gap-2.5 text-base leading-snug ${inherit ? (on ? "" : "text-white/85") : on ? "text-ink/80" : "text-muted"}`}>
      <span className={`grid size-5 shrink-0 place-items-center rounded-full ${!on ? "" : inherit ? "bg-white/20" : "bg-amber/[0.14] text-amber-deep dark:text-ink"}`}><Icon className="size-3.5" strokeWidth={3} aria-hidden /></span>
      <span>{children}</span>
    </li>
  );
}

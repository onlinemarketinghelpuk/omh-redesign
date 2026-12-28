import { Check, X } from "lucide-react";
import { Button } from "@/components/ui/Button";
import type { PriceCell, PriceTable } from "@/lib/content/price-list";
import { Heading } from "@/components/ui/Heading";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { ReviewPill } from "@/components/ui/Proof";

function Value({ value }: { value: PriceCell }) {
  if (typeof value === "boolean") {
    const Icon = value ? Check : X;
    return <><Icon className={"mx-auto size-5 " + (value ? "text-amber-deep" : "text-muted/60")} aria-hidden /><span className="sr-only">{value ? "Included" : "Not included"}</span></>;
  }
  return <>{value}</>;
}

/** The SEO pages' package table; /pricing has its own (components/pricing/PricingExplorer.tsx).
    `cta`: a button under each package (SEO page, client brief 6 Dec 2026). */
export function ComparisonTable({ table, cta }: { table: PriceTable; cta?: { label: string; href: string; event: string } }) {
  const pricing = table.rows.find(row => row.label.startsWith("Pricing"));
  return (
    <>
      
      <div role="region" aria-label={`${table.title} package comparison`} tabIndex={0} className="relative hidden w-full max-w-full overflow-x-auto rounded-xl md:block border border-line focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber">
        <table className="w-full min-w-[680px] border-collapse text-left">
          <caption className="sr-only">{table.title}: prices and included features</caption>
          <thead>
            <tr className="border-b border-line bg-warm">
              <th scope="col" className="sticky left-0 z-10 w-[30%] min-w-[150px] bg-warm px-4 py-6 text-body font-semibold text-muted sm:px-5">Compare packages</th>
              {table.tiers.map((tier, index) => (
                <th key={tier} scope="col" className="min-w-[130px] px-4 py-6 text-center align-top">
                  <span className="block text-body font-semibold text-ink">{tier}</span>
                  <span className="mt-3 block whitespace-nowrap font-sans text-[28px] font-semibold tracking-tight text-amber-deep">{pricing?.values[index]}</span>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {table.rows.filter(row => !row.label.startsWith("Pricing")).map(row => (
              <tr key={row.label} className="group/row border-b border-line last:border-0 hover:bg-warm">
                <th scope="row" className="sticky left-0 z-10 bg-surface px-4 py-3.5 text-body font-medium leading-snug text-ink group-hover/row:bg-warm sm:px-5">{row.label}</th>
                {row.values.map((value, index) => <td key={index} className="px-4 py-3.5 text-center text-body text-ink/80"><Value value={value} /></td>)}
              </tr>
            ))}
            {cta && (
              <tr>
                <th scope="row" className="sticky left-0 z-10 bg-surface px-4 py-5 sm:px-5"><span className="sr-only">Next step</span></th>
                {table.tiers.map(tier => (
                  <td key={tier} className="px-4 py-5 text-center">
                    <Button href={cta.href} className="xl:whitespace-nowrap" data-event={cta.event} data-package={tier}>{cta.label}</Button>
                  </td>
                ))}
              </tr>
            )}
          </tbody>
        </table>
      </div>
      <div className="space-y-5 md:hidden">
        {table.tiers.map((tier, index) => (
          <section key={tier} className="border-b border-line pb-5 last:border-0">
            <h3 className="font-sans text-xl font-semibold">{tier}</h3>
            <p className="mt-2 font-sans text-[28px] font-semibold text-amber-deep">{pricing?.values[index]}</p>
            {/* Features always shown, no accordion (client, 7 Dec 2026). */}
            <dl className="mt-3 divide-y divide-line">
              {table.rows.filter(row => !row.label.startsWith("Pricing")).map(row => (
                <div key={row.label} className="grid grid-cols-[minmax(0,1fr)_minmax(70px,auto)] gap-4 py-3 text-body leading-relaxed">
                  <dt className="text-ink/80">{row.label}</dt><dd className="text-right font-medium"><Value value={row.values[index]} /></dd>
                </div>
              ))}
            </dl>
            {cta && <Button href={cta.href} className="mt-3 min-h-11 w-full justify-center" data-event={cta.event} data-package={tier}>{cta.label}</Button>}
          </section>
        ))}
      </div>
    </>
  );
}

export function PriceListHero() {
  return (
    <section className="hero-grid overflow-x-clip bg-warm">
      {/* Half the usual space under it: the price lists belong to this heading. */}
      <div className="container-omh section-md pb-[calc(var(--section-md)/2)]!">
        <Eyebrow>Services & pricing</Eyebrow>
        <div className="lg:flex lg:items-end lg:justify-between lg:gap-8">
          <div>
            <Heading as="h1" size="display" title="Choose the right service for your business" accent="your business" />
            <p className="mt-5 text-lead leading-relaxed text-ink/70">Choose a service below to see its packages, prices and what’s included. Compare only what you need.</p>
          </div>
          <div className="flex shrink-0 flex-col gap-3 max-lg:mt-6 md:max-lg:flex-row md:max-lg:flex-wrap md:max-lg:items-center md:max-lg:gap-x-5 md:max-lg:*:whitespace-nowrap lg:items-end">
            <Button href="/book-a-consultation" data-event="pricing_hero_cta_click">Help me choose</Button>
            <p className="text-body text-muted">Free 30-minute consultation</p>
            <div className="max-md:order-first"><ReviewPill /></div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function PriceListFinalCta() {
  return (
    <section className="bg-warm" suppressHydrationWarning>
      <div className="container-omh section-md">
        <div className="ugc-glow flex items-center justify-between gap-8 rounded-card bg-inverse p-6 text-oninverse max-lg:flex-col max-lg:items-start md:p-10 xl:p-12 dark:outline dark:outline-line">
        <div>
          <Heading size="h2" title="Need help choosing a service?" accentClassName="" />
          <p className="mt-4 text-body leading-relaxed text-oninverse/75">Tell us what you want to achieve. We’ll explain the options and costs in a free 30-minute consultation.</p>
        </div>
        <Button href="/book-a-consultation" className="shrink-0" data-event="pricing_final_cta_click">Book a free consultation</Button>
        </div>
      </div>
    </section>
  );
}

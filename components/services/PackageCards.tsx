import { CalendarDays, ChevronDown, Clock, Minus, Timer, type LucideIcon } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { CardGrid } from "@/components/ui/CardGrid";
import { CheckIcon } from "@/components/services/ServicePrimitives";
import type { PriceTable } from "@/lib/content/price-list";

/* A price-list table as plan cards, laid out like the AI voice agent plans (client, 7 Dec 2026): name, price, three
   fact tiles, the first four inclusions, then "Everything included and what isn't" and a full-width button pinned to
   the card foot. One card per package on phones, two-up on tablets, four-up from 1280px (CardGrid). Inclusions that
   differ between packages are listed first, so the visible four show what sets a package apart. No package is
   highlighted: the price list names no recommended one. */

const FACTS: ReadonlyArray<readonly [row: string, label: string, Icon: LucideIcon]> = [
  ["Included Hours*", "Included", Clock],
  ["Contract Length", "Contract", CalendarDays],
  ["Set-up Time", "Set-up", Timer],
];
const SHOWN = 4;

export function PackageCards({
  table,
  event,
  priceSuffix = "a month",
  cta = "Discuss package",
  ctaHref = "/book-a-consultation",
}: {
  table: PriceTable;
  /** Analytics event for the buttons, e.g. "best_seo_package_select". */
  event: string;
  priceSuffix?: string;
  cta?: string;
  ctaHref?: string;
}) {
  const pricing = table.rows.find((row) => row.label.startsWith("Pricing"));
  const facts = FACTS.flatMap(([label, title, Icon]) => {
    const row = table.rows.find((r) => r.label === label);
    return row ? [{ row, title, Icon }] : [];
  });
  const factRows = new Set(facts.map((fact) => fact.row));
  const varies = (values: readonly unknown[]) => values.some((value) => value !== values[0]);
  const features = table.rows
    .filter((row) => row !== pricing && !factRows.has(row))
    .sort((a, b) => Number(varies(b.values)) - Number(varies(a.values)));

  return (
    <CardGrid cols={4}>
      {table.tiers.map((tier, index) => {
        const included = features.flatMap((row) => {
          const value = row.values[index];
          return value === false ? [] : [value === true ? row.label : `${row.label}: ${value}`];
        });
        const excluded = features.filter((row) => row.values[index] === false).map((row) => row.label);
        const rest = included.slice(SHOWN);
        return (
          <article key={tier} className="flex flex-col rounded-card border border-line bg-surface p-card">
            <h3 className="font-sans text-h3 font-semibold">{tier}</h3>
            <p className="mt-4 flex flex-wrap items-baseline gap-x-2 gap-y-1">
              <span className="font-sans text-h2 font-semibold leading-none tabular-nums">{pricing?.values[index]}</span>
              <span className="text-body text-muted">{priceSuffix}</span>
            </p>
            <dl className="mt-5 grid gap-2">
              {facts.map(({ row, title, Icon }) => (
                <div key={title} className="flex items-center justify-between gap-3 rounded-lg border border-line bg-soft/50 px-3.5 py-2.5">
                  <dt className="eyebrow flex items-center gap-2 text-muted">
                    <Icon className="size-4 shrink-0 text-amber-deep" aria-hidden />
                    {title}
                  </dt>
                  <dd className="text-right font-sans font-semibold tabular-nums">{String(row.values[index])}</dd>
                </div>
              ))}
            </dl>
            <ul className="mt-5 grid gap-2.5">
              {included.slice(0, SHOWN).map((item) => <Included key={item} item={item} />)}
            </ul>
            {(rest.length > 0 || excluded.length > 0) && (
              <details className="group mt-3" data-event={`${event}_details`} data-package={tier}>
                {/* Block, with the chevron inline after the text, so a wrapped label keeps it beside the last word. */}
                <summary className="min-h-11 cursor-pointer list-none py-2.5 font-semibold text-ink hover:text-amber-deep [&::-webkit-details-marker]:hidden">
                  Everything included and what isn&rsquo;t
                  <ChevronDown className="ml-1.5 inline-block size-4 align-middle transition-transform group-open:rotate-180" aria-hidden />
                </summary>
                {rest.length > 0 && <ul className="mt-2 grid gap-2.5">{rest.map((item) => <Included key={item} item={item} />)}</ul>}
                {excluded.length > 0 && (
                  <>
                    <p className="mt-4 font-semibold">Not included</p>
                    <ul className="mt-2 grid gap-2.5">
                      {excluded.map((item) => (
                        <li key={item} className="flex gap-3 text-body leading-snug text-muted">
                          <Minus className="mt-0.5 size-4 shrink-0" aria-hidden />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </>
                )}
              </details>
            )}
            <div className="mt-auto pt-6">
              <Button href={ctaHref} variant="secondary" className="min-h-11 w-full justify-center" data-event={event} data-package={tier}>
                {cta}
              </Button>
            </div>
          </article>
        );
      })}
    </CardGrid>
  );
}

function Included({ item }: { item: string }) {
  return (
    <li className="flex gap-3 text-body leading-snug text-ink/80">
      <CheckIcon className="mt-0.5 size-4 shrink-0 text-amber-deep" />
      {item}
    </li>
  );
}

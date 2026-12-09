import Link from "next/link";
import type { ReactNode } from "react";
import { Reveal } from "@/components/Reveal";
import { ServiceBand, type ServiceBandLabel, type ServiceBandTone } from "@/components/services/ServiceBand";
import { ServiceSectionIntro, withLinks } from "@/components/services/ServicePrimitives";
import { Accordion } from "@/components/ui/Accordion";
import { company } from "@/lib/content/nav";

export function ServiceFaqSection({
  label = "FAQ",
  title,
  titleAccent,
  description,
  items,
  group,
  phoneEvent,
  tone = "white",
  bandAccent = "bg-amber",
  labelStyle,
  headingSize = "md",
  sticky = true,
  headingMaxWidthClassName,
  headingClassName = "",
  descriptionClassName = "",
}: {
  label?: string;
  title: string;
  titleAccent?: string;
  description?: ReactNode;
  items: readonly { q: string; a: ReactNode }[];
  group: string;
  phoneEvent?: string;
  tone?: ServiceBandTone;
  bandAccent?: string;
  labelStyle?: ServiceBandLabel;
  headingSize?: "lg" | "md";
  sticky?: boolean;
  headingMaxWidthClassName?: string;
  headingClassName?: string;
  descriptionClassName?: string;
}) {
  const defaultDescriptionClass =
    headingSize === "md"
      ? "text-bsm text-ink/70"
      : "text-body text-ink/70";

  return (
    <ServiceBand label={label} tone={tone} accent={bandAccent} labelStyle={labelStyle}>
      <Reveal>
        <div className="grid grid-cols-12 gap-x-12 gap-y-8 max-wide:block">
          <div className="col-span-4 max-wide:mb-stack">
            <div className={sticky ? "wide:sticky wide:top-24" : undefined}>
              <ServiceSectionIntro
                size={headingSize}
                title={title}
                accent={titleAccent}
                headingMaxWidthClassName={headingMaxWidthClassName}
                headingClassName={headingClassName}
              />
              {description && (
                <p className={`mt-5 leading-relaxed ${descriptionClassName || defaultDescriptionClass}`}>
                  {description}
                </p>
              )}
              {phoneEvent && (
                <p className={headingSize === "md" ? "mt-5 text-bsm" : "mt-5"}>
                  <Link
                    href={company.phoneHref}
                    data-event={phoneEvent}
                    className="tap-target font-semibold text-amber-deep underline underline-offset-4"
                  >
                    {company.phoneDisplay}
                  </Link>
                </p>
              )}
            </div>
          </div>
          <div className="col-span-8">
            <Accordion
              group={group}
              items={items.map((item) => ({
                ...item,
                a: typeof item.a === "string" ? withLinks(item.a) : item.a,
              }))}
            />
          </div>
        </div>
      </Reveal>
    </ServiceBand>
  );
}

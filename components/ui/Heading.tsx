import type { ReactNode } from "react";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { headingAccents, noStop } from "@/lib/content/heading-accents";

/* The one h1 and h2 on the site (client, 28 Dec 2026: "make it a component and use it everywhere"): the label chip, one
   gap, then the title in one type style with its accented phrase. A heading never ends in a full stop, whatever the copy
   or Sanity says; scripts/check-headings.mjs checks every built page for that and for labels that are not the chip. */

export function HighlightedText({
  text,
  highlight = headingAccents[text],
  highlightClassName = "text-amber-deep",
}: {
  text: string;
  /** The accented phrase; defaults to the site-wide list in lib/content/heading-accents.ts. */
  highlight?: string;
  highlightClassName?: string;
}) {
  const title = noStop(text);
  const accent = highlight && noStop(highlight);
  if (!accent || !title.includes(accent)) return <>{title}</>;

  const start = title.indexOf(accent);
  return (
    <>
      {title.slice(0, start)}
      <span className={highlightClassName}>{accent}</span>
      {title.slice(start + accent.length)}
    </>
  );
}

const sizes = { display: "text-display", h1: "text-h1", h2: "text-h2", h3: "text-h3", "h2-h3": "text-h2 lg:text-h3" };

export function Heading({
  as: Tag = "h2",
  size = Tag,
  label,
  light,
  title,
  accent,
  accentClassName,
  id,
  className = "",
}: {
  as?: "h1" | "h2";
  /** The type size when it is not the tag's own. "h2-h3" is for a narrow side column: h3 once side by side (1024px). */
  size?: keyof typeof sizes;
  /** The chip above the title. Leave it out where the band already shows one. */
  label?: ReactNode;
  /** The label is on a black band. */
  light?: boolean;
  /** Text wherever possible; elements only for a title that moves or carries its own box. */
  title: ReactNode;
  accent?: string;
  accentClassName?: string;
  id?: string;
  className?: string;
}) {
  return (
    <>
      {label && <Eyebrow light={light}>{label}</Eyebrow>}
      <Tag id={id} className={`${label ? "mt-label " : ""}font-sans font-semibold text-balance ${sizes[size]} ${className}`.trim()}>
        {typeof title === "string" ? <HighlightedText text={title} highlight={accent} highlightClassName={accentClassName} /> : title}
      </Tag>
    </>
  );
}

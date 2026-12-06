import { Reveal } from "@/components/Reveal";
import { RelatedCarousel } from "@/components/RelatedCarousel";
import { HighlightedText } from "@/components/ui/SectionHeader";

// Global contextual-link section for any page that needs related routes. The cards are a slider (RelatedCarousel).

export type RelatedServiceLink = {
  title: string;
  href: string;
  body?: string;
};

export function RelatedServices({
  label = "Related services",
  title,
  titleAccent,
  body,
  links,
  eventPrefix,
}: {
  label?: string;
  title: string;
  /** Phrase of the title in the accent colour, like the other section headings. */
  titleAccent?: string;
  body?: string;
  links: RelatedServiceLink[];
  eventPrefix: string;
}) {
  return (
    <section className="bg-surface" aria-labelledby={`${eventPrefix}-related-title`} suppressHydrationWarning>
      <div className="container-omh section-md">
        <Reveal>
          <RelatedCarousel
            eventPrefix={eventPrefix}
            links={links}
            header={
              <>
                <p className="flex items-center gap-2.5 text-[14px] font-semibold uppercase tracking-[0.16em] text-muted before:h-0.5 before:w-5 before:bg-amber before:content-['']">
                  {label}
                </p>
                <h2 id={`${eventPrefix}-related-title`} className="mt-6 font-sans text-h3 font-semibold text-balance">
                  <HighlightedText text={title} highlight={titleAccent} />
                </h2>
                {body && <p className="mt-5 text-body leading-relaxed text-ink/70">{body}</p>}
              </>
            }
          />
        </Reveal>
      </div>
    </section>
  );
}

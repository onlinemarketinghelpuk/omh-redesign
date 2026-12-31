import { Reveal } from "@/components/Reveal";
import { RelatedCarousel } from "@/components/RelatedCarousel";
import { serviceLooks } from "@/components/solutions/looks";
import { Heading } from "@/components/ui/Heading";

// The last section before the footer, below the FAQ and the enquiry form, on every page that has one (client, 31 Dec 2026).
// Photo cards like the blog and "Connected services" cards; more than three links make a slider (RelatedCarousel).

export type RelatedServiceLink = {
  title: string;
  href: string;
  body?: string;
  /** Small line over the title. */
  kicker?: string;
  /** Defaults to the service's picture in components/solutions/looks.ts. */
  photo?: { src: string; position?: string };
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
            label={label}
            eventPrefix={eventPrefix}
            links={links.map((link) => {
              const photo = link.photo ?? { src: serviceLooks[link.href]?.photo };
              if (!photo.src) throw new Error(`RelatedServices: no picture for ${link.href} in serviceLooks`);
              return { ...link, photo };
            })}
            header={
              <>
                <Heading id={`${eventPrefix}-related-title`} label={label} title={title} accent={titleAccent} />
                {body && <p className="mt-5 text-body leading-relaxed text-ink/70">{body}</p>}
              </>
            }
          />
        </Reveal>
      </div>
    </section>
  );
}

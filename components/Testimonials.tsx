"use client";

import { useEffect, useId, useState, type KeyboardEvent } from "react";
import { ArrowLeft, ArrowRight, Quote } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { ServiceBand, type ServiceBandLabel, type ServiceBandTone } from "@/components/services/ServiceBand";
import { HighlightedText } from "@/components/ui/SectionHeader";
import { siteTestimonials } from "@/lib/content/testimonials";

export type Testimonial = {
  quote: string;
  name: string;
  /** Role and company, shown after the name when known. Never guessed. */
  role?: string;
  company?: string;
  context?: string;
};

export function ServiceTestimonials({
  testimonials,
  title,
  titleAccent,
  body,
  label = "Customer reviews",
  eventPrefix,
  tone = "navy",
  accent = "bg-amber",
  labelStyle = "rule",
  autoplay = false,
}: {
  testimonials: readonly Testimonial[];
  title: string;
  /** Phrase of the title shown in the accent colour, as on every other section heading. */
  titleAccent?: string;
  body: string;
  label?: string;
  eventPrefix: string;
  tone?: ServiceBandTone;
  accent?: string;
  labelStyle?: ServiceBandLabel;
  /** Moves to the next review every few seconds (client, 30 Nov 2026, Local SEO). It keeps moving under the mouse
      and has no pause button (client); it only holds while a keyboard user is inside it, and never runs for
      reduced motion. */
  autoplay?: boolean;
}) {
  const [current, setCurrent] = useState(0);
  const [held, setHeld] = useState(false);
  const headingId = useId();
  const dark = tone === "navy" || tone === "dark";
  const count = testimonials.length;
  const rotating = autoplay && !held;

  // A timeout per slide, so a manual move restarts the wait instead of jumping again straight away.
  useEffect(() => {
    if (!rotating || count < 2 || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = setTimeout(() => setCurrent((index) => (index + 1) % count), 6000);
    return () => clearTimeout(timer);
  }, [rotating, current, count]);

  if (count === 0) return null;

  const show = (index: number) => setCurrent((index + count) % count);
  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      show(current - 1);
    }
    if (event.key === "ArrowRight") {
      event.preventDefault();
      show(current + 1);
    }
    if (event.key === "Home") {
      event.preventDefault();
      show(0);
    }
    if (event.key === "End") {
      event.preventDefault();
      show(count - 1);
    }
  };

  const secondary = dark ? "text-oninverse/62" : "text-ink/68";
  const rule = dark ? "border-oninverse/12" : "border-line";

  return (
    <ServiceBand label={label} tone={tone} accent={accent} labelStyle={labelStyle}>
      <Reveal>
        <div
          role="region"
          aria-roledescription="carousel"
          aria-labelledby={headingId}
          aria-label={`${label}: ${count} testimonials`}
          tabIndex={0}
          onKeyDown={onKeyDown}
          onFocus={(event) => {
            // Keyboard focus only: a mouse click on an arrow must not stop the rotation.
            if (event.target.matches(":focus-visible")) setHeld(true);
          }}
          onBlur={(event) => {
            if (!event.currentTarget.contains(event.relatedTarget)) setHeld(false);
          }}
          className="grid grid-cols-12 gap-x-12 gap-y-10 outline-none focus-visible:ring-2 focus-visible:ring-teal focus-visible:ring-offset-4 max-wide:block"
        >
          {/* Band label straight into the heading, like every other band: a second eyebrow here repeated it. Site
              accent only (client, 15 Nov 2026): the blue eyebrow, quote mark and dot were pre-monochrome leftovers. */}
          <div className="col-span-4 max-wide:mb-stack">
            <h2 id={headingId} className="font-sans text-h2 font-semibold"><HighlightedText text={title} highlight={titleAccent} highlightClassName="text-amber" /></h2>
            <p className={`mt-5 text-body leading-relaxed ${secondary}`}>{body}</p>
            <div className="mt-8 flex items-center gap-3">
              <button
                type="button"
                onClick={() => show(current - 1)}
                aria-label="Show previous testimonial"
                data-event={`${eventPrefix}_testimonial_previous`}
                className={`flex size-11 items-center justify-center rounded-full border transition-colors ${dark ? "border-oninverse/20 text-oninverse hover:border-oninverse/55 hover:bg-oninverse/10" : "border-line text-ink hover:border-teal hover:text-amber-deep"}`}
              >
                <ArrowLeft className="size-5" aria-hidden />
              </button>
              <button
                type="button"
                onClick={() => show(current + 1)}
                aria-label="Show next testimonial"
                data-event={`${eventPrefix}_testimonial_next`}
                className={`flex size-11 items-center justify-center rounded-full border transition-colors ${dark ? "border-oninverse/20 text-oninverse hover:border-oninverse/55 hover:bg-oninverse/10" : "border-line text-ink hover:border-teal hover:text-amber-deep"}`}
              >
                <ArrowRight className="size-5" aria-hidden />
              </button>
              <p className={`ml-2 text-[18px] font-semibold tabular-nums ${secondary}`} aria-live={rotating ? "off" : "polite"}>
                {String(current + 1).padStart(2, "0")} / {String(count).padStart(2, "0")}
              </p>
            </div>
          </div>

          <div className="col-span-8 min-w-0">
            <div className="overflow-hidden rounded-card">
              <div className="flex items-stretch transition-transform duration-500 ease-[cubic-bezier(.2,.8,.2,1)] motion-reduce:transition-none" style={{ transform: `translateX(-${current * 100}%)` }}>
                {testimonials.map((testimonialItem, index) => (
                  <article
                    key={`${testimonialItem.name}-${index}`}
                    role="group"
                    aria-roledescription="slide"
                    aria-label={`${index + 1} of ${count}`}
                    aria-hidden={index === current ? undefined : true}
                    className={`flex w-full shrink-0 flex-col rounded-card border p-[clamp(24px,3vw,36px)] ${dark ? "border-oninverse/12 bg-oninverse/[0.04]" : "border-line bg-surface"}`}
                  >
                    <Quote className="size-12 rotate-180 fill-amber text-amber" aria-hidden />
                    {/* Slides share the tallest quote's height; auto margins centre shorter quotes
                        instead of leaving a gap above the attribution. */}
                    <blockquote className={`my-auto py-3 font-body text-[clamp(19px,1.3vw,22px)] leading-[1.42] ${dark ? "text-oninverse/88" : "text-ink/88"}`}>{testimonialItem.quote}</blockquote>
                    <footer className={`mt-5 flex flex-wrap items-center gap-x-3 gap-y-1 border-t pt-4 ${rule}`}>
                      <p className="font-sans text-body font-semibold">{testimonialItem.name}</p>
                      {(testimonialItem.role || testimonialItem.company) && (
                        <p className={`text-body ${secondary}`}>{[testimonialItem.role, testimonialItem.company].filter(Boolean).join(", ")}</p>
                      )}
                      {testimonialItem.context && (
                        <p className={`rounded-full border px-3 py-0.5 text-[14px] font-semibold uppercase tracking-[0.12em] ${dark ? "border-oninverse/20 text-oninverse/70" : "border-line text-muted"}`}>{testimonialItem.context}</p>
                      )}
                    </footer>
                  </article>
                ))}
              </div>
            </div>

            {/* Below 1024px the arrows and the "01 / 08" counter do this job: 6px dots cannot be 44px touch targets. */}
            <div className="mt-6 flex flex-wrap gap-2 max-lg:hidden" aria-label="Choose a testimonial">
              {testimonials.map((item, index) => (
                <button
                  key={`${item.name}-${index}`}
                  type="button"
                  onClick={() => show(index)}
                  aria-label={`Show testimonial ${index + 1} from ${item.name}`}
                  aria-current={index === current ? "true" : undefined}
                  data-event={`${eventPrefix}_testimonial_select`}
                  data-testimonial={item.name}
                  className={`h-1.5 rounded-full transition-all ${index === current ? "w-9 bg-teal" : `w-4 ${dark ? "bg-oninverse/22 hover:bg-surface/45" : "bg-line hover:bg-muted/45"}`}`}
                />
              ))}
            </div>
          </div>
        </div>
      </Reveal>
    </ServiceBand>
  );
}

/* The site's one reviews section: the Local SEO version on every page (client, 20 Dec 2026), so pages pass only their
   event prefix and label style. /seo-services is the exception and calls ServiceTestimonials itself. */
export function SiteTestimonials({
  label,
  eventPrefix,
  title = "What customers said about working with OMH",
  titleAccent = "working with OMH",
  body = "Real comments from customers we’ve worked with. Individual experiences vary, and no review is a guarantee of specific rankings or results.",
  tone = "navy",
  accent,
  labelStyle,
  autoplay = true,
}: {
  label?: string;
  eventPrefix: string;
  title?: string;
  titleAccent?: string;
  body?: string;
  tone?: ServiceBandTone;
  accent?: string;
  labelStyle?: ServiceBandLabel;
  autoplay?: boolean;
}) {
  return (
    <ServiceTestimonials
      testimonials={siteTestimonials}
      label={label}
      title={title}
      titleAccent={titleAccent}
      body={body}
      eventPrefix={eventPrefix}
      tone={tone}
      accent={accent}
      labelStyle={labelStyle}
      autoplay={autoplay}
    />
  );
}

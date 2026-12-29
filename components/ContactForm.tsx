"use client";

import { useEffect, useId, useState } from "react";
import { Field } from "@/components/ui/Field";
import { Honeypot, sendEnquiry } from "@/lib/send-enquiry";
import { Heading } from "@/components/ui/Heading";

const controlCls =
  "min-h-12 w-full rounded-input border-[1.5px] border-line bg-surface px-3.5 text-body text-ink placeholder:text-muted/70";

const needs = [
  "New website",
  "Website redesign",
  "WordPress support or fixes",
  "Shopify store",
  "SEO",
  "Local SEO",
  "Ecommerce SEO",
  "Google Ads",
  "Amazon PPC",
  "Social media marketing",
  "AI services",
  "Something else",
];

const budgets = ["Under £1,000", "£1,000 to £3,000", "£3,000 to £10,000", "Over £10,000", "Monthly retainer"];
const timings = ["As soon as possible", "Within 1 to 3 months", "Later this year", "Just researching"];

// Posts to /api/enquiry, which emails the answers to support@. Field names are
// the visible labels, so the email reads as the questions asked.
// Future Elementor widget: "OMH Consultation Form".
/** `band`: the id of the closing section the form sits in (FinalCta). It lays the fields out wide, and every link to
    the booking page inside <main> jumps to this form instead (client, 29 Dec 2026). Without JavaScript, in a new tab
    and on pages with no form, those links still open the booking page, so they keep their href. */
export function ContactForm({ band, submitLabel = "Send enquiry" }: { band?: string; submitLabel?: string }) {
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const needId = useId();
  const msgId = useId();
  const budgetId = useId();
  const timingId = useId();
  const [plan, setPlan] = useState(""); // the package button they came from

  useEffect(() => {
    if (!band) return;
    const jump = (e: MouseEvent) => {
      if (e.button || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
      const link = (e.target as Element).closest<HTMLElement>('main a[href^="/book-a-consultation"]');
      const section = document.getElementById(band);
      if (!link || !section) return;
      e.preventDefault(); // next/link stands down; the click itself carries on, so GTM still counts it
      setPlan(link.dataset.plan ?? link.dataset.package ?? "");
      section.scrollIntoView();
      section.focus({ preventScroll: true });
    };
    document.addEventListener("click", jump, true);
    return () => document.removeEventListener("click", jump, true);
  }, [band]);

  if (sent) {
    return (
      <div className={`rounded-card border border-teal/25 p-8 text-ink max-sm:p-6 ${band ? "bg-surface" : "bg-soft/50"}`} role="status">
        <Heading size="h3" title="Thanks - that&apos;s with us" />
        <p className="mt-3 text-body leading-relaxed text-ink/75">
          A real person will review your enquiry and reply with a clear recommendation on the
          next step. If it&apos;s urgent, call us on{" "}
          <span className="font-semibold text-ink">020 3489 3934</span>.
        </p>
        <button
          type="button"
          onClick={() => setSent(false)}
          className="tap-target mt-6 text-body font-semibold text-amber-deep underline underline-offset-4"
        >
          Send another enquiry
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={async (e) => {
        e.preventDefault();
        const form = e.currentTarget;
        setSending(true);
        setError(null);
        const result = await sendEnquiry(form, "Contact enquiry");
        setSending(false);
        if (!result.ok) return setError(result.message);
        const w = window as Window & { dataLayer?: unknown[] };
        (w.dataLayer ||= []).push({ event: "enquiry_submitted", page: window.location.pathname, plan });
        setSent(true);
      }}
      data-event="wpdev_form_submit"
      className="rounded-card border border-line bg-surface p-8 max-sm:p-6"
    >
      {plan && (
        <p className="mb-5 text-body text-ink" role="status">
          You&apos;re asking about <strong className="font-semibold text-amber-deep">{plan}</strong>
          <input type="hidden" name="Package" value={plan} />
        </p>
      )}
      <div className={`grid grid-cols-2 gap-5 max-sm:grid-cols-1 ${band ? "xl:grid-cols-4" : ""}`}>
        <Field label="Full name" required placeholder="Jane Smith" autoComplete="name" />
        <Field label="Work email" type="email" required placeholder="jane@company.co.uk" autoComplete="email" />
        <Field label="Phone" type="tel" placeholder="020 0000 0000" autoComplete="tel" />
        <Field label="Company" placeholder="Company name" autoComplete="organization" />
        <div className={band ? "" : "col-span-2 max-sm:col-span-1"}>
          <Field label="Website URL" placeholder={band ? "https:// if you have one" : "https://"} help={band ? undefined : "If you have one already."} autoComplete="url" />
        </div>

        <div className={`flex flex-col gap-1.5 ${band ? "" : "col-span-2 max-sm:col-span-1"}`}>
          <label htmlFor={needId} className="text-label font-semibold text-ink">
            What do you need?
          </label>
          <select id={needId} name="What do you need?" defaultValue="" className={controlCls}>
            <option value="" disabled>
              Choose one
            </option>
            {needs.map((n) => (
              <option key={n} value={n}>
                {n}
              </option>
            ))}
          </select>
        </div>

        {/* Audit T-29: qualification fields, so the reply can be specific
            rather than a request for the same details back. */}
        <div className="flex flex-col gap-1.5">
          <label htmlFor={budgetId} className="text-label font-semibold text-ink">
            Rough budget
          </label>
          <select id={budgetId} name="Rough budget" defaultValue="" className={controlCls}>
            <option value="">Prefer not to say</option>
            {budgets.map((b) => (
              <option key={b} value={b}>
                {b}
              </option>
            ))}
          </select>
        </div>

        <div className="flex flex-col gap-1.5">
          <label htmlFor={timingId} className="text-label font-semibold text-ink">
            When do you want to start?
          </label>
          <select id={timingId} name="When do you want to start?" defaultValue="" className={controlCls}>
            <option value="">Not sure yet</option>
            {timings.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
        </div>

        <div className="col-span-full flex flex-col gap-1.5">
          <label htmlFor={msgId} className="text-label font-semibold text-ink">
            What&apos;s the goal or problem?
            <span className="text-error" aria-hidden>
              {" "}
              *
            </span>
          </label>
          <textarea
            id={msgId}
            name="What's the goal or problem?"
            required
            rows={4}
            placeholder={`Tell us what's not working now and what you want ${band ? "to change" : "the website to do"}.`}
            className={`${controlCls} min-h-28 py-3 leading-relaxed`}
          />
        </div>
      </div>

      <Honeypot />
      <button
        type="submit"
        disabled={sending}
        className={`button-motion btn-primary max-sm:w-full ${band ? "mt-6" : "mt-7"}`}
      >
        {sending ? "Sending…" : submitLabel}
      </button>
      {error && (
        <p role="alert" className="mt-4 text-body font-medium text-error">
          {error}
        </p>
      )}
    </form>
  );
}

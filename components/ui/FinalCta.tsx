import { BookDemo, type DemoCopy } from "@/components/BookDemo";
import { ContactForm } from "@/components/ContactForm";
import { Heading } from "@/components/ui/Heading";
import { HighlightedText } from "@/components/ui/SectionHeader";

/*
  The one closing section, on every page: the page's own title with its gold phrase inline (as in every other
  section heading), then a form. No eyebrow, buttons, phone/email line or steps panel (client, 29 Nov 2026).
  The form is the site-wide enquiry form, the same fields as /book-a-consultation; only AI pages pass `demo` for the
  voice agent booking (client, 29 Dec 2026). Pages never render <BookDemo /> directly, so the closer cannot drift.
*/
export function FinalCta({
  title,
  titleAccent,
  id = "enquire",
  body,
  submitLabel,
  demo,
  thingsToTry,
}: {
  title: string;
  titleAccent?: string;
  id?: string;
  /** A line under the title, only where the client's copy has one. */
  body?: string;
  submitLabel?: string;
  /** AI pages: book or ring a voice agent demo instead of the enquiry form. AI UGC passes its own words. */
  demo?: boolean | DemoCopy;
  /** The "things to try" list on the Ring tab; voice industry pages pass their own. */
  thingsToTry?: readonly string[];
}) {
  const heading = <HighlightedText text={title} highlight={titleAccent} highlightClassName="text-amber" />;
  if (demo) return <BookDemo id={id} copy={demo === true ? undefined : demo} thingsToTry={thingsToTry} heading={heading} />;
  return (
    <section id={id} tabIndex={-1} aria-label="Send an enquiry" className="scroll-mt-[85px] bg-inverse text-oninverse outline-none" suppressHydrationWarning>
      <div className="container-omh section-sm">
        <Heading title={heading} />
        {body && <p className="mt-5 max-w-3xl text-lead leading-relaxed text-oninverse/75">{body}</p>}
        <div className="mt-10">
          <ContactForm band={id} submitLabel={submitLabel} />
        </div>
      </div>
    </section>
  );
}

import { BookDemo } from "@/components/BookDemo";
import { HighlightedText } from "@/components/ui/SectionHeader";

/*
  The one closing section, on every page: the page's own title with its gold phrase inline (as in every other
  section heading), then the booking options. No eyebrow, description, buttons, phone/email line or steps panel
  (client, 29 Nov 2026). Pages never render <BookDemo /> directly, so the closer cannot drift between pages.
*/
export function FinalCta({
  title,
  titleAccent,
  id,
  thingsToTry,
}: {
  title: string;
  titleAccent: string;
  id?: string;
  /** The "things to try" list on the Ring tab; voice industry pages pass their own. */
  thingsToTry?: readonly string[];
}) {
  return (
    <BookDemo
      id={id}
      thingsToTry={thingsToTry}
      heading={<HighlightedText text={title} highlight={titleAccent} highlightClassName="text-amber" />}
    />
  );
}

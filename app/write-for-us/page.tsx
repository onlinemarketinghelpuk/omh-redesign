import type { Metadata } from "next";
import { X } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { Button } from "@/components/ui/Button";
import { CardGrid } from "@/components/ui/CardGrid";
import { CheckList } from "@/components/ui/CheckList";
import { Heading } from "@/components/ui/Heading";
import { Split } from "@/components/ui/Split";

/* The guest post guidelines from the old WordPress site, back at their own address (redirect sheet, 28 Dec 2026: 275
   Google clicks from April to November). The words are the old page's, taken from its database copy: do not edit them. */

export const metadata: Metadata = {
  title: "Write for Us",
  description:
    "Submit your expert guest post to Online Marketing Help UK. We accept original, in-depth digital-marketing articles on SEO, PPC, social media & more.",
  alternates: { canonical: "https://onlinemarketinghelp.co.uk/write-for-us" },
};

const EMAIL = "mm@onlinemarketinghelp.co.uk";

const topics = [
  "SEO and Local SEO",
  "PPC",
  "Email Marketing",
  "Copywriting",
  "Web Development",
  "CMS (WordPress, Shopify, Joomla, etc.)",
  "Social Media Growth and Marketing",
  "Graphic Design",
  "Sales Lead Generation",
  "Marketing and Business Growth",
  "Related advance Tips and Tricks",
];

const standards = [
  ["Tone and Style", "Professional, informative, and engaging. Articles should be well-researched, data-driven, and free from jargon."],
  ["Originality", "We only accept original content that hasn’t been published elsewhere. Plagiarism is strictly prohibited."],
  ["Word Count", "Articles should be more than 1,500 words."],
  ["Structure", "Use headings, subheadings, bullet points, table, and short paragraphs for readability. Include actionable tips and relevant examples."],
  ["Written by human", "The article should be written by an expert human; we do not recommend using AI. We shall not accept any copied content."],
];

const refused = [
  "Promotional content containing misinformation",
  "Topics are not relevant to our audience and website",
  "Articles with poor grammar or lacking in-depth analysis.",
];

const text = "text-body leading-relaxed text-ink/75";
const card = "surface-card h-full rounded-card border border-line bg-surface p-card-lg";

export default function WriteForUsPage() {
  return (
    <main>
      <section className="hero-grid bg-warm">
        <div className="container-omh section-md">
          <div className="rv in rv-now">
            <Heading as="h1" size="display" title="Write for Us: Guest Post Guidelines" accent="Guest Post Guidelines" />
            <Split ratio="4/8" className="mt-7">
              <p className={text}>
                We are an award winning agency that provides online marketing help to businesses of all sizes. Our experienced team works
                diligently to provide the most effective strategies and tactics for successful digital campaigns. We pride ourselves on our
                unique approach to online marketing which leverages the latest trends and techniques in the industry.
              </p>
              <p className={text}>
                Our services include website design and development, SEO optimization, content strategy, email automation, paid search
                advertising, and social media management. Through our innovative processes, we can ensure a strong ROI while providing valuable
                insights into how your customers interact with your brand across multiple channels. We invest heavily in research and
                development to stay ahead of popular trends such as artificial intelligence (AI) and machine learning (ML). Our clients have
                seen immense success with our award-winning strategies over time; this has resulted in us being recognised by various
                organisations as an industry leader in digital marketing solutions.
              </p>
            </Split>
            <div className="mt-9">
              <Button href="#how-to-submit">How to Submit</Button>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-surface">
        <div className="container-omh section-md">
          <Reveal>
            <Heading title="What We’re Looking For" accent="Looking For" />
            <Split ratio="5/7" className="mt-header">
              <div className="h-full rounded-card bg-inverse p-card-lg text-oninverse">
                <h3 className="font-sans text-h4 font-semibold">Topics</h3>
                <CheckList items={topics} inverse className="mt-6" />
              </div>
              <div className="grid h-full">
                {standards.map(([title, body]) => (
                  <article key={title} className="grid content-center gap-x-8 gap-y-2 border-b border-line py-5 first:border-t sm:grid-cols-[1fr_2fr]">
                    <h3 className="font-sans text-h4 font-semibold">{title}</h3>
                    <p className={text}>{body}</p>
                  </article>
                ))}
              </div>
            </Split>
          </Reveal>
        </div>
      </section>

      <section className="bg-warm">
        <div className="container-omh section-md">
          <Reveal>
            <CardGrid cols={2}>
              <div className={card}>
                <Heading size="h3" title="Submission Requirements" accent="Requirements" />
                <p className={`mt-6 ${text}`}>
                  <strong className="text-ink">Formatting:</strong> Submit your article in a Word document or Google Docs format.
                </p>
                <p className={`mt-4 ${text}`}>
                  <strong className="text-ink">Images:</strong> If you include images, ensure they are high-quality and properly credited. Please
                  attach them separately.
                </p>
              </div>
              <div className={card}>
                <Heading size="h3" title="What We Don’t Accept" accent="Don’t Accept" />
                <ul className="mt-6 grid gap-3">
                  {refused.map((item) => (
                    <li key={item} className={`flex gap-3 ${text}`}>
                      <X aria-hidden className="mt-1.5 size-4 shrink-0 text-ink/50" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </CardGrid>
          </Reveal>
        </div>
      </section>

      <section id="how-to-submit" className="bg-inverse text-oninverse">
        <div className="container-omh section-md">
          <Reveal className="mx-auto max-w-[850px] text-center">
            <Heading title="How to Submit" accent="Submit" />
            <p className="mt-6 text-lead leading-relaxed text-oninverse/85">
              <strong>Please email your submission to</strong>{" "}
              <a
                href={`mailto:${EMAIL}?subject=${encodeURIComponent("Guest Post Submission – ")}`}
                className="tap-target font-semibold text-oninverse underline underline-offset-4 [overflow-wrap:anywhere]"
              >
                {EMAIL}
              </a>{" "}
              with the subject line “Guest Post Submission – [Your Topic]”.
            </p>
            <p className="mt-4 text-body leading-relaxed text-oninverse/72">
              Our editorial team will review your article, and if it meets our guidelines, we’ll get back to you.
            </p>
            <p className="mt-4 text-body leading-relaxed text-oninverse/72">We look forward to your contributions!</p>
          </Reveal>
        </div>
      </section>
    </main>
  );
}

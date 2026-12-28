import { InsightsArchive } from "@/components/insights/InsightsArchive";
import { InsightsSlider } from "@/components/insights/InsightsSlider";
import { Button } from "@/components/ui/Button";
import { FinalCta } from "@/components/ui/FinalCta";
import { Heading } from "@/components/ui/Heading";
import { getFeaturedInsights, getInsightTopics, getInsightsIndex } from "@/lib/sanity/insights";

/* A normal blog page with a modern touch (client, 28 Dec 2026): the hero with its slider, then topics, search and an even
   grid. The black search hero with a turning wall of covers and topic cards was "too much"; the page before it "too
   generic"; a separate featured section was moved into the slider. */

export async function InsightsHub({ topic = "", query = "", page = 1 }: { topic?: string; query?: string; page?: number }) {
  const [posts, topics, featured] = await Promise.all([getInsightsIndex(), getInsightTopics(), getFeaturedInsights()]);

  return (
    <>
      <section className="hero-grid overflow-x-clip bg-warm">
        <div className="container-omh section-hero">
          {/* The first screen: the same fade as <Reveal>, but from the first paint instead of after the JavaScript. */}
          <div className="rv in rv-now grid items-center gap-x-12 gap-y-10 lg:grid-cols-[3fr_2fr]">
            <div>
              <Heading as="h1" label="Insights" title="Practical thinking for better marketing decisions" accent="better marketing decisions" accentClassName="block text-amber-deep" />
              <p className="mt-6 max-w-2xl text-lead leading-relaxed text-ink/75">
                Plain-English guidance on websites, SEO, paid media and digital growth, written to help you judge options, ask
                better questions and choose the clearest next step.
              </p>
              <Button href="#archive" className="mt-8">Browse all articles</Button>
            </div>
            {/* The editor's picks first, then the newest. */}
            <InsightsSlider posts={[...featured.slice(0, 4), ...posts.filter((post) => !post.featured).slice(0, 4)]} />
          </div>
        </div>
      </section>
      <InsightsArchive
        entries={posts}
        topics={topics}
        activeTopic={topics.some((candidate) => candidate.slug === topic) ? topic : ""}
        initialQuery={query.trim()}
        initialPage={Math.max(1, Math.floor(page))}
      />
      <FinalCta title="Need help applying this to your business?" titleAccent="applying this to your business?" />
    </>
  );
}

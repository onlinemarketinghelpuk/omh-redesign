import { InstagramCarousel } from "@/components/InstagramCarousel";
import { getInstagramReels } from "@/lib/instagram";
import { company } from "@/lib/content/nav";
import { Heading } from "@/components/ui/Heading";

const profileUrl = company.socials.find((s) => s.label === "Instagram")!.href;
const handle = new URL(profileUrl).pathname.replaceAll("/", "");

// Drop <InstagramFeed /> on any page. It always has reels to show: see the snapshot in lib/instagram.ts.
export async function InstagramFeed() {
  const reels = await getInstagramReels();

  return (
    <section className="section-md bg-inverse text-oninverse">
      <Heading title="Latest reels from our Instagram" accent="our Instagram" accentClassName="text-amber" className="container-omh text-center" />
      {/* Outside the container, so on phones the side cards run to the screen edge instead of being cut at the gutter. */}
      <InstagramCarousel reels={reels} profileUrl={profileUrl} handle={handle} />
    </section>
  );
}

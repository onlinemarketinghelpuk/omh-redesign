/*
  /ai-ugc-video-ads. 21 Dec 2026: sections from the client's "Ai UGC draft" blueprint (competitor-analysed) and
  keywords from "AI_UGC_Service_Page_Keywords" (primary "ai ugc video ads"; H2s follow its placement map). The draft
  is a brief, not finished copy: the wording here is ours, its figures are the client's.

  Open items (client to confirm):
  - Package prices: the draft says $XXX, so the table shows "Quote on request" until real prices arrive.
  - Currency: the draft's cost figures lost their symbol in the PDF; shown in £ for the UK market.
  - Revisions: the draft's comparison said "Instant, unlimited" but its plans say 2 revision rounds; the table now
    matches the plans.
  - Timelines: hero "3–7 days" vs process "full batch in 7–9 days"; both kept as the client wrote them.
  - Compliance claims (FTC, TikTok, Meta, EU AI Act) are the client's; no source given.
  - Keywords (22 Dec 2026): the client asked for every missing term from the keyword document to be added. They sit
    in: hero eyebrow (ugc agency uk), industries body (ugc marketing agency), process body (ugc production agency),
    platforms body (ugc facebook ads), product capability (product holding ugc video ad ai) and four FAQ answers
    (ugc content agency, hire ugc creators uk, ugc video agency, ugc ads agency). Keep them when editing copy.
  - 22 Dec 2026: the client removed the comparison and packages sections from the page. Their data (`comparison`,
    `packages`) stays here: the problem card reads `comparison.rows`, and the sections may come back. Copy elsewhere
    no longer names the plans (reworded the same day); it speaks of batches instead.
  - No sample videos, client logos or UGC testimonials yet: every video slot (`reel`) shows an illustrative poster
    until its `src` is set, and the reviews band uses the site's published reviews.
  - 22 Dec 2026: client found the first build too generic. Layouts now borrow from the three reference sites
    (ltx.io AI UGC generator, influee.co/gb, convrt.studio UGC agency): fanned phones, video reel, figure bento,
    hook-test diagram, stepper with panels. Colours and fonts stay the site's.
*/

export const aiUgcVideoAds = {
  path: "/ai-ugc-video-ads",
  seo: {
    title: "AI UGC Video Ads for Ecommerce | OMH",
    description:
      "Get scroll-stopping AI UGC video ads built for ecommerce and DTC brands. Authentic, conversion-focused creatives for Meta, TikTok and YouTube Shorts ads.",
    ogTitle: "AI UGC Video Ads That Convert for Ecommerce & DTC Brands",
    ogDescription: "10–100 ad-ready AI UGC videos in 3–7 days. No creators, no cameras, no delays. Built for Meta, TikTok and YouTube Shorts.",
  },
  breadcrumb: [
    { name: "Home", href: "/" },
    { name: "AI UGC Video Ads", href: "/ai-ugc-video-ads" },
  ],

  hero: {
    eyebrow: "AI UGC agency UK for ecommerce brands",
    title: "AI UGC video ads that convert for ecommerce & DTC brands",
    titleAccent: "convert",
    body: "10–100 ad-ready videos in 3–7 days. No creators. No cameras. No delays. We script, produce and deliver UGC style ads with AI spokespeople, built to test fast on Meta, TikTok and YouTube Shorts.",
    primary: { label: "Book a call", href: "/book-a-consultation" },
    secondary: { label: "See the ad formats", href: "#formats" },
    stats: [
      ["Videos per batch", "10–100"],
      ["Delivery", "3–7 days"],
      ["Languages", "20–75+"],
    ] as [string, string][],
    highlights: [
      ["10–100 videos per batch", "Ad-ready AI UGC video ads for every product, delivered in 3–7 days instead of weeks of creator shoots."],
      ["Test 10+ hooks per product", "Scripts come with A/B hooks, so you find winners faster without paying for a re-shoot."],
      ["20–75+ languages", "Take a winning ad into new markets with the same avatar, message and visuals."],
    ] as [string, string][],
  },

  /* Video slots, one per ad format (same order as formats.items).
     STAND-IN FOOTAGE: these are free stock clips from mixkit.co (Mixkit Free License), hotlinked so the layout can
     be judged with moving video. They show real people, not AI output, so they MUST be replaced with OMH's own AI
     UGC videos before the page goes live: put files in /public/video/ai-ugc/ and change `src` (and `hd`). */
  reel: [
    { tag: "Product review", industry: "Beauty & skincare", id: 42323 },
    { tag: "Unboxing", industry: "Unboxing products", id: 42135 },
    { tag: "Problem-solution", industry: "Beauty & skincare", id: 51187 },
    { tag: "Before/after", industry: "Beauty & skincare", id: 51186 },
    { tag: "How-to-use", industry: "SaaS & apps", id: 42133 },
    { tag: "Founder spokesperson", industry: "Electronics & gadgets", id: 34486 },
    { tag: "Comparison", industry: "Electronics & gadgets", id: 40028 },
    { tag: "Objection handling", industry: "Fitness & sports", id: 41290 },
    { tag: "Day-in-the-life", industry: "Beauty & skincare", id: 40557 },
    { tag: "Seasonal launch", industry: "Home & lifestyle", id: 42137 },
  ].map((item) => ({
    ...item,
    src: `https://assets.mixkit.co/videos/${item.id}/${item.id}-360.mp4`,
    hd: `https://assets.mixkit.co/videos/${item.id}/${item.id}-720.mp4`,
  })),
  standInNote: "Sample footage shown for layout. Our AI UGC samples replace it before launch.",

  proof: {
    label: "Built for Shopify, WooCommerce & DTC brands",
    items: ["Shopify", "WooCommerce", "DTC brands", "Meta Ads", "TikTok Ads", "YouTube Shorts"],
  },

  problems: {
    eyebrow: "Why creator UGC stalls",
    title: "Scaling ads with UGC shouldn't mean scaling headaches",
    titleAccent: "scaling headaches",
    body: "Traditional UGC works, until you need more of it. These are the walls ecommerce brands hit when they try to scale ads with UGC from human creators.",
    // [figure, title, body]: the figure is the draft's own number for that pain point.
    items: [
      ["7–21 days", "Creators are slow", "Hiring real UGC creators takes 7–21 days per round, before you've tested a single hook."],
      ["£200–£500", "And expensive", "That's the usual cost per video from a human creator, so every test is a gamble."],
      ["2 weeks", "Creative fatigue kills ROAS", "Even a winning ad wears out in about two weeks. Without new creatives, cost per purchase climbs."],
      ["1 language", "Multilingual is near impossible", "One creator, one language. New markets mean new creators, all to keep on brand."],
      ["10+ hooks", "No time to test", "Testing 10+ hooks per product is how winners are found, but few teams can produce that many native UGC ads."],
    ] as [string, string, string][],
    admin: ["More creators", "More briefs", "More chasing", "More revisions"],
  },

  industries: {
    eyebrow: "UGC for ecommerce",
    title: "UGC video ads for Shopify & DTC stores",
    titleAccent: "Shopify & DTC stores",
    body: "As a UGC marketing agency for ecommerce, we make UGC product ads for the categories where native, people-first video sells best.",
    items: [
      ["sparkles", "Beauty & skincare"],
      ["shirt", "Fashion & apparel"],
      ["cpu", "Electronics & gadgets"],
      ["sofa", "Home & lifestyle"],
      ["dumbbell", "Fitness & sports"],
      ["gem", "Jewellery & accessories"],
      ["package", "Unboxing products"],
      ["app", "SaaS & apps"],
    ] as [string, string][],
  },

  formats: {
    eyebrow: "UGC ad creatives",
    title: "UGC video ad creatives that convert",
    titleAccent: "that convert",
    body: "Pick the formats that suit your funnel. Each batch can mix them, so you test angles, not just thumbnails.",
    items: [
      ["Product review / testimonial", "An AI spokesperson shares what they like about the product, in a natural, to-camera style."],
      ["Unboxing / first impression", "The reveal moment: packaging, first look and first reaction."],
      ["Problem-solution", "Open on the pain point, land on your product as the fix."],
      ["Before/after", "Show the change your product makes, framed within ad platform rules."],
      ["How-to-use / demo", "A quick walkthrough that answers 'how does it work?' before it's asked."],
      ["Founder spokesperson", "Your brand story told to camera, without booking a shoot."],
      ["Comparison ad", "Your product against the usual alternative, point by point."],
      ["Retargeting / objection handling", "Short answers to the doubts that stop a cart from checking out."],
      ["Routine / day-in-the-life", "Your product placed naturally into a daily routine."],
      ["Seasonal / launch campaign", "Fresh creatives for launches, sales and peak trading dates."],
    ] as [string, string][],
  },

  capabilities: {
    eyebrow: "AI UGC ads",
    title: "What AI makes possible that a film shoot can't",
    titleAccent: "a film shoot can't",
    rows: [
      {
        kind: "product",
        tab: "Product in hand",
        stat: ["Built from", "Your product photos"] as [string, string],
        title: "Product-in-hand AI UGC video ads",
        body: "Want a product holding UGC video ad? AI makes it possible. We build product-in-hand scenes from your product photos or samples, so the real product, label and packaging appear on screen.",
        points: ["Built from your product photos or samples", "Real label and packaging on screen", "Product B-roll cut into every video"],
      },
      {
        kind: "hooks",
        tab: "Hook testing",
        stat: ["Script variations per product", "5–10"] as [string, string],
        title: "One script, several hooks. Then you learn",
        body: "The first seconds decide whether an ad is watched. Each script is written with A/B hooks, so you test openings against each other in one batch instead of waiting on a re-shoot.",
        points: ["5–10 script variations per product", "A/B hooks built into batches of 30 videos or more", "Same avatar, same offer: only the hook changes"],
        hooks: ["POV: you finally found…", "Stop scrolling if you…", "Nobody told me that…"],
      },
      {
        kind: "languages",
        tab: "Languages",
        stat: ["Languages per ad", "20–75+"] as [string, string],
        title: "The same ad in 20–75+ languages",
        body: "Take a winning ad into a new market without finding a new creator for it. The avatar, message and visuals stay on brand in every language.",
        points: ["No new creators, no re-shoots", "Brand-controlled in every market", "Scoped and quoted with your batch"],
        languages: ["English", "Deutsch", "Français", "Español", "Italiano", "Nederlands", "Polski", "Português", "العربية", "日本語"],
      },
    ],
  },

  process: {
    eyebrow: "How it works",
    title: "From brief to ad-ready UGC, step by step",
    titleAccent: "ad-ready UGC",
    body: "How we create UGC ads with AI: as your UGC production agency, we run a clear UGC video production process, with your approval before anything is rendered.",
    timeline: "First cut in 3–5 days. Full batch in 7–9 days.",
    cta: "Book a call to start your brief",
    // [title, body, who acts, panel rows shown beside the step]
    steps: [
      { title: "Brief", body: "Share your product URL or upload photos, and tell us about your target audience.", who: "You", panel: ["Product URL", "Product photos", "Target audience"] },
      { title: "Script & hooks", body: "We write 5–10 script variations with tested hook structures. You approve them.", who: "We write, you approve", panel: ["Script 1 · Hook A", "Script 1 · Hook B", "Script 2 · Hook A", "Script 3 · Hook A"] },
      { title: "Avatar selection", body: "Pick AI avatars that match your buyer persona. We recommend options based on your niche.", who: "You pick", panel: ["Avatar 1", "Avatar 2", "Avatar 3", "Avatar 4", "Avatar 5", "Avatar 6"] },
      { title: "Production", body: "AI video render, product B-roll, captions, music and colour grade.", who: "We produce", panel: ["AI video render", "Product B-roll", "Captions", "Music", "Colour grade"] },
      { title: "Delivery", body: "Ad-ready files in every format you need. Optional: we launch them directly in your Meta or TikTok ad account.", who: "We deliver", panel: ["9:16 · TikTok, Reels, Shorts", "1:1 · Feed", "16:9 · YouTube, PMax"] },
    ],
  },

  comparison: {
    eyebrow: "AI UGC vs traditional UGC",
    title: "AI-powered UGC ads at scale",
    titleAccent: "at scale",
    body: "How AI UGC ads compare with hiring UGC creators for the same job.",
    columns: ["", "Traditional UGC", "AI UGC (our service)"],
    rows: [
      ["Cost per video", "£200–£500", "£29–£100"],
      ["Delivery", "7–21 days", "3–7 days"],
      ["Revisions", "Re-shoot needed", "Quick re-renders, no re-shoot"],
      ["Languages", "1 per creator", "20–75+"],
      ["A/B testing", "Expensive, slow", "Built-in batch mode"],
      ["Scale", "Linear cost", "Flat cost per batch"],
      ["Consistency", "Varies by creator", "Brand-controlled"],
    ] as [string, string, string][],
  },

  packages: {
    eyebrow: "Packages",
    title: "Buy UGC videos in batches: get ad-ready UGC, start today",
    titleAccent: "start today",
    body: "Three packs and a custom plan. Prices depend on formats, languages and volume, so we confirm yours on a short call.",
    tiers: [
      { name: "Starter", videos: "10 videos", includes: "Scripts, 2 avatars, 2 formats", price: "Quote on request", cta: "Get started" },
      { name: "Growth", videos: "30 videos", includes: "Scripts, 5 avatars, all formats, A/B hooks", price: "Quote on request", cta: "Get started" },
      { name: "Scale", videos: "50–100 videos", includes: "Everything in Growth, plus an ad management option", price: "Monthly, quote on request", cta: "Book a call" },
      { name: "Custom", videos: "Ongoing / white-label", includes: "Monthly retainer, multilingual", price: "Contact us", cta: "Contact us" },
    ],
    notes: [
      "Every plan includes: scripts, professional sound, 2 revision rounds, full commercial rights.",
      "No monthly lock-in on starter packs.",
    ],
  },

  platforms: {
    eyebrow: "Platforms",
    title: "Built for Meta, TikTok & YouTube Shorts",
    titleAccent: "Meta, TikTok & YouTube Shorts",
    body: "Every video is cut to the specs, safe zones and lengths of the placement it runs in, from UGC Facebook ads and UGC Meta ads to TikTok UGC ads.",
    // [platform, body, frame shape drawn on the card]
    items: [
      ["Meta Ads", "UGC Facebook ads and Instagram Reels, Stories and Feed.", "9/16"],
      ["TikTok Ads", "Native 9:16 TikTok UGC ads with on-screen captions.", "9/16"],
      ["YouTube Shorts", "Vertical cuts with a hook in the first second.", "9/16"],
      ["Google PMax", "Video assets sized for Performance Max campaigns.", "16/9"],
      ["Amazon Sponsored Brand Video", "Short product videos for Sponsored Brands placements.", "16/9"],
      ["Shopify product pages", "Product-page video that answers questions before checkout.", "1/1"],
    ] as [string, string, string][],
  },

  compliance: {
    eyebrow: "Compliance & disclosure",
    title: "AI UGC you can run with confidence",
    titleAccent: "with confidence",
    body: "Native UGC ads only work if the platforms keep running them. We build disclosure in from the start.",
    points: [
      "FTC compliance: AI avatars are labelled as AI spokespersons, never fake customers",
      "TikTok AI label requirement met",
      "Meta AI content detection compliant",
      "EU AI Act Article 50 (for European clients)",
      "Full commercial rights on all videos",
    ],
  },

  faq: {
    eyebrow: "FAQ",
    title: "AI UGC video ads: your questions answered",
    titleAccent: "questions answered",
    items: [
      { q: "What is OMH AI UGC?", a: "It's our done-for-you AI UGC video ad service for ecommerce and DTC brands. As your UGC content agency, we write the scripts, produce UGC style videos with AI spokespeople and your product, and deliver ad-ready files for Meta, TikTok, YouTube Shorts and more." },
      { q: "How much does it cost?", a: "Batches start at 10 videos and scale to 50–100 a month. The price depends on the number of videos, formats and languages, so we confirm it on a short call. Brands that hire UGC creators UK-wide usually pay £200–£500 a video; AI UGC typically costs £29–£100 a video." },
      { q: "How long does delivery take?", a: "Most batches are delivered in 3–7 days. You'll see a first cut in 3–5 days, and larger batches are complete in 7–9 days." },
      { q: "Do the videos look like real people?", a: "Our AI avatars are realistic, natural-looking presenters. They are always presented as AI spokespersons, never as real customers, so your ads stay within platform and advertising rules." },
      { q: "Can I use these in paid ads (Meta, TikTok)?", a: "Yes. Every video is made for paid placements on Meta (Facebook and Instagram), TikTok, YouTube Shorts, Google PMax and Amazon, and carries the AI disclosure those platforms require." },
      { q: "Can I get product-in-hand videos?", a: "Yes. Product-in-hand videos are one of our most requested formats. We build them from your product photos or samples so the real product, label and packaging appear on screen." },
      { q: "Do you write the scripts?", a: "Yes. As a UGC video agency, we write 5–10 script variations per product using tested hook structures, and nothing goes into production until you've approved them." },
      { q: "What do I need to provide to start?", a: "A product URL or product photos, and a short note on your target audience. If you have brand guidelines, past winning ads or claims you can and can't make, send those too." },
      { q: "Can I get multilingual versions?", a: "Yes. We can produce the same ad in 20–75+ languages, which is far quicker than hiring a creator for each market. Multilingual work is scoped and quoted with your batch." },
      { q: "Do I own the videos? (Rights)", a: "Yes. Every batch comes with full commercial rights, so you can run the videos as ads, on product pages and on social for as long as you like." },
      { q: "How many revisions do I get?", a: "Every batch includes 2 revision rounds. Because nothing needs re-filming, changes are re-rendered quickly." },
      { q: "Do you run the ads too, or just make the videos?", a: "Both. We work as a UGC ads agency as well as a production team: most clients take the videos and run them in-house, but larger monthly batches (50–100 videos) come with an ad management option, and we can launch the videos directly in your Meta or TikTok ad account. See our [paid social advertising](/social-media-paid-advertising) service." },
    ],
  },

  related: {
    title: "Services that pair with AI UGC",
    links: [
      { title: "Paid Social Advertising", href: "/social-media-paid-advertising", body: "Run your UGC video ads on Meta and TikTok with a team that tests creatives weekly." },
      { title: "Facebook Marketing", href: "/facebook-marketing-agency", body: "Facebook and Instagram campaigns built around fresh creative." },
      { title: "Ecommerce SEO", href: "/ecommerce-seo-services", body: "Grow organic sales alongside your paid ads." },
      { title: "Shopify Development", href: "/shopify-development", body: "Product pages built to convert the traffic your ads send." },
    ],
  },

  final: {
    // "buy ugc videos" lived in the packages heading; it sits here since that section was removed (22 Dec 2026).
    title: "Buy UGC videos that are ad-ready for your next campaign",
    titleAccent: "ad-ready",
  },
};

/*
  /ai-ugc-video-ads. 21 Dec 2026: sections from the client's "Ai UGC draft" blueprint (competitor-analysed) and
  keywords from "AI_UGC_Service_Page_Keywords" (primary "ai ugc video ads"; H2s follow its placement map). The draft
  is a brief, not finished copy: the wording here is ours, its figures are the client's.

  Open items (client to confirm):
  - Package prices: the draft says $XXX, so the table shows "Quote on request" until real prices arrive.
  - Currency: the draft's cost figures lost their symbol in the PDF; shown in £ for the UK market.
  - Revisions: the draft's comparison said "Instant, unlimited" but its plans say 2 revision rounds; the table now
    matches the plans.
  - Timelines: "3–7 days" everywhere, but the delivery FAQ still says larger batches take 7–9 days; the client removed the
    chip that said so on 27 Dec 2026.
  - Keywords (22 Dec 2026): the client asked for every missing term from the keyword document to be added. They sit
    in: the first FAQ answer (ugc agency uk; it was the hero eyebrow until 23 Dec 2026), industries body (ugc marketing agency),
    platforms body (ugc facebook ads) and six FAQ answers (ugc production agency, product holding ugc video ad ai, ugc content agency, hire
    ugc creators uk, ugc video agency, ugc ads agency). Keep them when editing copy.
  - 22 Dec 2026: the client removed the packages section from the page. Its data (`packages`) stays here, as it may
    come back. Copy elsewhere no longer names the plans (reworded the same
    day); it speaks of batches instead.
  - No sample videos, client logos or UGC testimonials yet: every video slot (`reel`) shows an illustrative poster
    until its `src` is set, and the reviews band uses the site's published reviews.
  - 22 Dec 2026: client found the first build too generic. Layouts now borrow from the three reference sites
    (ltx.io AI UGC generator, influee.co/gb, convrt.studio UGC agency): fanned phones, video reel, figure bento,
    hook-test diagram, stepper with panels. Colours and fonts stay the site's.
  - 22 Dec 2026, second PDF ("Ai UGC draft - Google Docs": reference screenshots of sparkugc.com, billo.app and
    creatify.ai): `process` became a pathway with pictures, `industries` a tabbed reel, `comparison` is back, and
    `compliance` now answers "Is AI UGC allowed in ads?". The wording is ours, not theirs, and their figures and customer names are not used.
  - 23 Dec 2026, "AI ugc draft V2" PDF (the page before it is at /ai-ugc-video-ads-oldv1): the hero's last words change
    one by one and its main button became a free offer; the curved slider and the "What AI makes possible" tabs are gone;
    `problems` has the client's copy; `platforms` is a canvas of phones; `ways` replaced the agency comparison; `offer`
    and `launch` are new; the avatar section moved to the end with a new message. Copy in `problems`, `ways` and `offer`
    is the client's, word for word. It says "29+ languages", so every "20–75+" on the page became 29+.
  - 27 Dec 2026: the client removed the ten ad formats ("UGC ad creatives") and the timing chips over the steps, and
    rewrote `process`; "ugc production agency" moved from its text to the FAQ answer on what we need to start.
  - 27 Dec 2026, second round: NO FULL STOPS ON ANY HEADING of this page, step lines included. The compliance section
    became one FAQ answer, `platforms` ten phones sliding without end through vibiz's canvas, and the free-video section sits after "What we do".
  - Free offers (1 ad in the hero, it was 5 until 28 Dec 2026, and 1 video in the free-video section) are the client's; the terms (who qualifies, how long) are not agreed yet, so
    the page states none. Each link carries ?offer=…, which the enquiry email shows in its "page" line.
*/

/* One video. `poster` is the still shown until it plays (and instead of it for people who ask for reduced motion). */
export type UgcClip = { src: string; poster?: string };

// Stand-in stock from mixkit.co (see `reel`). An OMH clip is written { src: "/video/ai-ugc/hero-01.mp4", poster: "/video/ai-ugc/hero-01.webp" }.
const mixkit = (id: number, size: 360 | 720 = 360): UgcClip => ({
  src: `https://assets.mixkit.co/videos/${id}/${id}-${size}.mp4`,
  // Through the image optimiser: WebP or AVIF instead of Mixkit's JPG.
  poster: `/_next/image?url=${encodeURIComponent(`https://assets.mixkit.co/videos/${id}/${id}-thumb-${size}-0.jpg`)}&w=${size === 720 ? 1920 : 640}&q=90`,
});

/* The video and picture slots of the hero, the service video and the closing section. THE CLIENT IS SENDING THE REAL
   VIDEOS AND AVATARS: put the files in /public/video/ai-ugc/ and swap the entries here; nothing else needs to change. */
export const aiUgcMedia = {
  // 1. Hero background: rows of silent looping clips, [clip, width / height of its tile]. Any number of rows and tiles;
  //    a row always fills the width. Rows past the bottom of the hero are not loaded. (Reference: yulivanai.com)
  hero: [
    [[mixkit(49141), 16 / 9], [mixkit(42323), 3 / 4], [mixkit(44119), 4 / 3], [mixkit(40028), 1]],
    [[mixkit(51186), 1], [mixkit(50488), 16 / 9], [mixkit(52079), 9 / 16], [mixkit(41272), 4 / 3]],
    [[mixkit(10442), 4 / 3], [mixkit(42316), 3 / 4], [mixkit(50426), 16 / 9], [mixkit(34486), 1]],
    [[mixkit(51187), 3 / 4], [mixkit(50406), 16 / 9], [mixkit(42137), 4 / 3], [mixkit(42133), 9 / 16]],
    [[mixkit(41290), 1], [mixkit(42135), 3 / 4], [mixkit(33201), 16 / 9], [mixkit(40557), 1]],
  ] as [UgcClip, number][][],

  // 2. The service video: one 16:9 film in a frame, with a sound button. (Reference: higgsfield.ai/marketing-studio-intro)
  showcase: {
    eyebrow: "Service video",
    label: "AI UGC service video",
    clip: mixkit(50422, 720),
  },

  // 3. The free-video section, after "What we do": portrait stills (9:16) that follow the mouse behind the free-video offer.
  //    (Reference for the movement: sparkugc.com; for the message: convrt.studio)
  avatars: {
    eyebrow: "Free AI UGC video",
    title: "Your first AI UGC",
    titleAccent: "video is free",
    body: "Send us your product link. We'll write the script, match an AI avatar to your buyer and make one video, so you can judge us on the work.",
    primary: { label: "Get your 1 free video", href: "/book-a-consultation?offer=1-free-video" },
    secondary: { label: "Ask a question first", href: "/contact-us" },
    images: [42323, 2963, 51183, 43270, 51252, 39813, 42306, 40028, 41290, 42308].map((id) => mixkit(id).poster!),
  },

  // The three product photos in the "Brief" step's picture.
  productPhotos: [50406, 51187, 50426].map((id) => mixkit(id).poster!),
};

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
    // Replaced the eyebrow (client, 23 Dec 2026; reference: billo.app).
    expertsIn: "Experts in",
    platforms: ["Meta", "TikTok", "Shorts"] as const,
    // The title ends in one of `titleWords`, which change one by one (client, 23 Dec 2026; reference: convrt.studio).
    title: ["AI UGC video ads that", "convert for"], // two lines from 640px up (client, 27 Dec 2026)
    titleWords: ["Ecommerce", "DTC Brands", "SaaS & Apps"], // capitals: client, 28 Dec 2026
    body: "10–100 ad-ready videos in 3–7 days. No creators. No cameras. No delays. We script, produce and deliver UGC style ads with AI spokespeople, built to test fast on Meta, TikTok and YouTube Shorts.",
    primary: { label: "Get 1 free UGC ad", href: "/book-a-consultation?offer=1-free-ugc-ad" },
    secondary: { label: "Explore videos", href: "#industries" },
  },

  /* Video slots, one per ad format.
     STAND-IN FOOTAGE: these are free stock clips from mixkit.co (Mixkit Free License), hotlinked so the layout can
     be judged with moving video. They show real people, not AI output, so they MUST be replaced with OMH's own AI
     UGC videos before the page goes live: put files in /public/video/ai-ugc/ and change `src`. */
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
    { tag: "Seasonal launch", industry: "Unboxing products", id: 42137 },
  ].map((item) => ({ ...item, ...mixkit(item.id) })),

  proof: {
    label: "Built for Shopify, WooCommerce & DTC brands",
    items: ["Shopify", "WooCommerce", "DTC brands", "Meta Ads", "TikTok Ads", "YouTube Shorts"],
  },

  // The client's copy, word for word; ** marks the words set in bold.
  problems: {
    eyebrow: "The creator problem",
    title: "Good brands deserve better ad creatives",
    titleAccent: "better ad creatives",
    body: [
      "Most ecommerce brands are stuck paying **£200 to £500 per UGC video**, waiting **2 to 3 weeks per round**, and hoping the hook works. It rarely does on the first try.",
      "Winning ads fatigue in **about 2 weeks**. You need fresh creatives constantly. Your creator pipeline can't keep up.",
      "You focus on scaling. We'll handle the creatives.",
    ],
    image: { src: "/images/ai-ugc/creator-late-night.webp", alt: "A tired marketer at a laptop late at night, with ad alerts, overdue briefs, urgent messages, unpaid creator invoices and creator videos crowding in around the desk" },
    /* What piles up on her (client, 28 Dec 2026: "it should feel like she is in very stress"), in the words of their own SVGs.
       Each place is a CSS inset (top right bottom left): over the wide picture, then over the tall one phones get. */
    alerts: [
      { icon: "gmail", title: "Gmail", text: "Urgent revision required", at: "3% auto auto 7%", phone: "1.5% auto auto -2%", size: 0.94 },
      { icon: "facebook", title: "Facebook Ads", text: "Campaign performance alert", at: "17% auto auto -2%", phone: "14% auto auto -2%", size: 1.06 },
      { icon: "tiktok", title: "TikTok Ads", text: "Ad review required", at: "32.5% auto auto 12%", phone: "75% -2% auto auto", size: 0.9 },
      { icon: "saas", title: "SaaS Products", text: "New customer feedback", at: "46% auto auto -2%", phone: "71% auto auto -2%", size: 0.98 },
      { icon: "overdue", title: "Overdue brief", text: "Winter campaign launch", at: "7% -2% auto auto", phone: "1.5% -2% auto auto", size: 1.06, urgent: true },
      { icon: "reminder", title: "Reminder", text: "Creator brief past due", at: "22.5% 7% auto auto", phone: "14.5% -2% auto auto", size: 0.94, urgent: true },
      { icon: "slack", title: "#creator-campaigns", text: "We need approval on the draft ASAP", at: "38% -2% auto auto", phone: "57.5% -2% auto auto", size: 1.06, count: 1 },
      { icon: "invoice", title: "Creator invoice", text: "Past due", at: "auto auto 7% -2%", phone: "auto auto 2% -2%", size: 1.02, urgent: true },
    ] as { icon: string; title: string; text: string; at: string; phone: string; size: number; urgent?: boolean; count?: number }[],
    // Behind them, a little out of focus: the client's own invoices, brief and creator videos. `w` is percent of the picture.
    behind: [
      { file: "creator-invoice", at: "2% auto auto 30%", w: 15, tilt: 9 },
      { file: "invoice-deliverables", at: "28% auto auto -4%", w: 15, tilt: -10 },
      { file: "reel-1", at: "-5% auto auto 49%", w: 11.5, tilt: 4 },
      { file: "creator-brief", at: "-4% 15% auto auto", w: 15, tilt: -8 },
      { file: "reel-2", at: "17% -3% auto auto", w: 12.5, tilt: 7 },
      { file: "invoice-overdue", at: "56% 5% auto auto", w: 16, tilt: 10 },
      { file: "reel-3", at: "52% 20% auto auto", w: 11.5, tilt: -6 },
    ],
  },

  industries: {
    eyebrow: "Explore the videos",
    title: "UGC video ads for Shopify & DTC stores",
    titleAccent: "Shopify & DTC stores",
    body: "As a UGC marketing agency for ecommerce, we make UGC product ads for the categories where native, people-first video sells best. Pick yours to see the style.",
    // Three 9:16 clips each (any number works). STAND-IN STOCK, like everything from mixkit(): swap for OMH's own.
    items: [
      { icon: "sparkles", name: "Beauty & skincare", clips: [51186, 51185, 51187] },
      { icon: "shirt", name: "Fashion & apparel", clips: [49939, 41491, 41489] },
      { icon: "cpu", name: "Electronics & gadgets", clips: [41173, 51772, 39832] },
      { icon: "dumbbell", name: "Fitness & sports", clips: [52079, 5065, 32635] },
      { icon: "gem", name: "Jewellery & accessories", clips: [3672, 50782, 50784] },
      { icon: "package", name: "Unboxing products", clips: [42135, 42137, 42164] },
      { icon: "app", name: "SaaS & apps", clips: [42133, 41174, 43270] },
    ].map((item) => ({ ...item, clips: item.clips.map((id) => mixkit(id, 720)) })),
  },

  /* What we offer: the client's copy, word for word (reference: convrt.studio, "What we offer"). `cta` and `note` are
     ours; the cards point at the part of the site that shows each service, as none has its own page. */
  offer: {
    eyebrow: "What we offer",
    title: "AI video creative for paid and organic social",
    titleAccent: "paid and organic social",
    cards: [
      { icon: "ads", title: "AI UGC video ads", body: "AI-generated UGC ads built to capture attention and test creative angles at scale.", tags: ["AI UGC", "Hook Testing", "From £29"], cta: "See where they run", href: "#platforms" },
      { icon: "app", title: "SaaS & app videos", body: "Product demos, explainers and video ads that make your software easier to understand.", tags: ["Product Demos", "Explainers", "Video Ads"], cta: "Watch the videos", href: "#industries" },
      { icon: "presenter", title: "Spokesperson videos", body: "AI presenters for ads, demos and brand messages. Multilingual, on-brand, no scheduling.", tags: ["AI Presenters", "Multilingual", "Brand Messages"], cta: "See how it works", href: "#how-it-works" },
      { icon: "social", title: "Organic social video", body: "Scroll-stopping content for TikTok, Reels and Shorts. Planned, produced and delivered.", tags: ["Organic Video", "Short-Form", "Content Planning"], cta: "Explore social media", href: "/social-media-marketing-services" },
    ],
    note: { title: "Not sure where to start?", body: "Tell us what you sell and we'll suggest the videos to make first.", cta: { label: "Book a call", href: "/book-a-consultation" } },
  },

  // The client's copy, word for word (27 Dec 2026).
  process: {
    eyebrow: "How we work",
    title: "From product link to scroll-stopping UGC in 5 steps",
    titleAccent: "scroll-stopping UGC",
    body: "Five clear steps, with most batches delivered in 3–7 days. Nothing is rendered until you approve it.",
    cta: "Book a call to start your brief",
    hooks: ["POV: you finally found…", "Stop scrolling if you…", "Nobody told me that…"],
    // `panel`: the words in the step's picture.
    steps: [
      { title: "Your Brief", lead: "First, we get to know your brand", body: "Share your story, brand rules, product details, your audience and your goals. We'll learn how your brand speaks and what your buyers need to hear.", panel: ["Product URL", "Product photos", "Target audience"] },
      { title: "Research + Hook Scripting", lead: "Hooks built on what buyers care about", body: "We study your market and competitors to find the best angles. Then we write script variations for you to compare.", panel: ["Script 1 · Hook A", "Script 1 · Hook B", "Script 2 · Hook A"] },
      { title: "Your Decision", lead: "You choose the script and the face", body: "Approve your favourite scripts and pick an AI avatar that suits your buyer. Production starts only when you say yes.", panel: ["Script 1 · Hook A", "Approved"] },
      { title: "Editing & Production", lead: "Your product on screen, no filming day", body: "We render your avatar with your real product, then edit in captions, music and B-roll. You'll see a first cut in 3–5 days.", panel: ["Avatar", "Your product", "Captions", "Music", "B-roll"] },
      { title: "Review + Publish", lead: "Happy with it? It's ready to post", body: "Watch each video and tell us what to change. You get 2 revision rounds, with no re-shoot. We then send the final files in 9:16, 1:1 and 16:9, for you to publish or for us to post for you.", panel: ["9:16 · TikTok, Reels, Shorts", "1:1 · Feed", "16:9 · YouTube, PMax"] },
    ],
  },

  /* From an approved video to a live ad (client's PDF, "Process Ads (After How it works)"; layout reference: noovid's
     integrations section). The title, the body and "We launch" are the client's words (28 Dec 2026), the rest ours. No results figures:
     there are none to show yet. */
  launch: {
    eyebrow: "Ad launch process",
    title: "From approved video to live on Meta and TikTok Ads",
    titleAccent: "live on Meta and TikTok Ads",
    body: "Your AI UGC videos are ready to post. Share them yourself, or let us launch them in your own Meta or TikTok ad account.",
    results: { title: "Ad results", measure: "Sales", winner: "Winner", next: "Next batch" },
    steps: [
      ["You approve", "Watch every video and ask for changes. Nothing goes live until you say yes."],
      ["We launch", "We load your videos into your Meta or TikTok account. You keep control of the account and the ad spend."],
      ["Winners shape the next batch", "We see which hooks and avatars bring in sales, and make more of those."],
    ] as [string, string][],
    cta: { label: "Plan your first launch", href: "/book-a-consultation" },
  },

  comparison: {
    eyebrow: "AI UGC vs traditional UGC",
    title: "AI UGC or human creators? Cost and speed compared",
    titleAccent: "Cost and speed",
    body: "How AI-powered UGC ads at scale compare with hiring UGC creators for the same job. Plenty of brands use both: AI to find the hook that sells, then a creator for the stories only a customer can tell.",
    columns: ["", "Traditional UGC", "AI UGC (our service)"],
    rows: [
      ["Cost per video", "£200–£500", "£29–£100"],
      ["Delivery", "7–21 days", "3–7 days"],
      ["Revisions", "Re-shoot needed", "Quick re-renders, no re-shoot"],
      ["Languages", "1 per creator", "29+"],
      ["A/B testing", "Expensive, slow", "Built-in batch mode"],
      ["Scale", "Linear cost", "Flat cost per batch"],
      ["Consistency", "Varies by creator", "Brand-controlled"],
      ["Best for", "Real customer stories", "Testing hooks and languages fast"],
    ] as [string, string, string][],
  },

  // The client's copy, word for word (it replaced the table comparing us with other agencies). They struck out "per video"
  // and the delivery time on 28 Dec 2026.
  ways: {
    eyebrow: "What we do",
    title: "Three ways we help you sell",
    titleAccent: "help you sell",
    cards: [
      ["AI UGC video ads", ["Scroll-stopping UGC-style videos", "AI avatars with your real product", "5 to 10 hook variations per product", "From £29"]],
      ["Multilingual at scale", ["Same ad in 29+ languages, lip-synced", "10 to 100 videos per batch", "2 revision rounds, re-rendered not re-shot"]],
      ["AI UGC social ads", ["Native content for TikTok, Reels and Shorts", "Organic and paid formats in one brief", "Platform-ready, no editing needed"]],
    ] as [string, string[]][],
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
    canvas: { campaign: "Your campaign", hint: ["Drag", "to look around"] as [string, string] }, // small phones show only "Drag"
    /* The canvas's phones (client, 27 Dec 2026: ten, as on vibiz.ai), dark and light screens in turn. `app` picks
       the screen drawn round the clip (AiUgcPhones.tsx); `tag` is the label over the phone, `name` what screen readers
       hear, `caption` and `button` the sample ad's words, `next` the picture of what comes after it in the app.
       The captions speak as the brand, never as a customer. */
    placements: ([
      { name: "TikTok", tag: "TikTok", app: "tiktok", clip: 42323, caption: "Stop scrolling if you have curly hair", button: "Shop now" },
      { name: "Facebook feed", tag: "Facebook feed", app: "facebook", clip: 51186, caption: "Ten quiet minutes for your skin tonight.", button: "Shop now" },
      { name: "Instagram Reels", tag: "Instagram Reels", app: "reels", clip: 51772, caption: "Turn it up. The new colours are here.", button: "Shop now" },
      { name: "Amazon Sponsored Brand Video", tag: "Amazon", app: "amazon", clip: 39832, search: "smart watch", caption: "The watch that keeps up with your day", button: "Add to basket" },
      { name: "YouTube Shorts", tag: "YouTube Shorts", app: "shorts", clip: 52079, caption: "One rope. Full-body workout.", button: "Visit site" },
      { name: "Instagram feed", tag: "Instagram feed", app: "instagram", clip: 40028, caption: "Soft knits, bold colours.", button: "Shop now" },
      { name: "YouTube video ads", tag: "YouTube", app: "youtube", clip: 50406, next: 5065, caption: "Your routine in one box", button: "Shop now" },
      { name: "Google PMax", tag: "Google Discover", app: "google", clip: 50782, next: 49939, caption: "Statement jewellery for the big day", button: "Shop now" },
      { name: "Instagram Stories", tag: "Instagram Stories", app: "story", clip: 41174, caption: "", button: "Get the app" },
      { name: "Shopify product pages", tag: "Shopify store", app: "store", clip: 51187, caption: "Clay face mask", button: "Add to basket" },
    ] as { name: string; tag: string; app: "tiktok" | "facebook" | "reels" | "amazon" | "shorts" | "instagram" | "youtube" | "google" | "story" | "store"; clip: number; next?: number; search?: string; caption: string; button: string }[]).map((item) => ({ ...item, clip: mixkit(item.clip, 720), next: item.next ? mixkit(item.next).poster : undefined })),
  },

  faq: {
    eyebrow: "FAQ",
    title: "AI UGC video ads: your questions answered",
    titleAccent: "questions answered",
    items: [
      { q: "What is OMH AI UGC?", a: "It's a done-for-you AI UGC video ad service from OMH, an AI UGC agency in the UK for ecommerce and DTC brands. As your UGC content agency, we write the scripts, produce UGC style videos with AI spokespeople and your product, and deliver ad-ready files for Meta, TikTok, YouTube Shorts and more." },
      { q: "How much does it cost?", a: "Batches start at 10 videos and scale to 50–100 a month. The price depends on the number of videos, formats and languages, so we confirm it on a short call. Brands that hire UGC creators UK-wide usually pay £200–£500 a video; AI UGC typically costs £29–£100 a video." },
      { q: "How long does delivery take?", a: "Most batches are delivered in 3–7 days. You'll see a first cut in 3–5 days, and larger batches are complete in 7–9 days." },
      { q: "Do the videos look like real people?", a: "Our AI avatars are realistic, natural-looking presenters. They are always presented as AI spokespersons, never as real customers, so your ads stay within platform and advertising rules." },
      { q: "Can I use these in paid ads (Meta, TikTok)?", a: "Yes. Every video is made for paid placements on Meta (Facebook and Instagram), TikTok, YouTube Shorts, Google PMax and Amazon, and carries the AI disclosure those platforms require." },
      // The compliance section's words, cut to one paragraph (client, 27 Dec 2026). Checked 22 Dec 2026: TikTok's AI-content
      // toggle (ads.tiktok.com help); the UK ban on fake reviews (DMCC Act 2024, in force 6 April 2025; CAP Code rule 3.44);
      // the US FTC rule on fake testimonials.
      { q: "Is AI UGC allowed in ads?", a: "Yes, as long as you follow two rules. First, say that it's AI: TikTok and Meta label ads that show realistic AI people, and in TikTok Ads Manager you switch the label on when you create the ad. Second, never fake a customer: fake reviews are banned in the UK and the US, so our avatars are labelled as AI spokespersons and speak as presenters, never as someone who bought your product." },
      { q: "Can I get product-in-hand videos?", a: "Yes. Want a product holding UGC video ad? AI makes it possible. We build product-in-hand scenes from your product photos or samples, so the real product, label and packaging appear on screen." },
      { q: "Do you write the scripts?", a: "Yes. As a UGC video agency, we write 5–10 script variations per product using tested hook structures, and nothing goes into production until you've approved them." },
      { q: "What do I need to provide to start?", a: "A product URL or product photos, and a short note on your target audience. If you have brand guidelines, past winning ads or claims you can and can't make, send those too. As your UGC production agency, we handle the rest." },
      { q: "Can I get multilingual versions?", a: "Yes. We can produce the same ad in 29+ languages, which is far quicker than hiring a creator for each market. Multilingual work is scoped and quoted with your batch." },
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
};

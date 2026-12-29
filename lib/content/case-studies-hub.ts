// The /case-studies hub (client brief "OMH Case Studies Page - Anonymised v7", 2 Dec 2026). Copy is verbatim from the
// brief. Projects are shown by industry, never by client name. Each `slug` is the project's anonymised page in
// lib/content/case-study-details.ts. Photos are the brief's own, in public/images/case-studies/industry.

export type HubService = "Website design" | "SEO" | "Google Ads";
export const hubServices: HubService[] = ["Website design", "SEO", "Google Ads"];

type Stat = { value: string; label: string };

export type HubStudy = {
  slug: string;
  industry: string;
  tag: string;
  area: string;
  services: HubService[];
  image: string;
  alt: string;
  challenge: string;
  did: string[];
  /** Each card shows either two sourced numbers or a one-line result. */
  stats?: [Stat, Stat];
  result?: string;
  note: string;
  /** What the project's traffic chart shows, for screen readers. */
  chartLabel?: string;
};

export const hubProof = [
  { value: "49", label: "client reviews since 2020" },
  { value: "96%", label: "of reviews are five stars" },
  { value: "4.9/5", label: "on Trustpilot, 37 reviews" },
  { value: "4.7/5", label: "on Google, 12 reviews" },
];

// The featured project's measured change; it is also the first of hubStudies.
export const hubFeatured = {
  slug: "hospitality-and-events",
  headline: { value: "+59.5%", label: "organic traffic", before: "4K", after: "6.4K" },
  compared: [
    { label: "Referring domains", before: "366", after: "542", change: "+48%" },
    { label: "Backlinks", before: "1.6K", after: "1.8K", change: "+13.9%" },
  ],
};

// The hero's slider: three projects with a measured result.
export const hubSlides = [
  { slug: "hospitality-and-events", value: "+59.5%", label: "organic traffic in six months" },
  { slug: "health-and-social-care", value: "2 pages", label: "cited by ChatGPT" },
  { slug: "professional-services", value: "585", label: "organic visits a month" },
];

export const hubStudies: HubStudy[] = [
  {
    slug: "hospitality-and-events",
    industry: "Hospitality and Events",
    tag: "SEO and Google Ads",
    area: "London",
    services: ["SEO", "Google Ads"],
    image: "hospitality-events-seo-ads",
    alt: "A laptop, monitor and phone on a desk, each showing an events venue website with a candle-lit dining table",
    challenge: "Old ad figures counted actions that never became bookings, so nobody could see which campaigns made money.",
    did: ["Rebuilt tracking from enquiry to booking, then grew search visibility with SEO and link building."],
    note: "Source: Semrush, June to November 2026 compared with December 2025 to May 2026.",
    chartLabel: "Line chart: monthly organic traffic from June to November is well above December to May from the fourth month on",
  },
  {
    slug: "health-and-social-care",
    industry: "Health and Social Care",
    tag: "SEO",
    area: "Essex",
    services: ["SEO"],
    image: "health-social-care",
    alt: "A laptop, monitor and phone showing a care provider's website with a carer and an older woman",
    challenge: "Families searching for local care couldn't find the right service page quickly.",
    did: ["Local SEO on key service pages", "Content AI search tools can cite"],
    stats: [
      { value: "784", label: "organic visits a month" },
      { value: "2", label: "pages cited by ChatGPT" },
    ],
    note: "Source: Semrush, October 2026",
    chartLabel: "Line chart: monthly organic traffic from May to November, dipping in June and then rising to its highest point",
  },
  {
    slug: "professional-services",
    industry: "Professional Services",
    tag: "SEO",
    area: "UK",
    services: ["SEO"],
    image: "professional-services",
    alt: "A laptop, monitor and phone showing a tax adviser's website with an adviser meeting a client",
    challenge: "A niche, technical service held back by site issues in Google.",
    did: ["Full technical SEO audit and fixes", "Ongoing SEO improvements"],
    stats: [
      { value: "585", label: "organic visits a month" },
      { value: "5★", label: "Google review from the client" },
    ],
    note: "Source: Semrush, September 2026; Google review",
    chartLabel: "Line chart: organic traffic from January to May 2026 is well above the same months in 2025",
  },
  {
    slug: "construction-and-building-products",
    industry: "Construction and Building Products",
    tag: "Website design",
    area: "West Midlands",
    services: ["Website design"],
    image: "construction-building-products",
    alt: "A laptop, monitor and phone showing a building products website with glass office partitions",
    challenge: "A large technical range that architects and specifiers need to compare.",
    did: ["Website built around clear product categories", "Technical downloads and knowledge hub"],
    result: "Specifiers can find a product and its documents in a few clicks.",
    note: "Services: website design and build",
  },
  {
    slug: "hospitality-and-events-venue",
    industry: "Hospitality and Events",
    tag: "Website design",
    area: "London",
    services: ["Website design"],
    image: "hospitality-events-website",
    alt: "A laptop, monitor and phone showing a private dining venue website",
    challenge: "Peak-season enquiries with no page for the printed brochure to point to.",
    did: ["Seasonal enquiry page linked from the brochure", "5 menus rebuilt as mobile web pages"],
    result: "Brochure readers land straight on the enquiry form.",
    note: "Services: website design and build",
  },
  {
    slug: "home-improvement",
    industry: "Home Improvement",
    tag: "Google Ads",
    area: "South East",
    services: ["Google Ads"],
    image: "home-improvement",
    alt: "A laptop, monitor and phone showing a kitchen worktop supplier's website",
    challenge: "Homeowners compare a few suppliers before asking for quotes.",
    did: ["Search campaigns across four counties", "Ads that lead straight to a quote request"],
    result: "Seen by local buyers at the moment they ask for quotes.",
    note: "Services: Google Ads",
  },
  {
    slug: "home-and-garden",
    industry: "Home and Garden",
    tag: "Google Ads",
    area: "UK-wide",
    services: ["Google Ads"],
    image: "home-and-garden",
    alt: "A laptop, monitor and phone showing a garden pool supplier's website with a wooden pool on a lawn",
    challenge: "A high-value purchase with a long research period.",
    did: ["UK-wide campaigns for products from £7,000", "Campaigns covering three product ranges"],
    result: "Every product range represented in search, judged on enquiries.",
    note: "Services: Google Ads",
  },
  {
    slug: "ecommerce",
    industry: "Ecommerce",
    tag: "SEO and Google Ads",
    area: "UK-wide",
    services: ["SEO", "Google Ads"],
    image: "ecommerce",
    alt: "A laptop, monitor and phone showing an online store's product pages",
    challenge: "Seasonal sales of technical products, bought after careful comparison.",
    did: ["Shopping and Performance Max campaigns", "Technical SEO and site performance work"],
    result: "Product ads that show only real product imagery, on a faster store.",
    note: "Services: SEO and Google Ads",
  },
];

export const hubGoals = [
  {
    title: "Generate qualified leads",
    industries: ["Hospitality and Events", "Home Improvement", "Home and Garden"],
    link: "Generate leads",
    href: "/solutions/generate-qualified-leads",
  },
  {
    title: "Grow search visibility",
    industries: ["Professional Services", "Health and Social Care"],
    link: "Grow visibility",
    href: "/solutions/grow-local-visibility",
  },
  {
    title: "Build a website that converts",
    industries: ["Construction and Building Products", "Hospitality and Events"],
    link: "Website design",
    href: "/website-designs",
  },
  {
    title: "Increase ecommerce sales",
    industries: ["Ecommerce", "Home and Garden"],
    link: "Increase sales",
    href: "/solutions/increase-ecommerce-sales",
  },
];

export const hubPromise = [
  ["The starting point", "Where the business was before we started."],
  ["The timeframe", "The exact period each result covers."],
  ["The source", "GA4, Search Console, Google Ads or Semrush."],
  ["The limits", "Where other channels also played a part, we say so."],
];

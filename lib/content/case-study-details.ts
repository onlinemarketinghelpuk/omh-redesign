// The eight anonymised case-study pages (client briefs "OMH Case Study Sub Pages", 2 Dec 2026). Copy is verbatim
// from the briefs; slugs are the briefs' file names. Rendered by components/case-studies/CaseStudyDetail.tsx; the
// hub cards for each live in case-studies-hub.ts under the same slug. Chart lines are read from the briefs' own
// vector charts (Semrush estimates), so they keep the brief's shape and axis.

export type Evidence =
  | { kind: "concept"; brand: string; nav: string[]; title: string; sub: string; art: "panes" | "dining" }
  | {
      kind: "ads";
      rows: [campaign: string, type: string, location: string][];
      setting?: [label: string, value: string, state: string];
      ad?: [headline: string, body: string];
    }
  | {
      kind: "semrush";
      chips: string[];
      tiles?: { label: string; value: string; note?: string }[][];
      table?: { head: string[]; rows: string[][] };
      chart: { head?: [title: string, detail: string, badge?: string]; legend?: [string, string]; series: number[][]; x: string[]; y?: string[] };
    };

export type CaseStudyDetail = {
  slug: string;
  category: string;
  title: [string, string];
  lede: string;
  pills: string[];
  overview: [term: string, value: string][];
  problem: [lead: string, points: string[]];
  solution: [lead: string, points: string[]];
  results: [lead: string, points: string[]];
  evidence: Evidence;
  source: string;
  review?: { quote: string; by: [string, string] };
  more: [string, string, string];
};

const overview = (client: string, category: string, timeline: string, services: string): CaseStudyDetail["overview"] => [
  ["Client", client],
  ["Category", category],
  ["Timeline", timeline],
  ["Services", services],
];

export const caseStudyDetails: CaseStudyDetail[] = [
  {
    slug: "hospitality-and-events",
    category: "Hospitality and Events",
    title: ["Luxury Events Marketing", "Built Around Real Bookings"],
    lede: "SEO, Google Ads and booking tracking for a London luxury events business, growing organic traffic by 59.5% in six months.",
    pills: ["SEO", "Google Ads", "ChatGPT Ads", "Tracking"],
    overview: overview("Confidential, London luxury events business", "Hospitality and Events", "Ongoing since late 2025", "SEO · Google Ads · ChatGPT Ads · Tracking"),
    problem: [
      "The business had demand, but no clear view of which marketing turned into bookings:",
      [
        "Ad tracking counted actions that never became bookings",
        "Nobody could see which campaigns were making money",
        "Enquiries for the most profitable part of the business were slipping",
        "Search traffic to key pages was falling",
      ],
    ],
    solution: [
      "A measured search programme, tied to real bookings from the start.",
      [
        "Built tracking from enquiry to booking with the client team",
        "SEO and link building focused on the most valuable pages",
        "Google Ads search campaigns with clear conversion goals",
        "ChatGPT Ads launched with its own tracked landing page",
      ],
    ],
    results: [
      "Six months on, more customers find the business through search, and every campaign is judged on bookings.",
      [
        "Organic traffic up 59.5%, from about 4K to 6.4K",
        "Referring domains up 48%, from 366 to 542",
        "Backlinks up 13.9%, from 1.6K to 1.8K",
        "Campaigns now reported against booked revenue",
      ],
    ],
    evidence: {
      kind: "semrush",
      chips: ["UK", "Desktop", "Past 6 months"],
      table: {
        head: ["Period", "Org. Traffic", "Backlinks", "Ref. Domains"],
        rows: [
          ["December to May", "4K", "1.6K", "366"],
          ["June to November", "6.4K", "1.8K", "542"],
          ["Growth", "+59.5%", "+13.9%", "+48.1%"],
        ],
      },
      chart: {
        head: ["Organic Traffic", "6,360", "+59.5%"],
        legend: ["December to May", "June to November"],
        series: [
          [4.0, 4.06, 3.61, 4.4, 3.95, 3.8],
          [3.7, 3.95, 3.36, 6.15, 5.51, 5.45],
        ],
        x: ["Dec / Jun", "Jan / Jul", "Feb / Aug", "Mar / Sep", "Apr / Oct", "May / Nov"],
        y: ["0", "1.8K", "3.6K", "5.4K", "7.1K"],
      },
    },
    source: "Source: Semrush Growth Report (estimates), June to November 2026 compared with December 2025 to May 2026. Client domain hidden.",
    more: ["health-and-social-care", "professional-services", "home-improvement"],
  },
  {
    slug: "health-and-social-care",
    category: "Health and Social Care",
    title: ["Home Care SEO", "Seen in Google and AI Answers"],
    lede: "Local SEO for an Essex care provider, helping families find the right service in Google and in AI answers such as ChatGPT.",
    pills: ["SEO", "Local SEO", "AI Search"],
    overview: overview("Confidential, Essex care provider", "Health and Social Care", "Ongoing, monthly reporting", "SEO · Local SEO · AI search visibility"),
    problem: [
      "Families searching for local care were not finding the right page quickly:",
      [
        "Key service pages were not showing for local care searches",
        "Content was hard for search engines and AI tools to understand",
        "No clear monthly view of what was working",
      ],
    ],
    solution: [
      "Local SEO built around the services families search for most.",
      [
        "On-page SEO on the main service pages, starting with care at home",
        "Authority building through quality referring domains",
        "Content written so AI search tools can understand and cite it",
        "A clear monthly report on rankings, traffic and next steps",
      ],
    ],
    results: [
      "The site now reaches families in Google and in AI answers.",
      [
        "784 organic visits a month",
        "Organic traffic up 5.8% month on month",
        "500 referring domains supporting the site",
        "2 pages already cited by ChatGPT",
      ],
    ],
    evidence: {
      kind: "semrush",
      chips: ["UK", "Desktop", "October 2026"],
      tiles: [
        [
          { label: "Organic Traffic", value: "784", note: "+5.8%" },
          { label: "Authority Score", value: "24" },
          { label: "Ref. Domains", value: "500" },
          { label: "Backlinks", value: "1.6K" },
        ],
        [
          { label: "AI Visibility", value: "14" },
          { label: "ChatGPT mentions", value: "1" },
          { label: "ChatGPT cited pages", value: "2" },
        ],
      ],
      chart: {
        head: ["Organic Traffic", "last 6 months"],
        series: [[720, 469, 480, 560, 700, 760, 800]],
        x: ["May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov"],
        y: ["0", "274", "548", "822"],
      },
    },
    source: "Source: Semrush Domain Overview (estimates), October 2026. Client domain hidden.",
    more: ["professional-services", "construction-and-building-products", "hospitality-and-events-venue"],
  },
  {
    slug: "professional-services",
    category: "Professional Services",
    title: ["Specialist Tax Advice", "Found in Google"],
    lede: "Technical and ongoing SEO for a specialist VAT and tax consultancy, with more organic traffic and a five-star review from the client.",
    pills: ["Technical SEO", "SEO", "Landing Page"],
    overview: overview("Confidential, UK tax consultancy", "Professional Services", "Nearly two years, ongoing", "Technical SEO · SEO · Landing page"),
    problem: [
      "A niche, technical service that was hard to find in Google:",
      [
        "Technical site issues were holding rankings back",
        "Broken links, redirect chains and missing metadata",
        "Few pages answered the questions clients search for",
      ],
    ],
    solution: [
      "A full technical clean-up, then steady ongoing SEO.",
      [
        "Full crawl audit to find every technical issue",
        "Fixes made directly on the WordPress site",
        "Ongoing improvements to rankings and visibility",
        "A focused landing page for a membership service, built to drive booked calls",
      ],
    ],
    results: [
      "Stronger rankings and more enquiries, in the client's own words.",
      [
        "585 organic visits a month",
        "Organic traffic higher in early 2026 than the same months in 2025",
        "A cleaner, healthier site for Google to crawl",
        "A five-star Google review from the client",
      ],
    ],
    evidence: {
      kind: "semrush",
      chips: ["UK", "Desktop", "Year over year"],
      tiles: [
        [
          { label: "Organic Traffic", value: "585", note: "September 2026" },
          { label: "Client review", value: "5★", note: "Google" },
        ],
      ],
      chart: {
        legend: ["2025", "2026"],
        // ponytail: the brief's chart has no values on its axis, so these are its line heights, not visits.
        series: [
          [11.3, 12, 15.5, 21.2, 19.8],
          [42.2, 56.3, 67.5, 70.4, 53.5],
        ],
        x: ["Jan", "Feb", "Mar", "Apr", "May"],
      },
    },
    source: "Source: Semrush Growth Report (estimates), January to May 2026 compared with the same months in 2025. Client domain hidden.",
    review: {
      quote:
        "Since using their SEO services, our website rankings have improved significantly, resulting in much greater online visibility and a substantial increase in enquiries and new business leads.",
      by: ["Director", "Professional Services client"],
    },
    more: ["health-and-social-care", "construction-and-building-products", "ecommerce"],
  },
  {
    slug: "construction-and-building-products",
    category: "Construction and Building Products",
    title: ["Website Design", "For Architects and Specifiers"],
    lede: "A new website for a UK manufacturer of glazed and fire-rated partitioning, built around how architects and specifiers research products.",
    pills: ["Website Design", "WordPress", "Google Ads"],
    overview: overview("Confidential, UK building products manufacturer", "Construction and Building Products", "Website project", "Website design · WordPress · Google Ads"),
    problem: [
      "A large, technical range that buyers need to compare before they enquire:",
      [
        "Many product ranges with different fire, acoustic and glazing specs",
        "Architects and specifiers need documents before they call",
        "Finished projects were not showing the work at its best",
      ],
    ],
    solution: [
      "A website structured around how specifiers actually search.",
      [
        "Site structure planned before design, around clear product categories",
        "A page for every product range",
        "Technical downloads and a knowledge hub",
        "Built ready for UK-wide Google Ads and enquiry tracking",
      ],
    ],
    results: [
      "A site that works as hard as the sales team.",
      [
        "Every product category reachable from the main menu",
        "Projects, downloads and knowledge hub one click away",
        "A clear route from product page to enquiry",
      ],
    ],
    evidence: {
      kind: "concept",
      brand: "Partitions",
      nav: ["Products", "Projects", "Downloads", "Contact"],
      title: "Glazed and fire-rated partition systems",
      sub: "Specified by architects across the UK.",
      art: "panes",
    },
    source: "Design concept shown as an illustration. Client branding removed.",
    more: ["hospitality-and-events-venue", "ecommerce", "professional-services"],
  },
  {
    slug: "hospitality-and-events-venue",
    category: "Hospitality and Events",
    title: ["Events Venue Website", "Ready for Peak Season"],
    lede: "Seasonal pages, mobile menus and a restored weddings page for a London dining and events venue, ready for its busiest time of year.",
    pills: ["Website Design", "WordPress"],
    overview: overview("Confidential, London events venue", "Hospitality and Events", "2026", "Website design · WordPress · Page builds"),
    problem: [
      "Peak season was coming, and the website was not ready:",
      [
        "No seasonal page for the printed brochure to point to",
        "Menus did not match the print versions and were hard to read on a phone",
        "Most images on the weddings page were broken",
        "An old redirect was hiding a key page",
      ],
    ],
    solution: [
      "Page builds focused on the enquiries that matter most.",
      [
        "A seasonal enquiry page, linked straight from the printed brochure",
        "Five menus rebuilt as mobile-friendly web pages",
        "11 broken images replaced on the weddings page",
        "A seasonal button added to the header and mobile bar",
      ],
    ],
    results: [
      "Ready for the busiest season of the year.",
      [
        "Brochure readers land straight on the enquiry form",
        "Menus readable on any phone and visible to Google",
        "A weddings page with no broken images",
      ],
    ],
    evidence: {
      kind: "concept",
      brand: "The House",
      nav: ["Menus", "Events", "Weddings", "Enquire"],
      title: "Private dining in the heart of London",
      sub: "Seasonal menus, events and celebrations.",
      art: "dining",
    },
    source: "Design concept shown as an illustration. Client branding removed.",
    more: ["construction-and-building-products", "health-and-social-care", "home-and-garden"],
  },
  {
    slug: "home-improvement",
    category: "Home Improvement",
    title: ["Kitchen Worktop Leads", "From Google Ads"],
    lede: "Google Ads for a stone worktop supplier and installer, reaching homeowners across four South East counties at the moment they ask for quotes.",
    pills: ["Google Ads", "Local Search"],
    overview: overview("Confidential, kitchen worktop supplier and installer", "Home Improvement", "Ongoing", "Google Ads"),
    problem: [
      "Homeowners compare a few suppliers before asking for quotes:",
      [
        "The business needed to appear in those searches",
        "Ads had to reach the full service area",
        "Every click needed to lead towards a quote",
      ],
    ],
    solution: [
      "Search campaigns built around how homeowners buy worktops.",
      [
        "Campaigns built around worktop materials and services",
        "Location targeting across four South East counties",
        "Ad copy and landing pages that lead to a quote request",
        "Search terms, bids and ads reviewed regularly",
      ],
    ],
    results: [
      "Seen by local buyers who are ready to ask for a quote.",
      [
        "Ads shown across the full service area",
        "A clear route from ad to quote request",
        "Campaigns improved month by month",
      ],
    ],
    evidence: {
      kind: "ads",
      rows: [
        ["Search · Quartz worktops", "Search", "South East counties"],
        ["Search · Granite worktops", "Search", "South East counties"],
        ["Search · Sintered stone", "Search", "South East counties"],
        ["Search · Worktop fitting", "Search", "South East counties"],
      ],
      ad: [
        "Stone Kitchen Worktops | Supplied and Fitted Locally",
        "Quartz, granite and sintered stone, made to measure. Request your quote online today.",
      ],
    },
    source: "Campaign set-up shown as an illustration. Client name, site and account hidden.",
    more: ["home-and-garden", "ecommerce", "health-and-social-care"],
  },
  {
    slug: "home-and-garden",
    category: "Home and Garden",
    title: ["High-Value Garden Products", "Advertised UK-Wide"],
    lede: "UK-wide Google Ads for a premium garden products brand, with products from £7,000 and a long research period before purchase.",
    pills: ["Google Ads"],
    overview: overview("Confidential, UK garden products brand", "Home and Garden", "Ongoing", "Google Ads"),
    problem: [
      "A considered, high-value purchase with a long buying journey:",
      [
        "Buyers research for weeks and compare ranges",
        "Products start at £7,000, so every click must count",
        "Demand rises and falls with the season",
      ],
    ],
    solution: [
      "Campaigns built for a long buying journey.",
      [
        "Campaigns covering three product ranges",
        "UK-wide targeting matched to the delivery area",
        "Tracking enquiries, not just clicks",
        "Budgets adjusted to the buying season",
      ],
    ],
    results: [
      "Ads built to win enquiries, not just visits.",
      [
        "Every product range represented in search",
        "Campaigns judged on enquiries",
        "Budgets matched to the buying season",
      ],
    ],
    evidence: {
      kind: "ads",
      rows: [
        ["Search · Premium range", "Search", "United Kingdom"],
        ["Search · Signature range", "Search", "United Kingdom"],
        ["Search · Essentials range", "Search", "United Kingdom"],
      ],
      ad: [
        "Garden Pools From £7,000 | Delivered UK-Wide",
        "Three ranges to suit every garden. Compare models and request a quote.",
      ],
    },
    source: "Campaign set-up shown as an illustration. Client name, site and account hidden.",
    more: ["home-improvement", "ecommerce", "hospitality-and-events-venue"],
  },
  {
    slug: "ecommerce",
    category: "Ecommerce",
    title: ["Ecommerce Ads", "Customers Can Trust"],
    lede: "Shopping and Performance Max campaigns, SEO and site performance work for a UK online store selling technical, seasonal products.",
    pills: ["Google Ads", "Shopping", "SEO"],
    overview: overview("Confidential, UK online store", "Ecommerce", "2026", "Google Ads · SEO · Site performance"),
    problem: [
      "Seasonal sales of technical products, bought after careful comparison:",
      [
        "Buyers compare models and prices before they order",
        "Automated ad features were changing product images",
        "The store needed to stay fast during busy periods",
      ],
    ],
    solution: [
      "Product ads and a healthier store behind them.",
      [
        "Shopping and Performance Max campaigns built on the product feed",
        "Automated AI image changes switched off, so ads show real product photos",
        "Technical SEO fixes and caching set-up",
        "Regular Google Business Profile updates",
      ],
    ],
    results: [
      "Ads and a store that buyers can trust.",
      [
        "Product ads that only show real product imagery",
        "A faster, healthier online store",
        "Fresh Google Business Profile posts every month",
      ],
    ],
    evidence: {
      kind: "ads",
      rows: [
        ["Shopping · Seasonal range", "Shopping", "United Kingdom"],
        ["Shopping · Best sellers", "Shopping", "United Kingdom"],
        ["Performance Max · All products", "Performance Max", "United Kingdom"],
      ],
      setting: ["Asset optimisation: ", "Automatically created assets", "Off"],
    },
    source: "Campaign set-up shown as an illustration. Client name, store and account hidden.",
    more: ["home-and-garden", "home-improvement", "professional-services"],
  },
];

export const getCaseStudyDetail = (slug: string) => caseStudyDetails.find((d) => d.slug === slug);

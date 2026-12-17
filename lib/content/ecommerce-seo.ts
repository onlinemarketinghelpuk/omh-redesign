/*
  /ecommerce-seo-services. 17 Dec 2026: section order and copy from the client's "ecommerce-seo-mockup-v2" HTML
  (content only; the design is the site's own). Headings lose their closing full stops (client rule from the local
  SEO brief). The page as it was is at /ecommerce-seo-services-oldv1.
  Earlier copy is verbatim from the client's brief
  "OMH-Ecommerce-SEO-Services-Page" (Oct 2026): focus keyword "ecommerce seo services",
  co-primary "ecommerce seo agency". The brief's keyword counts depend on this wording,
  so edit the brief first, then this file.

  Developer notes carried over from the brief:
  - Package prices: the /seo-services packages at £100 more per tier, built in
    `ecommerceSeoPackages` (lib/content/price-list.ts).
  - The meta description mentions a free ecommerce SEO audit. If that offer stops,
    swap it for "Book a free consultation".
  - Hero stats and the results section come from /case-studies/clothing-business.
*/

export const ecommerceSeo = {
  path: "/ecommerce-seo-services",
  seo: {
    title: "Ecommerce SEO Services UK | Ecommerce SEO Agency | OMH",
    description:
      "Ecommerce SEO services that grow online sales. UK ecommerce SEO agency for Shopify, WooCommerce and Magento stores. Free ecommerce SEO audit. Get a quote.",
    ogTitle: "Ecommerce SEO Services UK That Grow Online Sales",
    ogDescription: "Grow online sales with our UK ecommerce SEO agency. Technical, on-page and content SEO for online stores. Book a free audit.",
  },
  breadcrumb: [
    { name: "Home", href: "/" },
    { name: "SEO Services", href: "/seo-services" },
    { name: "Ecommerce SEO Services", href: "/ecommerce-seo-services" },
  ],

  hero: {
    eyebrow: "Ecommerce SEO agency for UK online stores",
    title: "Ecommerce SEO services UK that grow online sales",
    titleAccent: "grow online sales",
    body: "Our ecommerce SEO services help online stores get found for the searches that lead to orders. As a UK ecommerce SEO agency, we work through your categories, product pages, site speed, structured data and content, then report on organic revenue, rankings and AI search visibility.",
    primary: { label: "Get My Ecommerce SEO Audit", href: "/book-a-consultation" },
    secondary: { label: "See Ecommerce SEO Packages", href: "#packages" },
    stats: [ // shown only while CASE_STUDIES_LIVE (EcommerceSeoHero)
      ["Organic traffic", "+73%"],
      ["Purchase conversions", "+35%"],
      ["Client partnership", "3 years"],
    ] as [string, string][],
    statsNote: "Figures reported for the TrendyThreads ecommerce SEO project. They are not a forecast for another store.",
    visualLabel: "Ecommerce SEO services dashboard showing organic revenue and catalogue health",
  },

  problems: {
    eyebrow: "Sound familiar?",
    title: "Is your online store stuck?",
    titleAccent: "stuck?",
    body: "Most ecommerce businesses we work with come to us with the same frustrations. If any of these sound like your store, we can help.",
    cta: "Get a Free Store Audit",
    items: [
      ["Category pages do not rank", "Thin collection pages with only a product grid give Google little reason to rank them for commercial searches."],
      ["Filters create duplicate URLs", "Colour, size and sort parameters can produce thousands of near-identical pages that waste crawl budget."],
      ["Product copy is copied", "Manufacturer descriptions shared with other retailers make it hard for your product pages to stand out."],
      ["The store loads slowly", "Heavy apps, large images and scripts slow mobile pages, which hurts rankings and checkout rates."],
      ["Out-of-stock pages mishandled", "Deleting or redirecting discontinued products without a plan loses rankings and links the store has built."],
      ["Reporting stops at traffic", "Without tracking organic revenue and conversions, it is hard to tell which SEO work pays for itself."],
    ] as [string, string][],
  },

  services: {
    eyebrow: "Ecommerce SEO service",
    title: "What our ecommerce SEO services include",
    titleAccent: "SEO services",
    body: "These are the core SEO services for ecommerce websites that we scope at the start. Your ecommerce SEO specialist confirms which ones apply to your store before work begins. We cover traditional search and AI-powered discovery.",
    items: [
      { title: "Ecommerce SEO Audit", body: "We crawl your store, find what's holding it back and rank every fix by how much revenue it could unlock. Audit findings, ranked by revenue impact." },
      { title: "Technical SEO for Online Stores", body: "Faceted navigation, canonical tags, pagination, XML sitemaps, Core Web Vitals and structured data, handled so search engines spend their crawl on pages that sell." },
      { title: "Product and Category Page Optimisation", body: "Keyword mapping for every category and priority product, rewritten titles and meta, helpful copy, image alt text and internal links between related ranges." },
      { title: "Content and Link Building for Ecommerce", body: "Buying guides, comparison content and digital PR that earn links to the store. This is where our ecommerce SEO marketing services support category rankings over time." },
    ],
    // The fifth service, full width in the mockup. Its two figures are the client's copy; no source given yet.
    ai: {
      title: "AI Search Visibility (AEO/GEO)",
      body: "60% of shoppers now use AI tools like ChatGPT to find products. AI-referred orders on Shopify grew 13x in the last year. If your store isn't optimised for AI search, you're invisible to a growing number of buyers.",
      points: [
        "Structure your product data so AI engines can read and cite it",
        "Optimise for Google AI Overviews, ChatGPT and Perplexity",
        "Build the review and content signals that AI tools trust",
        "Track your AI visibility alongside traditional rankings",
      ],
    },
    primary: "Book a Free Store Consultation",
    secondary: "See Packages",
  },

  platforms: {
    eyebrow: "Ecommerce platforms",
    title: "SEO for Shopify, WooCommerce and Magento stores",
    titleAccent: "Shopify, WooCommerce and Magento",
    body: "Each platform handles URLs, collections and plugins differently, so our SEO services for ecommerce start with how your platform works.",
    cta: "Tell Us Your Platform",
    items: [
      ["S", "Shopify SEO", "Collection structure, duplicate /products/ paths, app bloat, theme speed and Shopify's fixed URL rules."],
      ["W", "WooCommerce SEO", "Category and tag archives, plugin conflicts, hosting speed and schema output, drawing on our [WordPress development](/wordpress-development) experience."],
      ["M", "Magento SEO", "SEO for Magento ecommerce stores: layered navigation, large catalogues, canonical setup and multi-store configuration."],
    ] as [string, string, string][],
  },

  journey: {
    eyebrow: "The growth path",
    title: "From launch to £100K: what the journey looks like",
    titleAccent: "what the journey looks like",
    body: "Here's how we typically take a UK ecommerce store from struggling to thriving, step by step.",
    cta: "See If We're a Fit",
    // The mockup's growth chart. Its figures are not tied to a named client, so the page labels them as an example.
    chart: {
      label: "Client Results",
      title: "Organic Revenue Growth",
      change: "+284% over 12 months",
      note: "Illustrative example. Not a forecast for your store.",
      months: ["Jan", "Mar", "May", "Jun", "Aug", "Sep", "Nov", "Dec"],
      values: [20, 23, 28, 35, 44, 55, 66, 78], // £K a month: from the stated £20K start to the £78K end (the mockup's curve began lower)
      stats: [
        ["Starting", "£20K/mo"],
        ["Current", "£78K/mo"],
        ["Keywords P1", "127"],
      ] as [string, string][],
    },
    steps: [
      ["Understand the store", "Confirm best-selling ranges, margins, competitors, platform and the revenue goals that matter commercially."],
      ["Audit and keyword map", "Run the ecommerce SEO audit and map target keywords to every category, subcategory and priority product."],
      ["Fix the technical foundations", "Resolve indexing, duplicate URL, speed and schema issues so the store is easy to crawl."],
      ["Optimise pages and build content", "Rewrite category and product pages, publish buying guides and earn relevant links."],
      ["Measure and refine", "Report on organic revenue, conversions, rankings and AI search citations. Explain what changed and choose the next priorities."],
    ] as [string, string][],
  },

  packages: {
    eyebrow: "Packages",
    title: "Ecommerce SEO packages built around your catalogue",
    titleAccent: "built around your catalogue",
    body: "Store size drives the work, so ecommerce SEO packages are scoped by the number of categories and products in play. Your ecommerce SEO consultant confirms price, VAT, deliverables and terms in a written proposal before anything starts.",
    // Rows as in the mockup (this page only; /pricing keeps the shared price list). Prices come from the price list.
    rows: [
      { label: "Included Hours*", values: ["15 hours", "30 hours", "45 hours", "75 hours"] },
      { label: "Contract Length", values: ["6 months", "6 months", "9 months", "9 months"] },
      { label: "Set-up Time", values: ["14 days", "14 days", "14 days", "14 days"] },
      { label: "Keyword Research", values: [true, true, true, true] },
      { label: "Account Manager", values: [true, true, true, true] },
      { label: "Meetings", values: ["Monthly", "Monthly", "Monthly", "Monthly"] },
      { label: "Onboarding", values: ["24 hours", "24 hours", "24 hours", "24 hours"] },
      { label: "Audience Research", values: [true, true, true, true] },
      { label: "Analytics & Reporting", values: [true, true, true, true] },
      { label: "Ad Copywriting", values: [false, true, true, true] },
      { label: "Conversion Optimisation", values: [false, true, true, true] },
      { label: "Consultancy", values: [false, false, false, true] },
    ],
    note: "* Hours are monthly. All prices exclude VAT. Rolling monthly agreement available after the initial term. Excludes advertising spend.",
  },

  whyOmh: {
    eyebrow: "Why Online Marketing Help",
    title: "Why UK stores pick us over other agencies",
    titleAccent: "over other agencies",
    body: "Most ecommerce SEO agencies follow the same playbook. Here's what we do differently.",
    reasons: [
      ["£", "Revenue-first reporting", "We report on sales, not just traffic. Every metric ties back to your bottom line, so you know exactly what your SEO investment returns."],
      ["1", "Named consultant", "One dedicated ecommerce SEO specialist on your account. No rotating team, no account managers who don't know your store."],
      ["AI", "AI search ready", "We cover Google, AI Overviews, ChatGPT and Perplexity. Most agencies still only optimise for traditional search results."],
      ["0", "No lock-in", "Rolling monthly available on every package. Our results keep you, not a contract. Leave any time with 30 days' notice."],
      ["£", "Transparent pricing", "Our packages and prices are on this page. No hidden fees, no \"call for a quote\". You know what you're paying before you speak to us."],
      ["50+", "Proven with UK brands", "AllSaints, Jamie Oliver, Revolution Bars and 50+ other UK businesses trust our SEO work. We've been doing this since 2019."],
    ] as [string, string, string][],
  },

  results: {
    eyebrow: "Results",
    title: "See our ecommerce SEO services in action",
    titleAccent: "in action",
    caseSlug: "clothing-business",
    label: "SEO · Fashion ecommerce",
    heading: "Organic search for an online clothing retailer",
    body: "TrendyThreads needed better visibility for commercial clothing searches in a crowded fashion market. Over three years we combined technical SEO, Shopify development, editorial content and authority building.",
    cta: "Read the TrendyThreads case study",
    note: "Figures as reported for this project. They are not a forecast for another business.",
  },

  testimonials: {
    title: "What our clients say",
    titleAccent: "clients say",
  },

  related: {
    title: "Useful services connected to ecommerce SEO",
    links: [
      { title: "Search Engine Optimisation", href: "/seo-services", body: "Professional SEO services for service businesses and brands across the UK." },
      { title: "Google Ads and Shopping", href: "/google-adwords-ppc", body: "Google Shopping and PPC campaigns that cover keywords while organic rankings grow." },
      { title: "Amazon PPC", href: "/amazon-ppc-advertising-agency-uk", body: "Sponsored Products and Brands campaigns for sellers who also trade on Amazon." },
      { title: "WordPress Development", href: "/wordpress-development", body: "WooCommerce builds and fixes that give your store a fast, crawlable base." },
    ],
  },

  faq: {
    eyebrow: "FAQ",
    title: "Frequently asked questions",
    titleAccent: "questions",
    items: [
      { q: "How much do ecommerce SEO services cost in the UK?", a: "Our ecommerce SEO packages start from £950/month for 15 hours of work. Most UK stores choose our SEO Shoot package at £1,700/month, which includes 30 hours, ad copywriting and conversion optimisation. We offer rolling monthly agreements." },
      { q: "What does an ecommerce SEO audit include?", a: "Our ecommerce SEO audit covers technical crawlability, indexing issues, duplicate content, site architecture, page speed, on-page gaps and competitor analysis. Every finding is ranked by potential revenue impact." },
      { q: "How long before I see results?", a: "Technical fixes show improvements within weeks. Rankings and meaningful revenue growth typically take 3 to 6 months. We set clear milestones at each stage." },
      { q: "Which ecommerce platforms do you support?", a: "We work with Shopify, WooCommerce and Magento. Each platform has different technical requirements and we have specialist experience across all three." },
      { q: "Why choose an agency over a freelancer?", a: "An ecommerce SEO agency brings a team of specialists: technical SEO, content, link building and analytics. A freelancer may be strong in one area but stretched in others. We give you a named consultant backed by a full team." },
      { q: "Are you the best ecommerce SEO company?", a: "We let our results speak. With 47 reviews across Trustpilot and Google, and experience with brands like AllSaints and Jamie Oliver, we're confident in the value we deliver." },
      { q: "Do you only work with stores in Essex?", a: "No. We're based in Essex but work with ecommerce stores across the whole UK, including London. Everything is managed remotely with monthly video calls." },
      { q: "Do you guarantee first-page rankings?", a: "No. Any agency that guarantees specific rankings is making a promise they can't keep. We guarantee agreed work, a named consultant, transparent reporting and honest communication." },
      { q: "Who are your ecommerce SEO services designed for?", a: "UK online stores on Shopify, WooCommerce or Magento that have products in stock, clear margin ranges and revenue goals they want to hit within 6 to 12 months. We ask for platform access so we can make changes directly. We're not the right fit if you need a full website rebuild, want results in days or link schemes." },
    ],
  },

  final: {
    title: "Ready to grow your online store?",
    titleAccent: "online store?",
    // The mockup's body line, button and phone are covered by the site's closing booking band (FinalCta).
  },
};

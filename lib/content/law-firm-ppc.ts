/*
  /law-firm-ppc v2 (10 Dec 2026): copy and section order from the client's second draft
  (omh_legal_ppc_landing_page.html), rebuilt in the site's own components and tokens. Copy is verbatim from the draft.
  Kept from v1 on purpose (design rule 16, nothing invented): the draft's placeholder team cards and unattributed
  testimonials are replaced by the real team and the published reviews, and its "4.9 rating" line by REVIEW_PROOF.
  The partner badges are drawn in code, ticket style, as in the client's HTML (14 Dec 2026). The page as it was is
  at /law-firm-ppc-oldv1.
*/

export const lawFirmPpc = {
  hero: {
    title: "Google Ads for law firms that bring in the right enquiries",
    accent: "right enquiries",
    body: "We set up and run Google Ads for solicitors across the UK. Your ads reach people who need a solicitor now, we keep out searches for free advice and legal aid, and you can see which ad produced every call and form.",
    points: [
      "6 years of experience managing Google Ads campaigns — we know which strategy will work",
      "Ads written to SRA publicity rules and signed off by you",
      "Every call and enquiry traced back to the ad behind it",
      "Conversion-focused landing pages that turn clicks into enquiries",
      "Target the cases your firm wants to win",
    ],
    // The client's photo behind the hero (LawPpcHero backdrop), 2560x1440. Position keeps the solicitor at the desk in
    // frame when phones crop it to a tall strip.
    photo: { src: "/images/law-firm-ppc/hero-solicitor-office.webp", position: "45% 50%" },
    // Ticket-style partner badges (LawPpcPartnerBadge); logo picks the mark and the perforation colour.
    badges: [
      { logo: "google", name: "Google Ads", label: "Certified Partner" },
      { logo: "meta", name: "Meta", label: "Business Partner" },
    ],
  },

  form: {
    eyebrow: "Free legal PPC review",
    title: "Get a free review of your firm's Google Ads",
    accent: "Google Ads",
    body: "Get a plain-English audit of your current account, or a realistic lead forecast if you're starting fresh.",
    practiceAreas: [
      "Family & Divorce",
      "Personal Injury",
      "Conveyancing",
      "Immigration",
      "Commercial Litigation",
      "Employment Law",
      "Wills & Probate",
      "Medical Negligence",
      "Multi-service firm",
    ],
    budgets: ["Not advertising yet", "£1,500–£3,000/mo", "£3,000–£7,500/mo", "£7,500+/mo"],
    callLabel: "How long would you like the call to be?",
    callOptions: ["15-minute call", "30-minute call"],
    submit: "Send me my free review",
    small: "Free, with no obligation. If we review an existing account, we only ask for read-only access. We'll only use your details to arrange your review.",
    next: [
      "A senior Essex-based legal PPC strategist reviews your firm's market.",
      "We email you within one working day to confirm your call slot.",
      "You receive your plain-English findings PDF + 10-minute walkthrough.",
    ],
  },

  // Hero trust strip; the review line is the company-level REVIEW_PROOF. The stats band that sat under the hero was
  // folded in here and removed (client, 14 Dec 2026): its "13 services" moved up, the other two were already here.
  trust: {
    facts: [
      ["Est. 2019", "UK agency, based in Essex"],
      ["36 specialists", "one in-house team"],
      ["13 services", "under one roof"],
    ],
  },

  problem: {
    label: "The cost of generic PPC",
    title: "Why most legal Google Ads drain budget",
    accent: "drain budget",
    body: [
      "Legal searches are some of the most expensive on Google. Paying £15 or more for one click on a family law or personal injury search is normal.",
      "If the account isn't filtered properly, a good share of that money goes on people who were never going to instruct you: people after legal aid, free advice or a DIY divorce form, or someone 200 miles from your nearest office.",
    ],
    cta: "Request a free waste audit",
    statement: {
      // WebP with transparent corners outside the drawn card border (the shadow follows the card's own shape).
      src: "/images/law-firm-ppc/legal-account-statement.webp",
      alt: "Monthly Google Ads account statement for a legal account: £4,000 ad spend, £1,200 agency retainer, 38% of clicks wasted on free advice and DIY searches, and signed legal instructions untracked",
      width: 1492,
      height: 1068,
    },
    // Searches the account pays for when it isn't filtered (from the copy above), shown around the statement.
    blocked: ["legal aid", "free advice", "DIY divorce form", "200 miles away"],
  },

  journey: {
    label: "How it works",
    title: "From click to signed matter, one team runs all of it",
    accent: "one team runs all of it",
    body: "Every element is connected before your first pound of ad spend goes live. Most firms use a different supplier for each step; we run the whole journey.",
    // Third item: the centre photo while that step is active. Sample images until the client sends their own.
    steps: [
      ["UK Google search", "High-intent local legal query", "/images/Services/local seo 1.jpg"],
      ["SRA-compliant ad", "Clear, accurate legal messaging", "/images/Services/social media paid advertising 1.jpg"],
      ["Dedicated landing page", "Focused on one practice area", "/images/Services/wordpress development 1.jpg"],
      ["Tracked call or form", "Keyword-level attribution", "/images/home/agency-collaboration.webp"],
      ["Your firm's CRM", "Signed matters fed back to Google", "/images/home/campaign-review.webp"],
    ],
  },

  services: {
    label: "Our core PPC services",
    title: "PPC services for lawyers who want signed cases",
    accent: "signed cases",
    body: "One integrated system, from keyword intent to CRM attribution, run by one senior team. Pick a service to see how we run it.",
    items: [
      {
        title: "Search & Performance Max",
        media: { src: "/images/Services/google-ads-hero.png", alt: "Google Ads campaign on a laptop and phone: conversions, cost per lead and click-through rate for search campaigns", width: 1513, height: 1039 },
        short: "Capture active legal intent across UK Google Search.",
        body: "We structure search campaigns around high-intent legal queries, separating brand, competitor, and practice-area budgets so every pound is accountable.",
        points: [
          "Granular ad groups mapped to specific legal services",
          "Postcode and radius targeting around your UK offices",
          "Separate brand-protection and non-brand acquisition budgets",
          "Weekly bid and search-term hygiene",
        ],
      },
      {
        title: "Practice-area landing pages",
        // Carousel of the legal landing page designs from the web design portfolio (portfolio-demos.json, "legal").
        media: "legal-designs",
        short: "Focused pages built to convert clicks into enquiries.",
        body: "We design fast, distraction-free landing pages tailored to one legal department—matching the visitor’s exact search with clear trust signals and frictionless enquiry forms.",
        points: [
          "Message-matched headlines aligned to each ad group",
          "Prominent click-to-call and short intake forms",
          "SRA trust signals, reviews, and local office credibility",
          "Continuous split-testing to lift conversion rates",
        ],
      },
      {
        title: "Call & intake tracking",
        media: { src: "/images/Services/Images on the pages/Account baseline Before.png", alt: "Illustrative Google Ads overview showing clicks, impressions, cost and conversions for a dated period", width: 1536, height: 1024 },
        short: "Know which keyword drove every phone call and form.",
        body: "Most legal clients still prefer to phone. We deploy dynamic UK call tracking and form attribution so every enquiry is traced back to the exact campaign and keyword.",
        points: [
          "Dynamic UK call tracking numbers tied to click IDs",
          "Call duration filtering to exclude wrong numbers",
          "Clean GA4 and Google Tag Manager event setup",
          "Clear split of phone calls vs. web form enquiries",
        ],
      },
      {
        title: "Negative keyword filtering",
        media: { src: "/images/Services/Images on the pages/Search-term and budget view.png", alt: "Illustrative Google Ads search terms report listing the queries that triggered ads, with clicks, cost and conversions", width: 1536, height: 1024 },
        short: "Block free-advice seekers before they click.",
        body: "We deploy a pre-built UK legal negative keyword firewall on day one—and review search terms every week to stop your budget funding non-fee-earning queries.",
        points: [
          "Pre-built UK legal negative keyword library from launch",
          "Weekly search-term audits to block emerging waste",
          "Geographic exclusions for out-of-area searches",
          "Lower cost per qualified enquiry month on month",
        ],
      },
      {
        title: "SRA-compliant ad copy",
        media: { src: "/images/Services/Google Ads management.png", alt: "Two people reviewing Google Ads formats together on a laptop and on paper", width: 1235, height: 1274, position: "50% 78%" },
        short: "Clear, accurate messaging that builds immediate trust.",
        body: "Legal advertising requires accuracy and restraint. We write credible, high-CTR ads aligned with SRA publicity rules and reviewed by your team before launch.",
        points: [
          "Written specifically for UK solicitors—never generic templates",
          "Clear fee-transparency framing where appropriate",
          "Partner or compliance lead sign-off before going live",
          "Structured sitelinks, callouts, and location assets",
        ],
      },
      {
        title: "Offline CRM conversions",
        media: { src: "/images/Services/Images on the pages/Verified PPC result after.png", alt: "Illustrative verified Google Ads result: conversions, conversion value and cost per conversion against the previous period", width: 1536, height: 1024 },
        short: "Train Google Ads on signed instructions, not just leads.",
        body: "We connect your intake outcomes back into Google Ads so Smart Bidding optimises for signed retainers and high-value matters rather than cheap form fills.",
        points: [
          "GCLID capture embedded into your enquiry forms",
          "Simple intake feedback loop with your CRM",
          "Offline conversion uploads weighted by matter value",
          "Budget automatically shifted toward profitable cases",
        ],
      },
    ],
  },

  practice: {
    label: "UK practice areas",
    title: "Live search strategy for every legal department",
    accent: "every legal department",
    body: "Select a practice area to inspect how we structure UK search ads, filter waste, and position landing pages.",
    areas: [
      {
        name: "Family & Divorce",
        query: "divorce solicitor chelmsford",
        url: "yourfirm.co.uk/family-law",
        headline: "Family & Divorce Solicitors | Confidential Initial Advice",
        ad: "SRA-regulated family law team handling divorce, financial settlements & child arrangements. Speak directly with a specialist solicitor today.",
        sitelinks: ["Fixed-Fee Divorce", "Financial Settlements", "Child Arrangements", "Book a Call"],
        cpc: "£9 – £16",
        negatives: ["free legal aid", "diy divorce forms", "citizens advice", "court fee waiver"],
        angle: "Calm, reassuring copy with immediate mobile click-to-call and clear initial consultation pricing.",
      },
      {
        name: "Personal Injury",
        query: "workplace accident solicitor uk",
        url: "yourfirm.co.uk/personal-injury",
        headline: "Specialist Personal Injury Solicitors | Serious Injury Claims",
        ad: "Experienced UK injury solicitors supporting clients after workplace and road traffic accidents. Clear, honest advice on your options.",
        sitelinks: ["Workplace Accidents", "Road Traffic Claims", "Serious Injury", "Free Assessment"],
        cpc: "£16 – £35+",
        negatives: ["whiplash portal diy", "small claims", "injury calculator free", "legal aid"],
        angle: "High-trust case-type segmentation with structured intake triage questions to filter low-value claims.",
      },
      {
        name: "Conveyancing",
        query: "conveyancing solicitor quote essex",
        url: "yourfirm.co.uk/conveyancing",
        headline: "Residential Conveyancing | Clear Fixed-Fee Quotes",
        ad: "CQS-accredited property solicitors for buying, selling & remortgaging. Request your itemised fixed-fee quote in under 2 minutes.",
        sitelinks: ["Buying a Home", "Selling a Property", "Remortgaging", "Instant Quote"],
        cpc: "£4.50 – £8.50",
        negatives: ["cheap online conveyancer", "diy conveyancing", "land registry form", "free quote template"],
        angle: "Transparent SRA fee positioning paired with a fast 3-step property value & postcode quote form.",
      },
      {
        name: "Immigration",
        query: "uk spouse visa solicitor",
        url: "yourfirm.co.uk/immigration",
        headline: "UK Immigration Solicitors | Visas & Sponsor Licences",
        ad: "Clear legal guidance for spouse visas, skilled worker applications, and business sponsor licences. Book a consultation with our team.",
        sitelinks: ["Spouse & Family Visas", "Sponsor Licences", "Skilled Worker", "Book Consultation"],
        cpc: "£6.50 – £12",
        negatives: ["home office helpline", "gov uk visa form", "free immigration advice", "asylum legal aid"],
        angle: "Strict split between B2C personal visas and B2B corporate sponsor licence landing pages.",
      },
      {
        name: "Commercial Litigation",
        query: "commercial dispute solicitor london",
        url: "yourfirm.co.uk/commercial-disputes",
        headline: "Commercial Dispute Solicitors | Partner-Led Representation",
        ad: "Protecting UK businesses in shareholder, contract, and commercial property disputes. Arrange a confidential strategy call.",
        sitelinks: ["Shareholder Disputes", "Contract Breaches", "Debt Recovery", "Speak to a Partner"],
        cpc: "£12 – £24",
        negatives: ["small claims court", "consumer rights", "free business advice", "letter template"],
        angle: "Authoritative, partner-led positioning focused on business-hours searchers and direct phone/email booking.",
      },
      {
        name: "Employment Law",
        query: "settlement agreement solicitor near me",
        url: "yourfirm.co.uk/employment-law",
        headline: "Employment Law Solicitors | Fast Settlement Reviews",
        ad: "Practical advice on settlement agreements, unfair dismissal, and workplace disputes. Same-week appointments available.",
        sitelinks: ["Settlement Agreements", "Unfair Dismissal", "Employer HR Support", "Request Callback"],
        cpc: "£8 – £15",
        negatives: ["acas helpline", "free employment advice", "tribunal form", "citizens advice"],
        angle: "Dedicated high-urgency landing page for employer-funded settlement agreements with rapid callback slots.",
      },
      {
        name: "Wills & Probate",
        query: "probate solicitor near me",
        url: "yourfirm.co.uk/wills-probate",
        headline: "Wills, Trusts & Probate Solicitors | Local Support",
        ad: "Trusted local solicitors guiding families through probate, estate administration, and lasting powers of attorney.",
        sitelinks: ["Probate & Estates", "Will Writing", "Powers of Attorney", "Local Offices"],
        cpc: "£5.50 – £10",
        negatives: ["free will kit", "diy will template", "charity free wills", "probate form pa1p"],
        angle: "Warm, jargon-free copy highlighting local office visits, fixed-fee clarity, and verified client reviews.",
      },
      {
        name: "Medical Negligence",
        query: "medical negligence solicitor uk",
        url: "yourfirm.co.uk/medical-negligence",
        headline: "Clinical Negligence Solicitors | Dedicated Legal Team",
        ad: "Specialist UK solicitors supporting families with complex medical negligence claims. Confidential initial case review.",
        sitelinks: ["Surgical Errors", "Misdiagnosis Claims", "Birth Injury", "Speak to a Specialist"],
        cpc: "£15 – £30+",
        negatives: ["nhs complaints procedure", "pals contact", "medical records request", "free nhs advice"],
        angle: "Empathetic, authoritative landing page with clear eligibility guidance to prevent non-viable calls.",
      },
    ],
  },

  offer: {
    label: "What you get",
    title: "The findings are yours, whether you hire us or not",
    accent: "whether you hire us or not",
    body: "Within three working days you'll get a short report in plain English and a recorded video of one of our strategists talking you through it. Fixes are ranked by how much money they'll save. You're welcome to pass the report straight to your current agency.",
    receive: [
      "A plain-English report (PDF), with fixes ranked by cost",
      "A 10-minute recorded walkthrough from a strategist",
      "A list of searches to block, ready to use straight away",
    ],
    cta: "Get my free review",
    pack: {
      title: "Your Google Ads Audit Pack",
      sub: "Findings & walkthrough recording attached",
      files: "2 Files",
      pdf: { tag: "PDF Report", pages: "12 pages", stat: "1,800+", statLabel: "missed monthly local searches", name: "Audit_Findings.pdf", note: "Wasted spend ranked by priority" },
      video: { tag: "Video", time: "10:24", stat: "1 in 3", statLabel: "pounds spent on non-converting searches", name: "Walkthrough_Recording.mp4", note: "Senior strategist review" },
      footer: "Ready within 3 working days · No contract · Keep everything",
    },
    forecast: {
      label: "Not running Google Ads yet?",
      title: "Forecast your likely enquiries before spending a penny",
      // Indicative UK legal PPC benchmarks from the client's draft (CPC and conversion-rate ranges).
      benchmarks: [
        { name: "Family & Divorce", cpc: [9.0, 14.5], cvr: [0.09, 0.14] },
        { name: "Conveyancing", cpc: [4.5, 8.0], cvr: [0.08, 0.13] },
        { name: "Personal Injury", cpc: [16.0, 28.0], cvr: [0.08, 0.12] },
        { name: "Immigration", cpc: [6.5, 11.5], cvr: [0.09, 0.14] },
        { name: "Commercial Litigation", cpc: [12.0, 22.0], cvr: [0.06, 0.1] },
        { name: "Employment Law", cpc: [8.0, 14.0], cvr: [0.09, 0.14] },
        { name: "Wills & Probate", cpc: [5.5, 9.5], cvr: [0.09, 0.14] },
        { name: "Medical Negligence", cpc: [15.0, 26.0], cvr: [0.07, 0.11] },
      ],
      note: "These ranges are indicative UK benchmarks. Final figures are confirmed from live UK postcode keyword data and auction competition during your free written forecast.",
    },
  },

  pricing: {
    label: "Transparent management fees",
    from: "From £750",
    per: "/ month",
    body: "Management fees scale transparently with your number of practice areas, landing page volume, and campaign complexity—agreed upfront in plain English.",
    ownership: "Your ad budget goes directly to Google. You retain 100% ownership of your Google Ads account, data, and landing pages.",
    // Row under the fee, with Melissa's photo from the About page (client, 14 Dec 2026).
    access: {
      photo: "/images/about/melissa-2026.jpg",
      alt: "Melissa, CEO of Online Marketing Help",
      title: "Direct senior strategist access",
      text: "Speak directly with the people managing your campaigns, with same-working-day responses.",
    },
    includedTitle: "Everything included in monthly management",
    included: [
      "Campaign setup & restructuring",
      "Practice-area landing page build",
      "Call & form tracking setup",
      "Weekly negative keyword hygiene",
      "SRA-compliant ad drafting",
      "Offline CRM conversion tracking",
      "Monthly plain-English instruction reports",
      "Dedicated UK strategist",
    ],
    cta: "Request your tailored quote",
  },

  faqTitle: "Questions managing partners ask us",
  faqs: [
    {
      q: "Do we have to sign anything before receiving the free audit or forecast?",
      a: "No. There is no contract, no fee, and no obligation. If we are auditing an existing account, we only request read-only access—and you keep the PDF report and recorded walkthrough whether you work with OMH or not.",
    },
    {
      q: "How do you ensure our ads stay compliant with SRA publicity rules?",
      a: "We draft clear, accurate ad copy that avoids misleading claims, respects SRA transparency standards, and follows Google's legal services policies. Nothing goes live until your nominated partner or compliance lead signs it off.",
    },
    {
      q: "What monthly Google Ads budget should a UK law firm start with?",
      a: "For a single regional practice area, £1,500–£3,000 per month in ad spend is typically enough to gather reliable data and generate steady enquiries. National or multi-department campaigns generally perform best at £3,000–£7,500+ per month.",
    },
    {
      q: "Do we keep ownership of our Google Ads account and landing pages?",
      a: "Yes—100%. Your Google Ads account, historical data, GA4 properties, and dedicated landing pages remain in your firm's name at all times.",
    },
    {
      q: "What if our firm is starting Google Ads completely from scratch?",
      a: "We start with a free local keyword and cost-per-enquiry forecast for your postcodes so you can see realistic numbers first. Once approved, we build your account, tracking, negative keyword shield, and landing pages end-to-end.",
    },
    {
      q: "How do you prove which enquiries turned into signed instructions?",
      a: "We capture the Google Click ID (GCLID) on every form and pair it with dynamic call tracking. When your intake team marks an enquiry as qualified or instructed in your CRM, we feed that signal back into Google Ads and your monthly report.",
    },
  ],

  finalCta: { title: "Stop paying for legal-aid clicks and start funding signed cases.", accent: "funding signed cases" },
} as const;

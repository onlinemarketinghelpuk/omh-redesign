/* oldv1 copy for /law-firm-ppc-oldv1 (10 Dec 2026). Frozen: do not edit. */
/*
  /law-firm-ppc: Google Ads landing page for UK law firms. Copy and section order come from the client's brief
  (D:\omg-landing\PPC Landing Page.pdf, section sequence on page 1) and their draft page
  (law_firm_ppc_landing_page.html), rebuilt in the site's own components and tokens. The draft's review and
  team placeholders are replaced by the published reviews and the real team; its "Google Partner" badge slot is
  left out until the client confirms the status.
*/

export const lawFirmPpc = {
  hero: {
    eyebrow: "SRA-aware Google Ads for UK solicitors",
    title: "Turn high-intent legal searches into signed instructions",
    body: "We build and manage Google Ads accounts that filter out free-advice seekers and bring fee-earning enquiries directly to your intake team, across conveyancing, family law, litigation and commercial matters.",
    points: ["Built for SRA publicity compliance", "Full call, form and CRM attribution", "No long-term lock-in contracts"],
  },

  form: {
    eyebrow: "Free legal PPC review",
    title: "Request your free legal PPC review",
    body: "Get a plain-English audit of your current account, or a realistic lead forecast if you're starting fresh.",
    practiceAreas: [
      "Conveyancing",
      "Family & Divorce",
      "Personal Injury",
      "Commercial & Litigation",
      "Immigration",
      "Employment",
      "Wills & Probate",
      "Multi-Practice Firm",
    ],
    budgets: ["£1,500–£3,000", "£3,000–£5,000", "£5,000–£10,000", "£10,000+", "Not running ads yet"],
    callOptions: ["15-min quick chat", "30-min deep dive"],
    submit: "Get my free review",
    small: "Confidential and no-obligation. Read-only access only if auditing an existing account.",
  },

  // Compact trust strip under the hero points (client screenshot, 9 Dec 2026), in place of a separate trust band.
  // Company facts already published on the site; the Google Partner badge waits until the status is confirmed.
  trust: {
    facts: [
      ["Est. 2019", "UK agency"],
      ["36 specialists", "One UK team"],
    ],
  },

  problem: {
    label: "The cost of generic PPC",
    title: "Why most legal Google Ads drain budget",
    accent: "drain budget",
    body: "Legal search terms are among the highest-priced clicks in the UK. When a generalist agency runs broad campaigns without intake feedback, a large share of your monthly spend goes to people who will never instruct a solicitor.",
    split: {
      title: "Typical unfiltered legal account",
      wasted: { label: "Wasted clicks & free-advice seekers", value: "~35–45%", note: "“Legal aid”, “free solicitor advice”, DIY templates, out-of-area searches" },
      qualified: { label: "Qualified fee-earning matters", value: "~55–65%" },
      goal: "Our goal: shift wasted spend into high-intent, local instructions.",
    },
  },

  services: {
    label: "Our core PPC services",
    title: "PPC services for lawyers who want signed cases",
    accent: "signed cases",
    body: "One integrated system, from keyword intent to CRM attribution, run by one senior team. Pick a service to see how we run it.",
    items: [
      {
        title: "Search & Performance Max",
        short: "Capture active legal intent across UK Google Search.",
        chips: ["Exact & phrase match", "Local geo-fencing", "Controlled PMax"],
        body: "We structure search campaigns around high-intent legal queries, separating brand, competitor and practice-area budgets so every pound is accountable.",
        points: [
          "Granular ad groups mapped to specific legal services",
          "Postcode and radius targeting around your UK offices",
          "Separate brand-protection and non-brand acquisition budgets",
          "Weekly bid and search-term hygiene",
        ],
      },
      {
        title: "Practice-area landing pages",
        short: "Focused pages built to convert clicks into enquiries.",
        chips: ["Ad message match", "Trust & SRA signals", "Fast mobile form"],
        body: "Sending paid traffic to a crowded homepage wastes clicks. We design fast, focused pages tailored to one practice area with clear call and form options.",
        points: [
          "Headline and copy matched directly to the user's search",
          "Prominent phone numbers and friction-free enquiry forms",
          "Mobile-first layouts tested from 320px to 1440px",
          "Ongoing A/B testing on headlines and form fields",
        ],
      },
      {
        title: "Call & intake tracking",
        short: "Know which keyword drove every phone call and form.",
        chips: ["Dynamic number", "Call recording", "Keyword attribution"],
        body: "Many legal clients prefer to pick up the phone. We implement dynamic call tracking so phone enquiries are measured with the same precision as web forms.",
        points: [
          "Dynamic UK call tracking numbers tied to click IDs",
          "Call duration thresholds to filter out wrong numbers",
          "Full GA4 and Google Tag Manager event configuration",
          "Clear monthly breakdown of calls vs. form enquiries",
        ],
      },
      {
        title: "Negative keyword filtering",
        short: "Block free-advice seekers before they click.",
        chips: ["Legal aid blocked", "DIY terms blocked", "Out-of-area blocked"],
        body: "We deploy a curated UK legal negative keyword library from day one, stopping your budget from funding legal aid, job seeker or template searches.",
        points: [
          "Pre-built UK legal negative keyword shield at launch",
          "Weekly search-term audits to catch new irrelevant queries",
          "Exclusion of non-target regions and competitor staff searches",
          "Lower cost per qualified enquiry over time",
        ],
      },
      {
        title: "SRA-compliant ad copy",
        short: "Clear, accurate messaging that builds immediate trust.",
        chips: ["Accurate claims", "Clear fee framing", "Partner sign-off"],
        body: "Legal advertising demands restraint and accuracy. We write compelling, plain-English ads that earn clicks while respecting SRA publicity rules.",
        points: [
          "Copy written specifically for UK solicitors, never generic templates",
          "Clear sitelinks, callouts and location extensions",
          "Full review and approval by your compliance lead before launch",
          "Ongoing ad variation testing to improve Quality Score",
        ],
      },
      {
        title: "Offline CRM conversions",
        short: "Train Google Ads on signed instructions, not just leads.",
        chips: ["GCLID captured", "Intake qualified", "Fed back to Google"],
        body: "By feeding qualified enquiries and signed matters from your CRM back into Google Ads, Smart Bidding learns to find more clients like your best cases.",
        points: [
          "GCLID capture inside your enquiry forms",
          "Simple feedback loop with your intake or CRM team",
          "Offline conversion uploads tied to matter value",
          "Bidding optimised for fee-earning instructions",
        ],
      },
    ],
  },

  practice: {
    label: "Legal PPC by practice area",
    title: "Built around how legal clients actually search",
    accent: "actually search",
    body: "A conveyancing buyer behaves very differently from a commercial litigation director. We separate campaigns, budgets and landing pages by practice area so high-CPC terms never starve your other departments.",
    areas: [
      {
        name: "Family & Divorce",
        tag: "Urgent",
        query: "divorce solicitor chelmsford",
        headline: "Family & Divorce Solicitors | Confidential Initial Advice",
        ad: "SRA-regulated family law team handling financial settlements & child arrangements. Speak to a solicitor today.",
        insight: "Often searched on mobile during stressful moments. Fast-loading pages, calm wording and immediate phone options convert best.",
        rules: [
          "Strict negative list blocking “free legal aid” and “DIY divorce forms”",
          "Call-first mobile layout with office-hours ad scheduling",
          "Dedicated local campaigns around each office postcode",
        ],
      },
      {
        name: "Conveyancing",
        tag: "Price-led",
        query: "conveyancing solicitor quote essex",
        headline: "Residential Conveyancing | Clear Fixed-Fee Quotes",
        ad: "CQS-accredited property solicitors for buying, selling & remortgaging. Request your itemised quote in 2 minutes.",
        insight: "Clients compare 2–3 firms quickly. Transparent fee positioning and a fast quote calculator or short form outperform long copy.",
        rules: [
          "Separate campaigns for buying, selling and lease extensions",
          "Clear fee-transparency messaging aligned with SRA rules",
          "Fast quote-request form capturing property value & postcode",
        ],
      },
      {
        name: "Personal Injury",
        tag: "Competitive",
        query: "workplace accident solicitor uk",
        headline: "Specialist Personal Injury Solicitors | Speak to an Expert",
        ad: "Experienced UK injury solicitors handling serious workplace and road traffic claims. Clear advice on your options.",
        insight: "Highest CPCs in UK legal search. Every click must be tightly matched by injury type with zero budget wasted on low-value queries.",
        rules: [
          "Campaigns segmented by claim type (workplace, road, serious injury)",
          "Strict exact-match core keywords with aggressive negative shields",
          "Intake qualification questions built into the enquiry form",
        ],
      },
      {
        name: "Commercial Litigation",
        tag: "High value",
        query: "commercial dispute solicitor london",
        headline: "Commercial Dispute Solicitors | Partner-Led Advice",
        ad: "Protecting UK businesses in shareholder, contract and commercial disputes. Book a confidential strategy call.",
        insight: "Lower search volume but high matter value. Decision-makers look for seniority, sector credibility and direct partner access.",
        rules: [
          "Business-hours bidding focused on commercial hubs",
          "Copy emphasising partner-led representation and commercial clarity",
          "Offline CRM tracking to measure high-value retainers",
        ],
      },
      {
        name: "Immigration",
        tag: "Considered",
        query: "uk spouse visa solicitor",
        headline: "UK Immigration Solicitors | Visas & Sponsor Licences",
        ad: "Clear guidance for family visas, skilled worker applications and business sponsor licences. Book a consultation.",
        insight: "A mix of urgent personal applications and corporate sponsor needs, which must be split into separate campaigns.",
        rules: [
          "Separate B2C (family/visa) and B2B (sponsor licence) ad groups",
          "Negative keywords filtering out government helpline searches",
          "Multilingual or clear step-by-step landing page structure",
        ],
      },
      {
        name: "Employment Law",
        tag: "Considered",
        query: "settlement agreement solicitor near me",
        headline: "Employment Law Solicitors | Fast Settlement Reviews",
        ad: "Clear advice on settlement agreements, unfair dismissal and workplace disputes. Same-week appointments available.",
        insight: "High urgency for settlement agreements (often employer-funded). Splitting employer vs. employee intent is critical.",
        rules: [
          "Dedicated ad group for high-converting settlement agreement terms",
          "Separate budgets for employer HR support vs. employee claims",
          "Prominent callback options for time-sensitive deadlines",
        ],
      },
      {
        name: "Wills & Probate",
        tag: "Sensitive",
        query: "probate solicitor near me",
        headline: "Wills, Trusts & Probate Solicitors | Compassionate Support",
        ad: "Trusted local solicitors guiding families through probate, estate administration and lasting powers of attorney.",
        insight: "Desktop usage is higher and trust is paramount. Warm, plain-English copy and local office credibility drive enquiries.",
        rules: [
          "Separate campaigns for Wills, Probate and Lasting Power of Attorney",
          "Local office address and reviews featured prominently",
          "Reassuring, jargon-free landing page copy",
        ],
      },
      {
        name: "Clinical Negligence",
        tag: "Competitive",
        query: "medical negligence solicitor uk",
        headline: "Clinical Negligence Solicitors | Dedicated Legal Team",
        ad: "Specialist UK solicitors supporting families with complex medical negligence claims. Confidential initial review.",
        insight: "Longer research cycle and high sensitivity. Clear qualification criteria and empathetic, authoritative copy prevent wasted calls.",
        rules: [
          "Strict negative list blocking NHS complaints & general medical info",
          "Dedicated landing pages by negligence category",
          "Detailed intake form to help fee earners triage enquiries",
        ],
      },
    ],
  },

  offer: {
    label: "Risk-free starting point",
    title: "Already running ads, or starting from scratch?",
    accent: "starting from scratch",
    body: "Choose where your firm is today. Either way, you get concrete numbers before committing a single pound to management fees.",
    tabs: ["We already run Google Ads", "We're starting from scratch"],
    audit: {
      title: "What OMH inspects in your existing account",
      checks: [
        ["Wasted spend & search terms", "We pull your actual search term reports to identify irrelevant clicks, legal-aid queries and missing negative keywords."],
        ["Broken call & form tracking", "We verify whether Google Ads is tracking genuine phone calls and enquiries, or double-counting page views."],
        ["Campaign structure & landing pages", "We check whether budgets are split cleanly by practice area and whether ads land on focused pages rather than a generic homepage."],
      ],
      stats: [
        ["Read-only", "Safe account access"],
        ["3 days", "Typical turnaround"],
        ["£0 cost", "Zero obligation"],
      ],
      receiveTitle: "Keep the findings, even if you don't hire us",
      receiveBody: "Within 3 working days, you receive a plain-English slide deck and a recorded screen walkthrough prioritising fixes by financial impact. You are free to hand the report straight to your current agency.",
      receive: [
        "Prioritised plain-English audit deck (PDF)",
        "Recorded 10-minute strategist walkthrough",
        "Quick-win negative keyword list to apply immediately",
      ],
      cta: "Request your free audit",
    },
    forecast: {
      title: "Model your potential monthly enquiries",
      body: "Adjust your practice area and monthly Google Ads spend to see illustrative UK ranges.",
      // Illustrative UK legal PPC benchmarks from the client's draft (CPC and conversion-rate ranges).
      benchmarks: [
        { name: "Conveyancing", cpc: [4.5, 8.0], cvr: [0.08, 0.13] },
        { name: "Family & Divorce", cpc: [9.0, 14.5], cvr: [0.09, 0.14] },
        { name: "Personal Injury", cpc: [16.0, 28.0], cvr: [0.08, 0.12] },
        { name: "Commercial Litigation", cpc: [12.0, 22.0], cvr: [0.06, 0.1] },
        { name: "Immigration", cpc: [6.5, 11.5], cvr: [0.09, 0.14] },
        { name: "Wills & Probate", cpc: [5.5, 9.5], cvr: [0.09, 0.14] },
      ],
      note: "These figures are illustrative UK benchmarks only. Actual click costs and enquiry rates vary by postcode, competition and landing page conversion rate; we calculate exact local figures in your free written forecast.",
      cta: "Get my exact local forecast",
    },
  },

  journey: {
    label: "How it works",
    title: "From click to signed matter, one team runs all of it",
    accent: "one team runs all of it",
    body: "Every element is connected before your first pound of ad spend goes live. Most firms use a different supplier for each step; we run the whole journey.",
    centre: ["OMH", "One team. The whole journey."],
    // Third item: the centre photo while that step is active. Sample images until the client sends their own.
    steps: [
      ["UK Google search", "High-intent local legal query", "/images/Services/local seo 1.webp"],
      ["SRA-compliant ad", "Clear, accurate legal messaging", "/images/Services/social media paid advertising 1.webp"],
      ["Dedicated landing page", "Focused on one practice area", "/images/Services/wordpress development 1.webp"],
      ["Tracked call or form", "Keyword-level attribution", "/images/home/agency-collaboration.webp"],
      ["Your firm's CRM", "Signed matters fed back to Google", "/images/home/campaign-review.webp"],
    ],
  },

  timeline: {
    label: "5-step launch timeline",
    title: "How your legal PPC system launches",
    accent: "launches",
    body: "Five phases from audit to scale, each with a deliverable you can check.",
    steps: [
      ["Week 1: Audit & target cost per lead", "We map your priority practice areas, review past data and agree realistic cost-per-enquiry targets before spending a pound. Deliverable: account audit, keyword architecture & KPI sheet."],
      ["Weeks 1–2: Call & CRM tracking setup", "Dynamic call tracking, form conversion events and GDPR-compliant GA4/GTM plumbing are installed and tested end-to-end. Deliverable: verified live tracking connected to your intake workflow."],
      ["Weeks 2–3: Build & launch", "Practice-area campaigns, negative keyword shields, SRA-checked ad copy and dedicated landing pages go live together. Deliverable: live Google Ads campaigns & conversion-focused pages."],
      ["Weeks 3–6: Weekly search-term refinement", "We review search terms every week, block irrelevant queries, adjust bids by postcode and refine landing page messaging. Deliverable: weekly optimisation log & stabilising enquiry volume."],
      ["Ongoing: Scale profitable practice areas", "Budget shifts toward the departments generating the highest fee value, with clear monthly reporting tied to real instructions. Deliverable: monthly ROI report & quarterly growth roadmap."],
    ],
  },

  pricing: {
    label: "Pricing",
    title: "Law firm PPC agency pricing, one clear fee",
    accent: "one clear fee",
    body: "You always own your Google Ads account and data. Management fees are agreed upfront based on the number of practice areas and campaign complexity. No hidden percentages, and your ad spend goes direct to Google.",
    from: "£750",
    per: "per month management",
    note: "Advertising spend is paid directly to Google. Final fee tailored to practice areas & campaign scope (VAT & terms confirmed in your proposal).",
    included: [
      "Dedicated UK paid search strategist, no junior hand-offs",
      "Practice-area campaign structure & ongoing negative keyword management",
      "Dedicated landing page design & conversion rate tuning",
      "Call tracking, form tracking & offline CRM conversion setup",
      "SRA-aware ad copywriting reviewed with your team before launch",
      "Plain-English monthly performance & cost-per-enquiry reporting",
    ],
    access: ["Direct senior strategist access", "Speak directly with the people managing your campaigns, with same-working-day responses."],
  },

  otherServices: {
    label: "Other services",
    title: "Everything we do for law firm brands",
    accent: "law firm brands",
    body: "Connected services built to support your paid search performance, from the website a click lands on to the calls it creates.",
    items: [
      { title: "Google Ads Management", tags: ["Search", "PMax", "Remarketing"], href: "/google-adwords-ppc", image: "/images/Services/google-ads-hero.webp" },
      { title: "SEO Services", tags: ["Technical", "Content", "Links"], href: "/seo-services", image: "/images/Services/SEO 1.webp" },
      { title: "Local SEO", tags: ["Maps", "Profile", "Reviews"], href: "/local-seo", image: "/images/Services/local seo 1.webp" },
      { title: "Website Design", tags: ["Websites", "Landing pages"], href: "/website-designs", image: "/images/Services/website-designs-hero.webp" },
      { title: "Paid Social", tags: ["Meta", "Lead forms"], href: "/social-media-paid-advertising", image: "/images/Services/social media paid advertising 1.webp" },
      { title: "AI Agent for Law Firms", tags: ["Calls", "Intake", "24/7"], href: "/ai-voice-agents/law-firms", image: "/images/voice-agents/ai-receptionist-video-poster.webp" },
    ],
  },

  team: {
    label: "Meet the team",
    title: "A talented team of specialists, ready to help",
    accent: "ready to help",
    body: "Paid media, web, tracking and creative under one roof. The people you see here are the people who work on your account.",
    // People with a real portrait (Tania, Aaron, Matt, Molly, Christian, Katie and Argin still show the logo placeholder on /about-us).
    names: ["Melissa", "Shovon", "Samantha", "Maz", "Likhon", "Ruhul", "Shohan", "Yvonne", "Leah", "Lissa"],
  },

  faqs: [
    {
      q: "How do you ensure our ads follow SRA publicity rules?",
      a: "We write accurate, non-misleading ad copy that avoids unsubstantiated claims, respects SRA publicity standards and complies with Google's legal services policies. Every headline, description and landing page is shared with your firm for sign-off before launch.",
    },
    {
      q: "What monthly Google Ads budget should a UK law firm start with?",
      a: "For a single regional practice area, £1,500 to £3,000 per month in ad spend is typically enough to gather reliable data and generate steady enquiries. Competitive national terms or multi-department campaigns generally perform best at £3,000–£5,000+ per month.",
    },
    {
      q: "Are we tied into a 12-month contract?",
      a: "No. We don't lock law firms into 12-month retainers. We recommend an initial 90-day window so campaigns can be built, tracked and refined properly, followed by a flexible rolling monthly agreement.",
    },
    {
      q: "Do we need new landing pages, or can ads point to our current site?",
      a: "We can work with existing practice-area pages if they load quickly and have clear enquiry paths, but dedicated landing pages almost always convert at a higher rate because they remove distractions and match the visitor's exact legal search.",
    },
    {
      q: "How do you stop enquiries from people looking for free legal advice?",
      a: "We combine pre-built legal negative keyword lists (blocking terms like “free”, “legal aid”, “citizens advice” and “pro bono”), tight geographic radius targeting, and qualifying copy on both your ads and enquiry forms.",
    },
  ],
} as const;

import { CASE_STUDIES_LIVE } from "./flags";

/* Every address that moved. next.config.ts serves these as permanent redirects, and `liveHref` points old links inside
   blog posts straight at the final address, so one list keeps both right. Send an old address to its final page, never
   to another old one. Check: node scripts/check-redirects.mjs */

type Rule = { source: string; destination: string; permanent: true };
const to = (destination: string, ...sources: string[]): Rule[] => sources.map((source) => ({ source, destination, permanent: true }));

export const redirects: Rule[] = [
  // The old WordPress lists: blog pages, categories, tags, authors (redirect sheet, 28 Dec 2026).
  ...to("/insights", "/blog", "/blog/page/:path*", "/category/:path*", "/tag/:path*", "/author/:path*"),

  // Old case studies named the client; the live ones say names are confidential. So a named address only ever goes to
  // the list, never to a matching industry page (redirect sheet, 28 Dec 2026).
  ...to("/case-studies", "/project/:path*", "/project-categories/:path*"),
  ...(CASE_STUDIES_LIVE
    ? []
    : to(
        "/case-studies",
        "/ppc-for-fleming-verandas-case-study",
        "/search-engine-optimisation-for-california-accounting-case-study",
        "/social-care-illustration-design-case-study",
        "/website-design-for-out-out-entry-website-design",
        ...[
          "allied-hands", "ascent-energy", "bakery", "bar", "barbados-maritime-ship-registry", "california-accounting", "camp-kerala",
          "car-showroom", "clothing-business", "craft-business", "deeks-vat-consultancy", "fine-dining", "fleming-verandas",
          "heatpumps4pools", "komfort-partitioning", "old-queen-street-cafe", "out-out-entry", "smg-surfaces", "southend-care",
          "thames-luxury-charters", "the-wooden-pool-store",
        ].map((slug) => `/case-studies/${slug}`),
      )),

  // Posts that changed address, and posts with none of their own any more (they go to the nearest one).
  ...to("/10-benefits-of-custom-wordpress-development-for-uk-business", "/benefits-of-custom-wordpress-development-for-uk-business"),
  ...to("/move-org-to-com-without-losing-seo-value", "/move-org-to-com-without-losing-seo"),
  ...to("/why-your-online-marketing-strategy-is-not-working", "/why-your-online-marketing-strategy-not-working"),
  ...to("/wordpress-vs-custom-website-law-firm", "/wordpress-vs-custom-law-firm-website"),
  // Mistyped in the "WordPress maintenance: why is it so important" post.
  ...to("/speeding-up-wordpress-caching-cdns-and-optimisation", "/website-designs/speeding-up-wordpress-caching-cdns-and-optimisation"),
  // The /insights/ copies cover browsers that cached the old 308 (22 Nov 2026).
  ...["", "/insights"].flatMap((prefix) => [
    ...to("/ai-powered-email-marketing-personalisation-at-scale-for-higher-conversions", `${prefix}/advance-tips-to-increase-conversion-rate-in-email-marketing`),
    ...to("/best-content-delivery-network-providers", `${prefix}/best-content-delivery-network-cdn-providers`),
  ]),

  // Retired services and pages. No writing, logo or brochure service page exists, so each goes to the closest live page;
  // if one comes back, remove its rule.
  ...to("/copywriting-the-ultimate-guide", "/web-content-writing"),
  ...to("/value-of-a-professionally-designed-logo-and-brochure", "/logo-design", "/brochure-design-service"),
  ...to("/get-more-leads", "/improve-your-website-today"),
  ...to("/terms", "/terms-and-conditions"),
  ...to("/pricing", "/services", "/all-services-price-list"),
  ...to("/seo-services", "/best-seo-services", "/search-engine-optimisation"),
  ...to("/local-seo", "/best-local-seo-services"),
  ...to("/social-media-marketing-services", "/social-media-marketing"),
  ...to("/wordpress-website-maintenance", "/website-maintenance"),

  // 17 Nov 2026 (client): booking and contact are two pages. The quote forms, the questionnaires and the free
  // consultation page were removed; their addresses go to the booking page.
  ...to("/contact-us", "/contact"),
  ...to(
    "/book-a-consultation",
    "/omh-free-consultation", "/web-content-writing-request-quote", "/ppc-request-quote", "/seo-request-quote",
    "/wordpress-development-request-quote", "/wordpress-website-maintenance-request-quote", "/social-media-paid-marketing-request-quote",
    "/facebook-paid-ads-questionnaire", "/new-website-development-quotation-questionnaire", "/website-redesign-project-questionnaire",
  ),

  // The old WordPress theme's files (greate, greate-child). Only themes: /wp-content/uploads may still be referenced by
  // imported images (images.remotePatterns in next.config.ts).
  ...to("/", "/wp-content/themes/:path*"),

  // Voice-agent industries, client URL structure of 21 Oct 2026. Healthcare and builders have no city pages.
  ...to("/ai-voice-agents/dentists", "/ai-voice-agents/dental-clinics"),
  ...to("/ai-voice-agents/dentists/:city", "/ai-voice-agents/dental-clinics/:city"),
  ...to("/ai-voice-agents/dentists-v2", "/ai-voice-agents/dental-clinics-v2"),
  ...to("/ai-voice-agents/healthcare", "/ai-voice-agents/clinics-healthcare/:path*"),
  ...to("/ai-voice-agents/builders-construction", "/ai-voice-agents/contractors-builders/:path*"),
  ...to("/ai-voice-agents/estate-letting-agents", "/ai-voice-agents/real-estate-letting-agents"),
  ...to("/ai-voice-agents/estate-letting-agents/:city", "/ai-voice-agents/real-estate-letting-agents/:city"),
  // The sample call recording was renamed; the frozen oldv3 copy still uses the old name.
  ...to("/audio/estate-agency-sample-call.mp3", "/audio/Realest%20voice%20agent.m4a", "/audio/estate-agency-sample-call.m4a"),
];

const moved = new Map(redirects.map((rule) => [rule.source, rule.destination]));

/** A link to one of our own pages, pointed at its final address: no redirect and no final slash. Others come back as is. */
export const liveHref = (href: string) =>
  href.replace(
    /^((?:https?:\/\/(?:www\.)?onlinemarketinghelp\.co\.uk)?)\/(?!\/)([^?#]*?)\/*(?=[?#]|$)/,
    (_, host: string, path: string) => host + (moved.get(`/${path}`) ?? `/${path}`),
  );

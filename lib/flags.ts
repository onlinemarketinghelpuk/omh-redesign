/* The anonymised case studies are live (2 Dec 2026): the /case-studies hub, the eight industry pages
   (lib/content/case-study-details.ts) and the "Case Studies" menu link always show.
   This switch is only for the OLDER client-named pages (case-study-pages.ts, case-studies.ts) and the sections that
   showcase them by name (home success stories, service-page proof, search, footer). While false those pages 404,
   stay out of the sitemap and search, links to /case-studies from those sections are dropped, and the sections are
   hidden, and the named addresses redirect to the hub (lib/redirects.ts). Flip to true only if the client wants named studies back. */
export const CASE_STUDIES_LIVE = false;

export const isHiddenHref = (href: string) =>
  !CASE_STUDIES_LIVE && /^\/case-studies(\/|$|#|\?)/.test(href);

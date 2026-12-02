/* Case studies are unpublished until the client signs them off (8 Nov 2026).
   While false: /case-studies and every /case-studies/* page return 404, they
   are out of the sitemap, nav, footer and search, every link to them is
   dropped, and the sections that only showcase them are hidden.
   Flip to true to bring all of it back. */
export const CASE_STUDIES_LIVE = false;

/* Vercel preview only (2 Dec 2026): the anonymised hub, the pages it links to and the "Case Studies" menu link show on
   Vercel builds, noindexed, so the client can review them. next.config.ts bakes CASE_STUDIES_PREVIEW in from Vercel's
   VERCEL=1, so it reads the same on server and browser; the VPS build never sets it, so production still 404s.
   Footer, sitemap, search and the other case-study sections stay on CASE_STUDIES_LIVE. */
export const CASE_STUDIES_PREVIEW = CASE_STUDIES_LIVE || process.env.CASE_STUDIES_PREVIEW === "1";

export const isHiddenHref = (href: string) =>
  !CASE_STUDIES_LIVE && /^\/case-studies(\/|$|#|\?)/.test(href);

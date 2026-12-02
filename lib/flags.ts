/* Case studies are unpublished until the client signs them off (8 Nov 2026).
   While false: /case-studies and every /case-studies/* page return 404, they
   are out of the sitemap, nav, footer and search, every link to them is
   dropped, and the sections that only showcase them are hidden.
   Flip to true to bring all of it back. */
export const CASE_STUDIES_LIVE = false;

/* Vercel preview only (2 Dec 2026): the anonymised hub and the pages it links to render on Vercel builds (Vercel
   sets VERCEL=1), noindexed, so the client can review them. The VPS build never sets it, so production still 404s.
   Server-only: in the browser this reads false, so never use it in a client component. Nav, footer and the other
   case-study sections stay on CASE_STUDIES_LIVE. */
export const CASE_STUDIES_PREVIEW = CASE_STUDIES_LIVE || process.env.VERCEL === "1";

export const isHiddenHref = (href: string) =>
  !CASE_STUDIES_LIVE && /^\/case-studies(\/|$|#|\?)/.test(href);

import { getSearchIndex } from "@/lib/content/search-index";

// The header search box fetches this when someone reaches for it (components/layout/SiteSearch.tsx). It used to be sent
// inside every page. Prebuilt, and refreshed hourly or as soon as a post is published, like the pages.
export const dynamic = "force-static";
export const revalidate = 3600;

export async function GET() {
  return Response.json(await getSearchIndex());
}

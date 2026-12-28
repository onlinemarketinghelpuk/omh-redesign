import type { NextConfig } from "next";
import { redirects } from "./lib/redirects";

const nextConfig: NextConfig = {
  // Self-hosted on the VPS: bundle a minimal server into .next/standalone.
  output: "standalone",
  // Pages revalidate hourly (the Sanity fetches). Next's default expire of a year made every HTML response say
  // "stale-while-revalidate" for a year, and Chrome honours that: it showed a saved page from before the last
  // deploy, whose CSS no longer exists, so the page loaded unstyled. Expiring with the revalidate drops it.
  expireTime: 3600,
  images: {
    // AVIF first (sharp is installed): smaller than WebP for the photo-heavy media frames.
    formats: ["image/avif", "image/webp"],
    // Optimised images are immutable per URL, so let browsers and the CDN keep them for 31 days
    // (PageSpeed, 26 Oct 2026: the 4-hour default was flagged as an inefficient cache policy).
    minimumCacheTTL: 2678400,
    // 90: the video stills on /ai-ugc-video-ads, with no visible loss.
    qualities: [75, 90],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "onlinemarketinghelp.co.uk",
        pathname: "/wp-content/uploads/**",
      },
      // Blog images uploaded through Sanity Studio.
      { protocol: "https", hostname: "cdn.sanity.io", pathname: "/images/**" },
      // Reel thumbnails from the Instagram API (lib/instagram.ts).
      { protocol: "https", hostname: "**.cdninstagram.com" },
      { protocol: "https", hostname: "**.fbcdn.net" },
      // Shorts posters for the law firms page's video flow (lib/content/voice-law/extras.ts).
      { protocol: "https", hostname: "i.ytimg.com", pathname: "/vi/**" },
      // Stills of the stand-in stock clips on /ai-ugc-video-ads; goes when the client's own videos arrive.
      { protocol: "https", hostname: "assets.mixkit.co", pathname: "/videos/**" },
    ],
  },
  // Portfolio demos (public/portfolio/, shown in the popup on /website-designs) are made-up shops: keep them out of
  // search results, and let only our own pages frame them (client, 18 Nov 2026). The proxy sends anyone who opens one
  // directly back to the gallery, so the answer varies with how it was requested.
  async headers() {
    return [
      // Our own pictures are sent as files (components/ui/SiteImage.tsx): keep them 31 days, as minimumCacheTTL above.
      { source: "/images/:path*", headers: [{ key: "Cache-Control", value: "public, max-age=2678400" }] },
      {
        source: "/portfolio/:path*",
        headers: [
          { key: "X-Robots-Tag", value: "noindex, nofollow" },
          { key: "Content-Security-Policy", value: "frame-ancestors 'self'" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Vary", value: "Sec-Fetch-Dest" },
        ],
      },
    ];
  },
  // Next's own rule only removes a final slash, so an old address like /blog/ took two steps. The rules match both forms;
  // the last one removes the slash everywhere else.
  skipTrailingSlashRedirect: true,
  redirects: async () => [...redirects, { source: "/:path+/", destination: "/:path+", permanent: true }],
  // /insights/<post> shows the post (its canonical is /<post>). A rewrite, not a redirect:
  // browsers that cached the old /<post> -> /insights/<post> 308 would loop on a redirect back.
  async rewrites() {
    return [{ source: "/insights/:slug", destination: "/:slug" }];
  },
};

export default nextConfig;

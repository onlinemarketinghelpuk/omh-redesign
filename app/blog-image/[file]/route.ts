import sharp from "sharp";

// The PNG pictures inside blog posts, as lossless WebP: about a third smaller and pixel for pixel the same (client, 27 Dec
// 2026: WebP everywhere, no loss of quality). Sanity's own WebP is lossy and smears small coloured text in screenshots.
// Made once on first request, then served from the cache. The original stays in Sanity.
export const dynamic = "force-static";
export const generateStaticParams = () => [];

export async function GET(_: Request, { params }: { params: Promise<{ file: string }> }) {
  const id = /^([0-9a-f]{40}-\d{1,5}x\d{1,5})\.webp$/.exec((await params).file)?.[1];
  if (!id) return new Response(null, { status: 404 });
  const source = await fetch(`https://cdn.sanity.io/images/${process.env.NEXT_PUBLIC_SANITY_PROJECT_ID}/${process.env.NEXT_PUBLIC_SANITY_DATASET ?? "production"}/${id}.png`);
  if (!source.ok) throw new Error(`Blog picture ${id}: Sanity answered ${source.status}`); // an error is not cached, a 404 would be
  const webp = await sharp(await source.arrayBuffer()).webp({ lossless: true, effort: 6 }).toBuffer();
  return new Response(new Uint8Array(webp), { headers: { "Content-Type": "image/webp", "Cache-Control": "public, max-age=31536000, immutable" } });
}

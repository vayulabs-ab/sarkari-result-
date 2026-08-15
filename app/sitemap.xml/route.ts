import { buildSitemapIndex, XML_HEADERS } from "@/lib/sitemap";

export async function GET() {
  const xml = buildSitemapIndex([
    "/sitemap-static.xml",
    "/sitemap-bodies.xml",
    "/sitemap-categories.xml",
    "/sitemap-exams.xml",
  ]);
  return new Response(xml, { headers: XML_HEADERS });
}

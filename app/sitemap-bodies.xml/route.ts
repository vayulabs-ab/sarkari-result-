import { getAllBodySlugs } from "@/lib/data/queries";
import { buildUrlset, localizedEntries, XML_HEADERS } from "@/lib/sitemap";

export async function GET() {
  const slugs = await getAllBodySlugs();
  const xml = buildUrlset(slugs.flatMap((slug) => localizedEntries(`/body/${slug}`)));
  return new Response(xml, { headers: XML_HEADERS });
}

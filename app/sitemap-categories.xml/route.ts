import { getAllCategorySlugs, getAllStateSlugs } from "@/lib/data/queries";
import { buildUrlset, localizedEntries, XML_HEADERS } from "@/lib/sitemap";

const QUALIFICATIONS = ["10th", "12th", "graduate", "pg"];

export async function GET() {
  const [categorySlugs, stateSlugs] = await Promise.all([getAllCategorySlugs(), getAllStateSlugs()]);

  const xml = buildUrlset([
    ...categorySlugs.flatMap((slug) => localizedEntries(`/category/type/${slug}`)),
    ...stateSlugs.flatMap((slug) => localizedEntries(`/category/state/${slug}`)),
    ...QUALIFICATIONS.flatMap((q) => localizedEntries(`/category/qualification/${q}`)),
  ]);

  return new Response(xml, { headers: XML_HEADERS });
}

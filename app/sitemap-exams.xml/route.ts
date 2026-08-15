import { getAllExamCycleIds } from "@/lib/data/queries";
import { buildUrlset, localizedEntries, XML_HEADERS } from "@/lib/sitemap";

export async function GET() {
  const ids = await getAllExamCycleIds();
  const xml = buildUrlset(ids.flatMap((cycleId) => localizedEntries(`/exam/${cycleId}`)));
  return new Response(xml, { headers: XML_HEADERS });
}

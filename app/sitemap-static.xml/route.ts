import { buildUrlset, localizedEntries, XML_HEADERS } from "@/lib/sitemap";

const STATIC_PATHS = [
  "/",
  "/search",
  "/calendar",
  "/bodies",
  "/about",
  "/contact",
  "/privacy-policy",
  "/disclaimer",
  "/terms",
];

export async function GET() {
  const xml = buildUrlset(STATIC_PATHS.flatMap((path) => localizedEntries(path)));
  return new Response(xml, { headers: XML_HEADERS });
}

import { buildSearchIndex } from "@/utils/siteSearch";

export const dynamic = "force-static";

export function GET() {
  return Response.json(buildSearchIndex(), { headers: { "X-Robots-Tag": "noindex" } });
}

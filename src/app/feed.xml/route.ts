import { buildFeed } from "@/utils/feed";

export const dynamic = "force-static";

export function GET() {
  return new Response(buildFeed(), {
    headers: { "Content-Type": "application/rss+xml; charset=utf-8" },
  });
}

import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";

/**
 * Search and AI-assistant crawlers are named explicitly so the intent is on
 * record. To opt out of model training later, move the training bots
 * (GPTBot, Google-Extended, CCBot, ClaudeBot) to `disallow: "/"` and keep
 * the search and user-triggered bots allowed.
 */
export const AI_CRAWLERS = [
  "GPTBot",
  "OAI-SearchBot",
  "ChatGPT-User",
  "ClaudeBot",
  "Claude-SearchBot",
  "Claude-User",
  "PerplexityBot",
  "Perplexity-User",
  "Google-Extended",
  "Applebot-Extended",
  "CCBot",
] as const;

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: "*", allow: "/", disallow: "/secret" },
      { userAgent: [...AI_CRAWLERS], allow: "/", disallow: "/secret" },
    ],
    sitemap: `${siteConfig.url}/sitemap.xml`,
  };
}

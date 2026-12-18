import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/config";

const DISALLOWED_PATHS = [
  "/admin",
  "/api/",
  "/confirmed-harley",
  "/confirmed-concert",
  "/confirmed-other",
  "/confirmed-non-local",
];

const AI_CRAWLERS = [
  "OAI-SearchBot",
  "ChatGPT-User",
  "GPTBot",
  "PerplexityBot",
  "Perplexity-User",
  "Claude-SearchBot",
  "Claude-User",
  "ClaudeBot",
  "Googlebot",
  "Google-Extended",
  "Bingbot",
  "DuckAssistBot",
  "Applebot-Extended",
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: DISALLOWED_PATHS,
      },
      ...AI_CRAWLERS.map((userAgent) => ({
        userAgent,
        allow: "/",
        disallow: DISALLOWED_PATHS,
      })),
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}

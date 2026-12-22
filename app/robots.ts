import type { MetadataRoute } from "next";
import { apiConfig } from "@/lib/api/config";

const PUBLIC_CRAWL = { allow: "/", disallow: ["/api/"] };

export default function robots(): MetadataRoute.Robots {
  return {
    // Private and parked pages (/login, /account, /admin, /saved, /compare, /faq, …) are not
    // blocked here on purpose: they carry `robots: noindex`, and a crawler must fetch the page
    // to see that tag. /api/ stays disallowed for every agent, including AI crawlers.
    rules: [
      { userAgent: "*", ...PUBLIC_CRAWL },
      // Named explicitly for documentation: search/answer crawlers first, then training crawlers.
      // Google-Extended and Applebot-Extended govern AI training, not Search/Siri visibility.
      {
        userAgent: ["Googlebot", "Bingbot", "OAI-SearchBot", "ChatGPT-User", "PerplexityBot", "Claude-SearchBot", "Applebot", "GPTBot", "Google-Extended", "ClaudeBot", "Applebot-Extended"],
        ...PUBLIC_CRAWL,
      },
    ],
    sitemap: apiConfig.siteUrl ? `${apiConfig.siteUrl}/sitemap.xml` : undefined,
  };
}

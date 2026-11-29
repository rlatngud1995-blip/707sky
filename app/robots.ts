import type { MetadataRoute } from "next";

const SITE =
  "https://707sky.com";

/* 네이버(Yeti)·구글·다음 + AI 검색(GEO) 크롤러 모두 허용 */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: "Yeti", allow: "/" },
      { userAgent: "Googlebot", allow: "/" },
      { userAgent: "Daumoa", allow: "/" },
      { userAgent: "GPTBot", allow: "/" },
      { userAgent: "OAI-SearchBot", allow: "/" },
      { userAgent: "ChatGPT-User", allow: "/" },
      { userAgent: "ClaudeBot", allow: "/" },
      { userAgent: "Claude-SearchBot", allow: "/" },
      { userAgent: "PerplexityBot", allow: "/" },
      { userAgent: "Google-Extended", allow: "/" },
      { userAgent: "*", allow: "/" },
    ],

    sitemap: [
      `${SITE}/sitemap.xml`,
      `${SITE}/rss.xml`,
    ],

    host:
      SITE,
  };
}

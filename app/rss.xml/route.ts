import { regions } from "@/data/regions";
import { vehicles } from "@/data/vehicles";

/* 네이버 서치어드바이저 RSS 제출용 피드 (/rss.xml) */

const SITE = "https://707sky.com";
const UPDATED = new Date("2026-11-29T09:00:00+09:00").toUTCString();

export const dynamic = "force-static";

function esc(s: string) {
  return s
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

export function GET() {
  const items: { title: string; link: string; desc: string }[] = [
    {
      title: "스카이차 이용 가이드 | 톤수 고르는 법·요금 기준·준비사항",
      link: `${SITE}/guide`,
      desc: "1톤~5톤 스카이차 톤수 고르는 법, 전국 스카이협회 표준 단가 기준 요금, 문의 전 준비할 정보.",
    },
    {
      title: "707스카이 | 서울·경기·인천 스카이차",
      link: SITE,
      desc: "서울·경기·인천 스카이차 전문 707스카이. 1톤부터 5톤까지 간판·외벽·철골·시설물 고소작업.",
    },
    ...[
      ["seoul", "서울"],
      ["gyeonggi", "경기"],
      ["incheon", "인천"],
    ].map(([slug, name]) => ({
      title: `${name} 스카이차 | 707스카이`,
      link: `${SITE}/area/${slug}`,
      desc: `${name} 전 지역 스카이차 배차 안내. 1톤~5톤 간판·외벽·철골 고소작업.`,
    })),
    ...vehicles.map((v) => ({
      title: v.seoTitle,
      link: `${SITE}/vehicles/${v.slug}`,
      desc: v.seoDescription,
    })),
    ...regions.map((r) => ({
      title: `${r.provinceName} ${r.name} 스카이차 | 707스카이`,
      link: `${SITE}/area/${r.province}/${r.slug}`,
      desc: r.description,
    })),
  ];

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0">
<channel>
<title>707스카이 | 서울·경기·인천 스카이차</title>
<link>${SITE}</link>
<description>서울·경기·인천 스카이차 전문 707스카이 지역·차량 안내</description>
<language>ko</language>
<lastBuildDate>${UPDATED}</lastBuildDate>
${items
  .map(
    (i) => `<item>
<title>${esc(i.title)}</title>
<link>${i.link}</link>
<guid isPermaLink="true">${i.link}</guid>
<description>${esc(i.desc)}</description>
<pubDate>${UPDATED}</pubDate>
</item>`
  )
  .join("\n")}
</channel>
</rss>`;

  return new Response(xml, {
    headers: { "Content-Type": "application/rss+xml; charset=utf-8" },
  });
}

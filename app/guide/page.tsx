import type { Metadata } from "next";
import Link from "next/link";

import { regions } from "@/data/regions";
import { DISPLAY_PHONE, PHONE, smsHref } from "@/lib/skyseo";

const SITE = "https://707sky.com";
const PAGE_URL = `${SITE}/guide`;
const UPDATED = "2026-11-29";

const TITLE = "스카이차 이용 가이드 | 톤수 고르는 법·요금 기준·준비사항 | 707스카이";
const DESC =
  "스카이차(고소작업차)를 처음 부르는 분을 위한 안내. 1톤~5톤 톤수 고르는 법, 전국 스카이협회 표준 단가 기준 요금, 문의 전 준비할 정보, 도로 작업 시 확인할 점을 정리했습니다.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESC,
  alternates: { canonical: PAGE_URL },
  openGraph: {
    type: "article",
    locale: "ko_KR",
    url: PAGE_URL,
    siteName: "707스카이",
    title: TITLE,
    description: DESC,
    images: [{ url: "/IMG_2251.jpeg", width: 1200, height: 630, alt: "스카이차 고소작업 현장" }],
  },
};

const summary = [
  ["스카이차란", "트럭에 접이식 붐(팔)과 작업대(바스켓)를 단 고소작업 차량입니다. 사람이 바스켓에 타고 높은 곳에서 간판·외벽·전기 작업을 합니다."],
  ["이용 단위", "1시간 기본, 오전·오후(4시간), 하루(8시간) 단위로 부르며, 운전·장비 조작 기사가 함께 옵니다."],
  ["기본 요금", "전국 스카이협회 표준 단가표 기준 1~3.5톤 기본 30만원, 4시간 40만원, 하루 60만원입니다."],
  ["톤수 선택", "작업 높이(층수), 차를 세울 도로 폭, 전선·가로수 같은 장애물로 정합니다. 현장 사진이 가장 정확합니다."],
];

const tonnage = [
  { name: "1톤", slug: "1ton", fit: "골목 상가 간판, 이면도로, 좁은 현장", note: "차체가 작아 진입이 쉽습니다." },
  { name: "2.5톤", slug: "2-5ton", fit: "일반 상가 건물 간판·외벽·조명", note: "가장 두루 쓰이는 차량입니다." },
  { name: "3.5톤", slug: "3-5ton", fit: "공장·창고 철골, 지붕, 실내외 시설물", note: "작업 반경이 필요한 현장에 맞습니다." },
  { name: "4.5톤", slug: "4-5ton", fit: "중대형 건물, 높은 작업 위치", note: "높이와 반경을 함께 확보합니다." },
  { name: "5톤", slug: "5ton", fit: "고층 외벽, 대형 간판, 대형 현장", note: "차를 세울 공간을 먼저 확인합니다." },
];

const prices = [
  { car: "1~3.5톤", base: "30만원", half: "40만원", day: "60만원" },
  { car: "5톤 (45M)", base: "40만원", half: "50만원", day: "70만원" },
  { car: "5톤 (54M)", base: "50만원", half: "70만원", day: "90만원" },
  { car: "17.5톤 (58M)", base: "-", half: "90만원", day: "120만원" },
  { car: "19.5톤 (75M)", base: "-", half: "130만원", day: "180만원" },
];

const checklist = [
  { no: "01", title: "작업 주소", desc: "동·번지까지 알려 주시면 이동 시간과 진입로를 확인합니다." },
  { no: "02", title: "작업 높이", desc: "몇 층 높이에서 작업하는지, 건물 전체 층수가 몇 층인지 알려 주세요." },
  { no: "03", title: "작업 내용", desc: "간판 설치·철거, 외벽 보수, 조명, 철골, 현수막 등 작업 종류를 알려 주세요." },
  { no: "04", title: "현장 사진", desc: "건물 정면과 차를 세울 도로가 함께 나온 사진이면 톤수를 바로 안내할 수 있습니다." },
];

const cautions = [
  { title: "도로에 차를 세울 때", desc: "차도나 인도에 차량을 세워야 하면 관할 기관 신고나 신호수 배치가 필요할 수 있어 미리 확인합니다." },
  { title: "전선·가로수 간섭", desc: "붐이 올라가는 경로에 전선이나 나무가 있으면 차량 위치나 톤수가 달라집니다." },
  { title: "바닥 상태", desc: "아웃트리거(지지대)를 펼 바닥이 약하거나 경사가 심하면 받침을 준비하거나 위치를 바꿉니다." },
  { title: "날씨", desc: "강풍·우천 시에는 안전을 위해 작업 일정을 조정하며, 전날 기상 상황을 보고 다시 안내합니다." },
];

const faq = [
  { q: "스카이차와 고소작업차는 같은 건가요?", a: "네. 현장에서는 붐과 작업대를 단 트럭형 고소작업차를 흔히 스카이차라고 부릅니다." },
  { q: "스카이차는 하루에 얼마인가요?", a: "전국 스카이협회 표준 단가표 기준 1~3.5톤은 하루(8시간) 60만원, 5톤(45M)은 70만원, 5톤(54M)은 90만원입니다. 현장 조건에 따라 달라질 수 있습니다." },
  { q: "1시간만 써도 되나요?", a: "네. 1시간 기본으로 이용할 수 있으며, 1~3.5톤 기본 요금은 30만원입니다." },
  { q: "몇 층까지 작업할 수 있나요?", a: "차량 톤수와 붐 길이에 따라 다릅니다. 작업할 층수와 건물 사진을 보내 주시면 맞는 차량을 안내해 드립니다." },
  { q: "기사님이 함께 오나요?", a: "네. 운전과 장비 조작을 함께 하는 기사님이 배차되며, 작업자는 바스켓에 탑승해 작업합니다." },
  { q: "당일 배차도 되나요?", a: "차량 일정에 따라 가능합니다. 작업 주소와 시간을 알려 주시면 바로 확인해 드립니다." },
  { q: "어느 지역까지 출동하나요?", a: "서울 25개 구, 경기도 시·군, 인천 구·군 등 수도권 전 지역으로 출동합니다." },
  { q: "사진으로 견적을 받을 수 있나요?", a: "네. 작업할 곳 사진과 주소를 문자로 보내 주시면 차량과 예상 시간을 먼저 안내해 드립니다." },
];

export default function GuidePage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        "@id": `${PAGE_URL}#article`,
        headline: "스카이차 이용 가이드: 톤수 고르는 법·요금 기준·준비사항",
        description: DESC,
        inLanguage: "ko-KR",
        datePublished: UPDATED,
        dateModified: UPDATED,
        mainEntityOfPage: PAGE_URL,
        image: `${SITE}/IMG_2251.jpeg`,
        author: { "@id": `${SITE}/#business` },
        publisher: { "@id": `${SITE}/#business` },
        about: ["스카이차", "고소작업차", "스카이차 요금", "스카이차 대여"],
      },
      {
        "@type": "HowTo",
        name: "스카이차 부르는 방법",
        description: "스카이차를 부르기 전에 준비할 정보와 배차 순서",
        step: checklist.map((c, i) => ({
          "@type": "HowToStep",
          position: i + 1,
          name: c.title,
          text: c.desc,
        })),
      },
      {
        "@type": "FAQPage",
        mainEntity: faq.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "707스카이", item: SITE },
          { "@type": "ListItem", position: 2, name: "스카이차 이용 가이드", item: PAGE_URL },
        ],
      },
    ],
  };

  const provinces = [
    ["seoul", "서울"],
    ["gyeonggi", "경기"],
    ["incheon", "인천"],
  ] as const;

  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <section className="proSection proDark" style={{ paddingTop: 70 }}>
        <div className="proInner">
          <nav style={{ fontSize: 13, marginBottom: 26, color: "#c5c6bc" }} aria-label="breadcrumb">
            <Link href="/" style={{ color: "#a4b274", textDecoration: "none", fontWeight: 900 }}>707스카이</Link>
            {" › "}스카이차 이용 가이드
          </nav>
          <span className="smallTitle light">SKY TRUCK GUIDE</span>
          <h1 className="proTitle">스카이차 이용 가이드</h1>
          <p className="proLead">
            스카이차는 <strong>작업 높이·차를 세울 자리·장애물</strong> 세 가지로 톤수가 정해지고, 요금은
            <strong> 1시간·4시간·8시간 단위</strong>로 계산됩니다. 서울·경기·인천에서 스카이차를 처음 부르는 분이
            꼭 알아야 할 내용을 707스카이가 정리했습니다.
          </p>
          <p style={{ fontSize: 12, color: "#8d9084", margin: 0 }}>최종 업데이트 {UPDATED} · 작성 707스카이</p>
        </div>
      </section>

      <section className="proSection">
        <div className="proInner">
          <span className="smallTitle">SUMMARY</span>
          <h2 className="proTitle">한눈에 보기</h2>
          <div className="proTableWrap">
            <table className="proTable">
              <tbody>
                {summary.map(([k, v]) => (
                  <tr key={k}>
                    <td>{k}</td>
                    <td>{v}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="proSection">
        <div className="proInner">
          <span className="smallTitle">TONNAGE</span>
          <h2 className="proTitle">스카이차 톤수 고르는 법</h2>
          <p className="proLead">
            높이만 보고 큰 차를 부르면 골목에 들어가지 못하는 경우가 있습니다. 반대로 작은 차는 붐 길이가 부족할 수
            있습니다. 아래 표는 현장 유형별로 많이 쓰는 톤수입니다.
          </p>
          <div className="proTableWrap">
            <table className="proTable">
              <thead>
                <tr>
                  <th>톤수</th>
                  <th>잘 맞는 현장</th>
                  <th>특징</th>
                </tr>
              </thead>
              <tbody>
                {tonnage.map((t) => (
                  <tr key={t.slug}>
                    <td>
                      <Link href={`/vehicles/${t.slug}`}>{t.name} 스카이차</Link>
                    </td>
                    <td>{t.fit}</td>
                    <td>{t.note}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="proSection proDark">
        <div className="proInner">
          <span className="smallTitle light">PRICE</span>
          <h2 className="proTitle">스카이차 요금 기준</h2>
          <p className="proLead">
            707스카이는 전국 스카이협회 표준 단가표를 기준으로 안내합니다. 이동 거리, 작업 조건, 야간·휴일 여부에 따라
            달라질 수 있어 최종 금액은 상담 때 확정합니다.
          </p>
          <div className="proTableWrap">
            <table className="proTable">
              <thead>
                <tr>
                  <th>차량</th>
                  <th>기본 (1시간)</th>
                  <th>오전 / 오후 (4시간)</th>
                  <th>하루 (8시간)</th>
                </tr>
              </thead>
              <tbody>
                {prices.map((r) => (
                  <tr key={r.car}>
                    <td>{r.car}</td>
                    <td>{r.base}</td>
                    <td>{r.half}</td>
                    <td>{r.day}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="proSection">
        <div className="proInner">
          <span className="smallTitle">CHECKLIST</span>
          <h2 className="proTitle">문의 전 준비할 4가지</h2>
          <div className="proGrid4">
            {checklist.map((c) => (
              <div className="proCard" key={c.no}>
                <b>{c.no}</b>
                <strong>{c.title}</strong>
                <p>{c.desc}</p>
              </div>
            ))}
          </div>
          <a href={smsHref()} className="proSmsLink">문자로 현장 사진 보내기 →</a>
        </div>
      </section>

      <section className="proSection">
        <div className="proInner">
          <span className="smallTitle">SAFETY</span>
          <h2 className="proTitle">작업 전 확인할 점</h2>
          <div className="proGrid4">
            {cautions.map((c) => (
              <div className="proCard" key={c.title}>
                <strong>{c.title}</strong>
                <p>{c.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="proSection">
        <div className="proInner">
          <span className="smallTitle">FAQ</span>
          <h2 className="proTitle">스카이차 자주 묻는 질문</h2>
          <div className="proFaq">
            {faq.map((f) => (
              <details key={f.q} open>
                <summary>{f.q}</summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="proSection">
        <div className="proInner">
          <span className="smallTitle">LOCAL PAGE</span>
          <h2 className="proTitle">지역별 스카이차</h2>
          {provinces.map(([prov, name]) => (
            <div className="proAreaBlock" key={prov}>
              <h3>
                <Link href={`/area/${prov}`}>{name} 스카이차</Link>
              </h3>
              <div className="proAreaLinks">
                {regions
                  .filter((r) => r.province === prov)
                  .map((r) => (
                    <Link key={r.slug} href={`/area/${r.province}/${r.slug}`}>
                      {r.name} 스카이차
                    </Link>
                  ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="cta">
        <span className="smallTitle dark">CONTACT</span>
        <h2>
          톤수가 헷갈리면
          <br />
          사진 한 장이면 됩니다.
        </h2>
        <p>
          작업 주소와 현장 사진을 보내 주시면
          <br />
          맞는 차량과 예상 시간을 안내해 드립니다.
        </p>
        <a
          href={`tel:${PHONE}`}
          style={{
            display: "inline-flex",
            alignItems: "center",
            justifyContent: "center",
            minWidth: "180px",
            minHeight: "56px",
            marginTop: "32px",
            padding: "0 24px",
            background: "#10130d",
            color: "#fff",
            fontWeight: 900,
            fontSize: "13px",
          }}
        >
          {DISPLAY_PHONE}
        </a>
      </section>
    </main>
  );
}

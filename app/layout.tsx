import type { Metadata } from "next";
import "./globals.css";

import CallBar from "./components/CallBar";

const SITE = "https://707sky.com";

const FAVICON =
  "/46E73DAA-C762-45EE-A1F4-6FD884C8C199.png";

const PHONE =
  "010-9413-4686";

export const metadata: Metadata = {
  metadataBase: new URL(SITE),

  title: {
    default:
      "707스카이 | 서울·경기·인천 스카이차",

    template:
      "%s",
  },

  description:
    "서울·경기·인천 스카이차 전문 707스카이. 1톤부터 5톤까지 간판·외벽·철골·시설물 고소작업 상담.",

  keywords: [
    "707스카이",
    "스카이차",
    "서울 스카이차",
    "경기 스카이차",
    "경기도 스카이차",
    "인천 스카이차",
    "1톤 스카이차",
    "2.5톤 스카이차",
    "3.5톤 스카이차",
    "4.5톤 스카이차",
    "5톤 스카이차",
    "고소작업차",
    "간판 스카이차",
    "외벽 스카이차",
    "철골 스카이차",
    "공장 스카이차",
  ],

  authors: [
    {
      name: "707스카이",
    },
  ],

  creator:
    "707스카이",

  publisher:
    "707스카이",

  category:
    "스카이차 고소작업",

  alternates: {
    canonical:
      SITE,
  },

  robots: {
    index: true,
    follow: true,

    googleBot: {
      index: true,
      follow: true,

      "max-image-preview":
        "large",

      "max-snippet":
        -1,

      "max-video-preview":
        -1,
    },
  },

  icons: {
    icon: [
      {
        url: FAVICON,
        type: "image/png",
      },
    ],

    shortcut:
      FAVICON,

    apple: [
      {
        url: FAVICON,
        type: "image/png",
      },
    ],
  },

  openGraph: {
    type:
      "website",

    locale:
      "ko_KR",

    url:
      SITE,

    siteName:
      "707스카이",

    title:
      "707스카이 | 서울·경기·인천 스카이차",

    description:
      "서울·경기·인천 스카이차 전문 707스카이. 1톤부터 5톤까지 고소작업 상담.",

    images: [
      {
        url:
          "/IMG_2251.jpeg",

        width:
          1200,

        height:
          630,

        alt:
          "707스카이 스카이차 작업 현장",
      },
    ],
  },

  twitter: {
    card:
      "summary_large_image",

    title:
      "707스카이 | 서울·경기·인천 스카이차",

    description:
      "서울·경기·인천 스카이차 전문 707스카이. 1톤부터 5톤까지 고소작업 상담.",

    images: [
      "/IMG_2251.jpeg",
    ],
  },

  other: {
    "format-detection":
      "telephone=yes",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const organizationJsonLd = {
    "@context": "https://schema.org",
    "@type": ["LocalBusiness", "ProfessionalService"],
    "@id": `${SITE}/#business`,
    name: "707스카이",
    alternateName: ["707 SKY", "707sky", "칠공칠스카이"],
    url: SITE,
    logo: `${SITE}${FAVICON}`,
    image: [`${SITE}/IMG_2251.jpeg`, `${SITE}/IMG_2254.jpeg`, `${SITE}/IMG_2248.jpeg`],
    telephone: "+82-10-9413-4686",
    priceRange: "300,000원~1,800,000원",
    currenciesAccepted: "KRW",
    description:
      "707스카이는 서울·경기·인천 수도권에서 1톤·2.5톤·3.5톤·4.5톤·5톤 스카이차(고소작업차)를 기사 포함으로 배차하는 스카이차 전문 업체입니다. 간판 설치·철거, 건물 외벽 보수, 전기·조명, 공장·창고 철골, 현수막, 창호 등 고소작업을 전국 스카이협회 표준 단가표 기준으로 안내합니다.",
    slogan: "필요한 현장에 필요한 장비를",
    knowsAbout: [
      "스카이차",
      "고소작업차",
      "스카이차 대여",
      "스카이차 임대",
      "간판 설치 고소작업",
      "건물 외벽 보수",
      "공장 철골 작업",
      "현수막 설치",
    ],
    areaServed: [
      { "@type": "AdministrativeArea", name: "서울특별시" },
      { "@type": "AdministrativeArea", name: "경기도" },
      { "@type": "AdministrativeArea", name: "인천광역시" },
    ],
    contactPoint: {
      "@type": "ContactPoint",
      telephone: "+82-10-9413-4686",
      contactType: "customer service",
      areaServed: "KR",
      availableLanguage: ["Korean"],
    },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "707스카이 스카이차 배차 요금 (전국 스카이협회 표준 단가표 기준)",
      itemListElement: [
        { name: "1~3.5톤 스카이차 기본(1시간)", price: 300000 },
        { name: "1~3.5톤 스카이차 오전·오후(4시간)", price: 400000 },
        { name: "1~3.5톤 스카이차 하루(8시간)", price: 600000 },
        { name: "5톤(45M) 스카이차 기본(1시간)", price: 400000 },
        { name: "5톤(45M) 스카이차 하루(8시간)", price: 700000 },
        { name: "5톤(54M) 스카이차 하루(8시간)", price: 900000 },
      ].map((o) => ({
        "@type": "Offer",
        priceCurrency: "KRW",
        price: o.price,
        itemOffered: { "@type": "Service", name: o.name, serviceType: "스카이차 고소작업" },
      })),
    },
  };

  const websiteJsonLd = {
    "@context":
      "https://schema.org",

    "@type":
      "WebSite",

    name:
      "707스카이",

    url:
      SITE,

    inLanguage:
      "ko-KR",

    publisher: {
      "@id":
        `${SITE}/#business`,

      "@type":
        "Organization",

      name:
        "707스카이",

      logo: {
        "@type":
          "ImageObject",

        url:
          `${SITE}${FAVICON}`,
      },
    },
  };

  return (
    <html lang="ko">
      <head>
        <meta
          name="naver-site-verification"
          content="48713f453b8fe896e4b882e755a6a3a6868d3fba"
        />

        <meta
          name="theme-color"
          content="#0d100b"
        />

        <meta
          name="format-detection"
          content="telephone=yes"
        />

        <link
          rel="icon"
          href={FAVICON}
          type="image/png"
        />

        <link
          rel="shortcut icon"
          href={FAVICON}
          type="image/png"
        />

        <link
          rel="alternate"
          type="application/rss+xml"
          title="707스카이 RSS"
          href="/rss.xml"
        />

        <link
          rel="apple-touch-icon"
          href={FAVICON}
        />

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html:
              JSON.stringify(
                organizationJsonLd
              ),
          }}
        />

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html:
              JSON.stringify(
                websiteJsonLd
              ),
          }}
        />
      </head>

      <body>
        {children}

        <CallBar />
      </body>
    </html>
  );
}

import { LOCAL, type LocalInfo } from "@/data/local";

/* =====================================
   지역·차량 페이지 고유 문구 생성기
   - 같은 지역·차량이면 항상 같은 결과
   - 지역이나 차량이 다르면 제목·설명·본문 조합이 달라집니다.
   문장 안 {d} = 지역 이름, {dong} = 대표 동네
===================================== */

export const COMPANY = "707스카이";
export const PHONE = "01094134686";
export const DISPLAY_PHONE = "010-9413-4686";

export function smsHref(text = "") {
  const body = `[707스카이 문의]\n작업 주소(동까지):\n작업 내용(간판/외벽/철골 등):\n작업 높이(층수):\n희망 날짜·시간:${text ? `\n${text}` : ""}\n※ 현장 사진을 함께 보내 주시면 차량을 정확히 안내해 드립니다.`;
  return `sms:${PHONE}?&body=${encodeURIComponent(body)}`;
}

type Faq = { q: string; a: string };

const DISTRICT_SUBS = ["간판·외벽 고소작업", "1톤~5톤 스카이차 대여", "스카이차 임대·당일 배차 상담", "고소작업차 출장"];

const VEHICLE_SUBS: Record<string, string[]> = {
  "1ton": ["골목 상가 간판 작업", "소형 고소작업", "좁은 현장 스카이차"],
  "2-5ton": ["간판·외벽 작업", "현수막·조명 작업", "중층 건물 외벽 보수"],
  "3-5ton": ["공장·철골 작업", "창고 지붕·설비 작업", "시설물 설치·보수"],
  "4-5ton": ["고층 외벽 작업", "대형 간판 설치", "높은 시설물 작업"],
  "5ton": ["고층 외벽·대형 간판", "높은 작업 위치 대응", "대형 현장 고소작업"],
};

const HOOKS = [
  "작업 높이와 진입로를 확인해 맞는 차량을 배차합니다.",
  "현장 사진을 보내 주시면 필요한 톤수를 먼저 안내해 드립니다.",
  "전국 스카이협회 표준 단가표 기준으로 요금을 안내합니다.",
];

const INTRO = [
  "{d}에서 스카이차를 부를 때 가장 먼저 확인하는 것은 작업 높이와 차량을 세울 자리입니다. 건물 층수와 앞 도로 폭을 알려 주시면 1톤부터 5톤 중 맞는 차량을 안내해 드립니다.",
  "{d} 현장은 골목 상가부터 큰 건물까지 조건이 다양합니다. 같은 간판 작업이라도 전선·가로수 간섭, 주차 공간에 따라 필요한 차량이 달라 사진으로 먼저 확인합니다.",
  "{d}에서는 간판 설치·철거, 외벽 보수, 전기·조명, 공장 철골 작업 등 고소작업 의뢰를 받고 있습니다. 작업 시간은 1시간 기본, 오전·오후, 하루 단위로 상담합니다.",
];

const SITUATIONS = [
  "{dong} 상가 간판을 교체하거나 철거해야 할 때",
  "{dong} 건물 외벽 균열·실리콘 보수가 필요할 때",
  "{dong} 외부 조명이나 CCTV를 높은 곳에 달아야 할 때",
  "{dong} 공장·창고 지붕이나 철골 구조물을 보수할 때",
  "{dong} 건물에 현수막을 걸거나 내려야 할 때",
  "{dong} 높은 창호·유리 교체 작업이 필요할 때",
  "{dong} 가로수·조경수 가지를 정리해야 할 때",
  "{dong} 건물 외벽 사인물·채널 간판을 새로 달 때",
];

const VEHICLE_TIPS: Record<string, string> = {
  "1ton": "1톤은 차체가 작아 골목, 이면도로, 상가 앞처럼 공간이 좁은 곳에서 쓰기 좋습니다.",
  "2-5ton": "2.5톤은 간판·외벽·조명 등 일반적인 상가 건물 작업에 두루 쓰이는 차량입니다.",
  "3-5ton": "3.5톤은 공장·창고 철골, 실내외 시설물처럼 작업 반경이 필요한 현장에 맞습니다.",
  "4-5ton": "4.5톤은 중대형 건물과 높은 작업 위치가 있는 현장에 대응하는 차량입니다.",
  "5ton": "5톤은 높은 작업 높이가 필요한 대형 현장에 쓰이며, 차량을 세울 공간을 먼저 확인합니다.",
};

export const FAQ: Faq[] = [
  { q: "스카이차 요금은 어떻게 되나요?", a: "전국 스카이협회 표준 단가표를 기준으로 1시간 기본, 오전·오후(4시간), 하루(8시간) 단위로 안내합니다. 1~3.5톤 기본 30만원, 하루 60만원이며 현장 조건에 따라 달라질 수 있습니다." },
  { q: "몇 톤 차량을 불러야 할지 모르겠어요.", a: "작업할 위치의 층수(높이)와 차량을 세울 도로 폭, 전선·가로수 같은 장애물을 알려 주시면 맞는 톤수를 안내해 드립니다." },
  { q: "당일 배차도 되나요?", a: "차량 일정에 따라 가능합니다. 작업 주소와 시간을 알려 주시면 바로 확인해 드립니다." },
  { q: "기사님이 함께 오나요?", a: "네, 스카이차는 운전과 장비 조작을 함께 하는 기사님이 배차됩니다." },
  { q: "비가 오면 작업이 되나요?", a: "강풍·우천 시에는 안전을 위해 작업 일정을 조정할 수 있습니다. 전날 기상 상황을 보고 다시 안내해 드립니다." },
  { q: "도로에 차를 세워도 되나요?", a: "작업 위치와 도로 상황에 따라 다릅니다. 필요한 경우 관할 기관 신고나 신호수 배치가 필요할 수 있어 미리 확인합니다." },
  { q: "사진으로 견적을 받을 수 있나요?", a: "네, 작업할 곳 사진과 주소를 문자로 보내 주시면 차량과 예상 시간을 먼저 안내해 드립니다." },
  { q: "스카이차 1시간만 불러도 되나요?", a: "네, 1시간 기본으로 이용할 수 있습니다. 1~3.5톤 기본 요금은 30만원이며, 작업이 길어지면 오전·오후(4시간)나 하루(8시간) 단위가 더 경제적입니다." },
  { q: "어느 지역까지 출동하나요?", a: "서울 25개 구, 경기도 시·군, 인천 구·군 등 수도권 전 지역으로 출동합니다. 지역별 페이지에서 동네별 현장 특징을 확인하실 수 있습니다." },
  { q: "스카이차와 고소작업차는 다른가요?", a: "현장에서는 트럭에 붐과 작업대(바스켓)를 단 고소작업차를 흔히 스카이차라고 부릅니다. 작업자가 바스켓에 타고 간판·외벽·전기 작업을 합니다." },
];

const KEYWORDS = ["스카이차", "스카이차대여", "스카이차임대", "고소작업차", "간판스카이", "스카이차요금"];

function hash(s: string) {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function gcd(a: number, b: number): number {
  return b === 0 ? a : gcd(b, a % b);
}

function pick<T>(arr: readonly T[], seed: number, count: number): T[] {
  const n = arr.length;
  let stride = (seed % (n - 1)) + 1;
  while (gcd(stride, n) !== 1) stride++;
  const out: T[] = [];
  for (let i = 0; i < Math.min(count, n); i++) out.push(arr[(seed + i * stride) % n]);
  return out;
}

export function getLocal(province: string, slug: string): LocalInfo | null {
  return LOCAL[`${province}/${slug}`] ?? null;
}

/* ---------- 2026-12 개편: 현장 유형·차량 관점 조합 ---------- */
const one = <T,>(arr: readonly T[], seed: number) => arr[seed % arr.length];
function hasB(w: string) {
  const c = w.charCodeAt(w.length - 1);
  return c >= 0xac00 && c <= 0xd7a3 && (c - 0xac00) % 28 !== 0;
}
const eul = (w: string) => w + (hasB(w) ? "을" : "를");

type Tag = "sign" | "tower" | "factory" | "alley" | "newtown" | "rural" | "market";
const TAG_RULES: [Tag, RegExp][] = [
  ["sign", /간판|상가|상권|사인물|학원가|로데오/],
  ["tower", /고층|오피스|빌딩|외벽|창호|주상복합/],
  ["factory", /공장|철골|창고|물류|산업단지|지식산업|철공/],
  ["alley", /골목|언덕|좁은|이면도로|주택가|1톤/],
  ["newtown", /신도시|신축|지구|택지|혁신/],
  ["rural", /전원|펜션|농|축사|비닐하우스|관광|조경|가로수/],
  ["market", /시장|역세권|번화가|먹자/],
];
const readTags = (note: string): Tag[] => {
  const t = TAG_RULES.filter(([, re]) => re.test(note)).map(([k]) => k);
  return t.length ? t : ["sign"];
};

type Cx = { d: string; a: string; b: string; c: string; what: string };
const TAG_TEXT: Record<Tag, ((x: Cx) => string)[]> = {
  sign: [
    (x) => `${x.a}·${x.b} 상가 간판 작업은 영업시간을 피해 이른 오전이나 마감 뒤로 잡는 경우가 많습니다. 원하는 시간대를 미리 알려 주시면 ${x.what} 배차를 그 시간에 맞춥니다.`,
    (x) => `${x.b} 상권 간판 교체는 기존 간판 철거와 새 간판 설치를 한 번에 하는 경우가 많아, 반나절(4시간) 단위로 잡으면 여유가 있습니다.`,
    (x) => `${x.c} 쪽 상가는 간판 위로 전선이 지나가는 곳이 많습니다. 사진으로 전선 위치를 먼저 보면 붐을 펼 방향과 차량 위치를 미리 정할 수 있습니다.`,
  ],
  tower: [
    (x) => `${x.a} 일대 빌딩 외벽·창호 작업은 높이가 관건입니다. 몇 층 높이에서 작업하는지 알려 주시면 ${x.what}로 닿는지, 더 큰 차량이 필요한지 바로 말씀드립니다.`,
    (x) => `${x.b} 오피스 건물은 건물 앞 정차가 어려운 곳이 많아, 관리실과 작업 위치·시간을 미리 협의해 두시면 당일 대기 시간이 줄어듭니다.`,
  ],
  factory: [
    (x) => `${x.a}·${x.c} 공장·창고 현장은 철골 보수, 지붕 판넬, 실내 설비 작업이 많아 작업 반경을 먼저 봅니다. 실내 작업이면 출입구 높이도 함께 알려 주세요.`,
    (x) => `${x.b} 산업 현장은 지게차·화물차 동선과 겹치지 않게 차량 위치를 잡는 것이 중요합니다. 현장 담당자분과 작업 구역을 미리 정해 두면 안전하게 진행할 수 있습니다.`,
    (x) => `${x.d} 물류창고·공장은 하루(8시간) 단위 작업이 많습니다. 작업 목록을 미리 정리해 주시면 한 번 배차로 여러 위치를 이어서 진행합니다.`,
  ],
  alley: [
    (x) => `${x.a} 골목처럼 길이 좁은 곳은 차체가 작은 1톤 스카이차가 들어가는지가 먼저입니다. 앞 도로 폭과 주차된 차량 사진이 있으면 판단이 빨라집니다.`,
    (x) => `${x.c} 주택가는 언덕과 이면도로가 많아, 차량을 세울 자리의 경사도 함께 봅니다. 경사가 심하면 위치를 옮기거나 차량을 바꿔 안내합니다.`,
  ],
  newtown: [
    (x) => `${x.b} 신축 건물은 준공 전후로 외벽 사인물, 조명, 실리콘 마감 작업이 몰립니다. 준공 일정이 정해져 있다면 미리 날짜를 잡아 두시는 게 좋습니다.`,
    (x) => `${x.a} 신도시 상가는 도로가 넓어 차량 진입은 쉽지만, 보행자가 많은 시간대를 피해 작업 시간을 정합니다.`,
  ],
  rural: [
    (x) => `${x.c} 쪽 전원·외곽 현장은 조경수 가지치기, 창고 지붕, 축사·비닐하우스 시설 작업 의뢰가 많습니다. 비포장 진입로라면 미리 말씀해 주세요.`,
    (x) => `${x.d} 외곽은 이동 거리가 있어 근처 다른 일정과 묶어 배차하는 경우가 많습니다. 가능한 날짜를 두세 개 알려 주시면 맞춰 드립니다.`,
  ],
  market: [
    (x) => `${x.a} 역세권·시장 주변은 낮 시간 유동 인구가 많아, 신호수 배치나 작업 구역 통제가 필요한지 미리 확인합니다.`,
    (x) => `${x.b} 번화가 작업은 차량 정차 시간이 제한되는 곳이 있어, 1시간 기본 작업으로 빠르게 끝낼 수 있는지 먼저 따져 봅니다.`,
  ],
};

const DUP = new Set(["jung", "dong", "seo", "nam", "buk", "gangseo"]);

export type SkyContent = {
  title: string;
  description: string;
  heading: string;
  lead: string;
  localNote: string;
  paras: string[];
  summary: { k: string; v: string }[];
  situTitle: string;
  vehicleTip: string | null;
  situations: string[];
  faq: Faq[];
  tags: string[];
};

/** vehicleSlug 를 주면 차량별 지역 페이지, 없으면 지역 페이지용 */
export function skyContent(
  region: { province: string; provinceName: string; slug: string; name: string },
  vehicle?: { slug: string; name: string },
): SkyContent {
  const seed = hash(`${region.province}|${region.slug}|${vehicle?.slug ?? "all"}`);
  const s2 = hash(`${region.name}#${vehicle?.slug ?? "all"}#${region.province}#v2`);
  const s3 = hash(`${vehicle?.slug ?? "all"}~${region.slug}~${region.province}`);
  const local = getLocal(region.province, region.slug);
  const dongs = local ? [local[0], local[1], local[2]] : [region.name, region.name, region.name];
  const [a, b, c] = dongs;
  const place = `${region.provinceName} ${region.name}`;
  const label = DUP.has(region.slug) ? place : region.name;
  const fill = (t: string, dong = dongs[0]) => t.replaceAll("{d}", region.name).replaceAll("{dong}", dong);

  const subs = vehicle ? VEHICLE_SUBS[vehicle.slug] ?? DISTRICT_SUBS : DISTRICT_SUBS;
  const sub = one(subs, seed);
  const hook = one(HOOKS, seed >>> 3);
  const what = vehicle ? `${vehicle.name} 스카이차` : "스카이차";
  const x: Cx = { d: region.name, a, b, c, what };

  const note = local ? local[3] : "";
  const tags = readTags(note);
  const paras = local
    ? [tags[s2 % tags.length], tags[(s2 + 1) % tags.length]]
        .filter((t, i, arr) => arr.indexOf(t) === i)
        .map((t, i) => one(TAG_TEXT[t], (s2 >>> (4 + i * 3)) + i)(x))
    : [];

  const base = fill(one(INTRO, seed >>> 5)).split(/(?<=다\.)\s+/);
  const bridge = one(
    [
      `${a}·${b} 현장은 차량을 세울 자리부터 확인합니다.`,
      `${c} 쪽에서 ${eul(what)} 부르실 땐 작업 층수와 앞 도로 폭만 알려 주셔도 됩니다.`,
      `${region.name} 어디든 같은 단가 기준으로 안내하고, 현장 조건이 다르면 미리 말씀드립니다.`,
      `${a}부터 ${c}까지 ${region.name} 전 지역으로 출동합니다.`,
      `사진 한 장이면 ${what}로 닿는 높이인지 바로 확인해 드립니다.`,
    ],
    s3 >>> 3,
  );
  const first = base[s3 % base.length];
  const lead = (s2 >>> 2) % 2 ? `${first} ${bridge}` : `${bridge} ${first}`;

  const qa = (pairs: [string, string][], k: number): Faq => {
    const [q, ans] = one(pairs, (s3 >>> k) + k);
    return { q, a: ans };
  };
  const localFaq: Faq[] = [
    qa([
      [`${a}에도 ${what} 출동하나요?`, `네, ${a}, ${b}, ${c} 등 ${region.name} 전 지역으로 출동합니다. 작업 주소와 시간을 알려 주시면 차량 일정을 바로 확인해 드립니다.`],
      [`${region.name} ${a} 쪽도 배차되나요?`, `배차됩니다. ${c}까지 같은 기준으로 출동하며, 주소는 동까지만 알려 주셔도 상담이 됩니다.`],
      [`${a} 현장인데 당일 가능할까요?`, `당일 배차는 차량 일정에 따라 달라서, 원하시는 시간과 작업 높이를 먼저 문자로 보내 주시면 빠르게 답드립니다.`],
    ], 1),
    qa([
      [`${region.name}에서 ${what} 요금은 어떻게 되나요?`, `전국 스카이협회 표준 단가표 기준으로 1시간 기본, 오전·오후(4시간), 하루(8시간) 단위로 안내합니다. 이동 거리나 현장 조건이 다르면 미리 말씀드립니다.`],
      [`${region.name} ${what} 반나절 이용도 되나요?`, `네, 오전·오후(4시간) 단위로 이용할 수 있습니다. 작업이 1시간 안에 끝날지, 반나절이 필요할지 사진을 보고 함께 정해 드립니다.`],
    ], 3),
    qa([
      [`${b} 골목도 차량이 들어가나요?`, `도로 폭과 주차 차량에 따라 다릅니다. 앞 도로 사진을 보내 주시면 1톤 등 맞는 차량으로 안내해 드립니다.`],
      [`${b} 상가 앞에 차를 세울 수 있을까요?`, `작업 위치와 도로 상황에 따라 다릅니다. 필요하면 관할 기관 신고나 신호수 배치를 미리 안내해 드립니다.`],
    ], 5),
  ];
  const faq = [...pick(FAQ, seed >>> 11, 2), ...pick(localFaq, s2 >>> 14, 2)];

  const T = [
    () => `${label} ${what} 출장 | ${sub} - ${COMPANY}`,
    () => `${place} ${what}, ${a} 당일 배차 상담 | ${COMPANY}`,
    () => `${label} ${sub} · ${what} ${COMPANY}`,
    () => `${what} ${label}(${a}·${b}) 요금 안내 | ${COMPANY}`,
    () => `${place} ${sub} 출장 - ${COMPANY}`,
    () => `${label} ${what} 대여·임대 | ${COMPANY}`,
  ];
  const D = [
    () => `${place}(${dongs.join("·")}) ${what} 출장. ${hook} 간판·외벽·전기·철골 고소작업 상담 ${DISPLAY_PHONE}.`,
    () => `${a}·${b} 포함 ${region.name} ${what} 배차. ${hook} 작업 층수와 도로 폭만 알려 주세요. ${DISPLAY_PHONE}`,
    () => `${region.name}에서 ${eul(what)} 찾으신다면 1시간 기본부터 하루 단위까지 상담. ${hook}`,
    () => `${hook} ${place} ${c} 등 전 지역 ${what} 대여·임대, 현장 사진으로 톤수 안내. ${DISPLAY_PHONE}`,
  ];

  return {
    title: one(T, s2 >>> 1)(),
    description: one(D, s2 >>> 5)().slice(0, 155),
    heading: one([`${region.name} ${what} 현장 안내`, `${region.name} ${what}, 이런 점을 먼저 봅니다`, `${region.name}에서 ${eul(what)} 부르기 전에`], s2 >>> 7),
    lead,
    localNote: local ? `${note} ${dongs.join(", ")} 등 ${region.name} 전 지역으로 출동합니다.` : `${place} 전 지역으로 출동합니다.`,
    paras,
    summary: pick(
      [
        { k: "출동 지역", v: `${place} — ${dongs.filter((d, i, arr) => arr.indexOf(d) === i).join(", ")} 등` },
        { k: "많은 의뢰", v: pick(SITUATIONS, s3 >>> 9, 2).map((t) => fill(t, "").trim()).join(" / ") },
        { k: "요금 기준", v: "전국 스카이협회 표준 단가표, 1시간·4시간·8시간 단위" },
        { k: "상담 방법", v: "작업 주소, 층수, 앞 도로 사진을 문자로 보내면 맞는 톤수 안내" },
        { k: "차량", v: vehicle ? `${vehicle.name} 스카이차 (기사 포함)` : "1톤~5톤 스카이차 (기사 포함)" },
      ],
      s2 >>> 12,
      4,
    ),
    situTitle: one([`${region.name}에서 이런 작업을 많이 합니다`, `이럴 때 ${region.name} ${what} 부르세요`, `${region.name} 고소작업 의뢰 예시`], s2 >>> 8),
    vehicleTip: vehicle ? VEHICLE_TIPS[vehicle.slug] ?? null : null,
    situations: pick(SITUATIONS, seed >>> 7, 3).map((t, i) => fill(t, dongs[i])),
    faq,
    tags: pick(KEYWORDS, seed >>> 13, 3).map((k) => `${region.name} ${vehicle ? `${vehicle.name}${k}` : k}`),
  };
}

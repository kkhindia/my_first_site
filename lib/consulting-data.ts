export interface ServiceItem {
  id: string;
  category: "buy" | "value-up" | "commercial" | "portfolio";
  categoryLabel: string;
  title: string;
  summary: string;
  deliverables: string[];
  recommendedFor: string;
}

export interface ProcessStep {
  step: string;
  title: string;
  description: string;
}

export interface CaseScenario {
  id: string;
  category: "commercial" | "buy" | "value-up" | "portfolio";
  tag: string;
  title: string;
  challenge: string;
  approach: string;
  outcomeFocus: string;
}

export interface PrincipleItem {
  number: string;
  title: string;
  description: string;
}

export const SITE_CONFIG = {
  brandName: "김기환 부동산 컨설팅",
  brandEnglish: "KIM KI-HWAN REAL ESTATE ADVISORY",
  consultantName: "김기환",
  consultantTitle: "대표 컨설턴트",
  heroEyebrow: "PRIVATE REAL ESTATE ADVISORY",
  heroTitleLine1: "자산의 본질적 가치를 읽고,",
  heroTitleLine2: "확실한 부동산 전략을 설계합니다",
  heroDescription:
    "상업용 빌딩부터 주거·수익형 자산까지, 데이터 기반 입지 분석과 보수적 리스크 검토를 통해 고객의 목표에 부합하는 최적의 의사결정을 지원합니다.",
  contact: {
    phone: "02-0000-0000 (상담 번호 입력 필요)",
    email: "contact@example.com (이메일 입력 필요)",
    office: "서울특별시 강남구 테헤란로 일대 (상세 주소 입력 필요)",
    hours: "평일 09:30 – 18:30 · 사전 예약 시 주말 상담 가능",
  },
} as const;

export const HERO_PILLARS = [
  {
    label: "독립 자문 원칙",
    value: "매물 알선 중심이 아닌 고객 이해관계 중심 분석",
  },
  {
    label: "전주기 리스크 검토",
    value: "입지·권리·임대수익·출구전략까지 입체적 진단",
  },
  {
    label: "맞춤형 포트폴리오",
    value: "보유 목적과 자금 구조에 맞춘 1:1 실행 로드맵",
  },
] as const;

export const SERVICES: ServiceItem[] = [
  {
    id: "acquisition-advisory",
    category: "buy",
    categoryLabel: "매입·투자 자문",
    title: "매입 타당성 및 적정가치 분석",
    summary:
      "매입 후보 물건의 입지 경쟁력, 실거래 비교, 권리관계 및 숨은 하자를 정밀 점검해 과도한 고점 매수를 예방합니다.",
    deliverables: [
      "주변 상권·배후수요 및 유동인구 입지 리포트",
      "유사 거래 사례 기반 적정 매입가 및 협상 가이드",
      "금리·공실률 시나리오별 현금흐름 스트레스 테스트",
    ],
    recommendedFor: "첫 수익형 부동산 매입이나 안정적 자산 편입을 고민 중인 개인·법인",
  },
  {
    id: "commercial-building",
    category: "commercial",
    categoryLabel: "상업용·꼬마빌딩",
    title: "중소형 빌딩 매입·매각 전략",
    summary:
      "대지 조건, 건축 규제(건폐율·용적률), 임차인 구성을 종합 분석하여 장기 보유와 매각 타이밍에 유리한 구조를 설계합니다.",
    deliverables: [
      "건축 법규·증축 및 용도변경 가능성 사전 검토",
      "임대차 승계 조건 및 명도 리스크 점검",
      "매입 후 임대료 정상화 및 매각 엑시트(Exit) 플랜",
    ],
    recommendedFor: "도심·역세권 중소형 빌딩 투자 및 사옥 마련을 준비하는 대표·투자자",
  },
  {
    id: "asset-value-up",
    category: "value-up",
    categoryLabel: "매각·밸류업",
    title: "노후 자산 밸류업 및 수익 개선",
    summary:
      "공실이 장기화되거나 수익률이 정체된 보유 자산을 진단해 MD 개편, 리모델링 투자 대비 효과, 적정 매각 전략을 제시합니다.",
    deliverables: [
      "현 임대수익률·운영비용(OpEx) 구조 진단",
      "업종 재구성(MD) 및 공간 활용도 개선 방향 도출",
      "리모델링 vs 매각 전환 비교 손익 분석",
    ],
    recommendedFor: "보유 건물의 임대 수익 저하 또는 성공적인 매각을 원하는 건물주",
  },
  {
    id: "portfolio-rebalancing",
    category: "portfolio",
    categoryLabel: "자산 포트폴리오",
    title: "보유 자산 리밸런싱 자문",
    summary:
      "분산 보유 중인 주거·상업 자산을 일괄 점검하여 비효율 자산을 정리하고, 세후 수익과 유동성을 고려한 재편안을 제안합니다.",
    deliverables: [
      "보유 부동산별 수익성·성장성·환금성 등급화",
      "처분·유지·대체 취득 우선순위 로드맵 수립",
      "세무·법무 전문가 연계 전 단계 사전 구조 검토",
    ],
    recommendedFor: "다수 자산을 정리하거나 은퇴·승계에 맞춰 안정적 현금흐름을 구축하려는 자산가",
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    step: "01",
    title: "현황 진단 및 목표 설정",
    description:
      "가용 자금, 대출 여력, 목표 수익률, 보유 기간 및 리스크 허용 범위를 면밀히 파악해 명확한 자문 기준을 세웁니다.",
  },
  {
    step: "02",
    title: "입지·권리·수익 정밀 분석",
    description:
      "현장 임장과 공공·상권 데이터를 교차 검증해 공법상 제한, 임대차 현황, 실제 유지비용까지 빠짐없이 검토합니다.",
  },
  {
    step: "03",
    title: "대안 비교 및 리스크 구조화",
    description:
      "최소 2~3개 대안의 장단점과 금리·공실 변동에 따른 민감도 분석 결과를 바탕으로 객관적 의사결정 자료를 제공합니다.",
  },
  {
    step: "04",
    title: "실행 지원 및 사후 점검",
    description:
      "계약 조건 점검부터 협상 포인트 정리, 매입 후 임대 세팅 및 보유 중 자산 점검까지 일관된 파트너로 동행합니다.",
  },
];

export const CASE_SCENARIOS: CaseScenario[] = [
  {
    id: "case-1",
    category: "commercial",
    tag: "상업용·꼬마빌딩",
    title: "역세권 이면도로 노후 근린생활시설 매입 타당성 검토",
    challenge:
      "표면 임대수익률은 양호하나 장기 임차인 퇴거 예정 및 도로 접도 조건 불확실성이 존재",
    approach:
      "현장 실측·건축대장 검토를 통해 증축 제한 사항을 확인하고, 예상 명도 기간 및 리모델링 비용을 반영한 실질 수익률 재산정",
    outcomeFocus:
      "숨은 초기 투입비를 반영한 합리적 매입가 협상 근거 확보 및 안정적 임대 전환 기준 수립",
  },
  {
    id: "case-2",
    category: "value-up",
    tag: "매각·밸류업",
    title: "공실률 상승 중인 도심 중소형 빌딩 임대 구조 재편",
    challenge:
      "상층부 오피스 공실이 6개월 이상 지속되며 전체 현금흐름과 건물 가치 하락 우려 발생",
    approach:
      "주변 임차 수요 업종 분석을 토대로 소형 스튜디오·전문직 사무실 분할 임대안과 부분 리모델링 투자 회수 기간 비교",
    outcomeFocus:
      "과잉 공사비를 억제하면서도 임차 수요에 맞는 공간 구성을 통해 공실 해소 및 자산 가치 방어",
  },
  {
    id: "case-3",
    category: "portfolio",
    tag: "자산 포트폴리오",
    title: "분산된 주거·오피스텔 자산의 현금흐름 중심 리밸런싱",
    challenge:
      "관리 부담이 큰 다수 소형 자산으로 인해 순수익이 정체되고 유동성 확보가 어려운 상황",
    approach:
      "각 자산의 향후 공급 물량·환금성·유지관리 비용을 점수화해 매각 우선순위와 핵심 자산 집중 전략 도출",
    outcomeFocus:
      "비효율 자산 축소 및 관리가 용이한 우량 수익형 자산 중심으로 포트폴리오 단순화",
  },
  {
    id: "case-4",
    category: "buy",
    tag: "매입·투자 자문",
    title: "법인 사옥 겸 임대수익형 빌딩 취득 사전 검증",
    challenge:
      "자체 사용 면적 확보와 임대 수익을 동시에 충족해야 하며 대출 금리 변동에 민감한 구조",
    approach:
      "자가 사용 층의 업무 동선·주차 여건을 검증하고 보수적 금리 조건에서도 원리금 상환이 가능한 자금 비율 설계",
    outcomeFocus:
      "사업 확장성과 재무 안정성의 균형을 맞춘 현실적인 매입 기준선 확립",
  },
];

export const PRINCIPLES: PrincipleItem[] = [
  {
    number: "01",
    title: "계약 성사보다 고객의 손실 방어가 우선입니다",
    description:
      "거래를 서두르기보다 '하지 말아야 할 선택'을 먼저 가려내는 것이 컨설팅의 핵심이라고 믿습니다.",
  },
  {
    number: "02",
    title: "낙관적 가정을 배제한 보수적 숫자 분석",
    description:
      "만실 기준의 장밋빛 수익률이 아니라 공실, 수선유지비, 금리 변동을 반영한 실질 현금흐름으로 판단합니다.",
  },
  {
    number: "03",
    title: "현장 발품과 데이터의 결합",
    description:
      "통계와 서류만으로 보이지 않는 상권의 온도, 시간대별 유동 흐름, 인접 개발 변수를 직접 현장에서 확인합니다.",
  },
];

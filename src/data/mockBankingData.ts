import {
  AiActionCard,
  BankAccount,
  RecipientProfile,
  ScenarioPresetId,
  SmartRoutineChip,
  UtilityBillItem,
} from '../types/agent';

export const INITIAL_ACCOUNTS: BankAccount[] = [
  {
    id: 'woori-main',
    bankCode: 'woori',
    bankLabel: '우리',
    accountName: 'WON 통장',
    accountNumber: '1002-054-536885',
    balance: 1200000,
    promoBanner: '예적금/투자상품 잔액 5천만원이면 경품!',
    group: 'woori',
  },
  {
    id: 'woori-samsung',
    bankCode: 'woori',
    bankLabel: '우리',
    accountName: '삼성월렛머니 우리 통장',
    accountNumber: '1002-766-923437',
    balance: 345000,
    badge: '한도제한',
    group: 'woori',
  },
  {
    id: 'toss-open',
    bankCode: 'toss',
    bankLabel: '토스뱅크',
    accountName: '토스뱅크 통장',
    accountNumber: '100008176566',
    balance: 3420000,
    group: 'openbanking',
  },
  {
    id: 'sc-open',
    bankCode: 'sc',
    bankLabel: 'SC제일',
    accountName: '내지갑통장',
    accountNumber: '5772034475',
    balance: 890000,
    group: 'openbanking',
  },
];

export const RECIPIENT_PROFILES: RecipientProfile[] = [
  {
    id: 'rec-mom',
    alias: '어머니',
    realName: '김영희',
    bankCode: 'woori',
    bankLabel: '우리',
    accountNumber: '1002-881-304912',
    relationTag: '가족등록 · 월말 정기',
    defaultAmount: 100000,
  },
  {
    id: 'rec-spouse',
    alias: '배우자',
    realName: '박서준',
    bankCode: 'kakao',
    bankLabel: '카카오뱅크',
    accountNumber: '3333-04-819201',
    relationTag: '생활비 · 자주 이체',
    defaultAmount: 500000,
  },
  {
    id: 'rec-son',
    alias: '아들',
    realName: '김민준',
    bankCode: 'woori',
    bankLabel: '우리',
    accountNumber: '1002-419-882104',
    relationTag: '가족등록 · 용돈',
    defaultAmount: 50000,
  },
  {
    id: 'rec-club',
    alias: '모임총무',
    realName: '이정훈',
    bankCode: 'toss',
    bankLabel: '토스뱅크',
    accountNumber: '1000-2918-4410',
    relationTag: '최근 이체 · 회비',
    defaultAmount: 30000,
  },
];

export const INITIAL_UTILITY_BILLS: UtilityBillItem[] = [
  {
    id: 'bill-water',
    category: 'water',
    orgName: '서울특별시 상수도사업본부',
    title: '11월 상하수도요금 (전자고지)',
    dueDateLabel: '오늘 마감',
    amount: 18400,
    selected: true,
    paid: false,
  },
  {
    id: 'bill-elec',
    category: 'electric',
    orgName: '한국전력공사',
    title: '11월 전기요금 (주택용)',
    dueDateLabel: '오늘 마감',
    amount: 46200,
    selected: true,
    paid: false,
  },
  {
    id: 'bill-apt',
    category: 'apt',
    orgName: '마포래미안푸르지오 관리사무소',
    title: '11월 아파트 관리비',
    dueDateLabel: '내일 마감',
    amount: 77400,
    selected: true,
    paid: false,
  },
];

export const CARD_PAYMENT_DUE_AMOUNT = 1850000;

/* Non-overlapping Bottom Smart Routines: Habitual user-initiated quick actions ONLY */
export const INITIAL_ROUTINE_CHIPS: SmartRoutineChip[] = [
  {
    id: 'routine-transfer',
    recipientId: 'rec-mom',
    slotAmount: 100000,
    amountOptions: [50000, 100000, 200000, 300000, 500000],
    frequencyBadge: '최근 · 자주 사용하는 송금 루틴',
    actionType: 'transfer',
  },
  {
    id: 'routine-spending',
    label: '이번 달 식비·쇼핑 지출 요약 및 남은 예산 보기',
    frequencyBadge: '주간 조회 루틴',
    actionType: 'chat_budget',
  },
  {
    id: 'routine-fx',
    label: '환전주머니 실시간 환율(USD·JPY) 및 우대율 확인',
    frequencyBadge: '자주 찾는 서비스',
    actionType: 'chat_fx',
  },
];

export const PRESET_META: Record<
  ScenarioPresetId,
  {
    label: string;
    shortDesc: string;
    graySuggestions: string[];
    scoring: { urgency: number; impact: number; routine: number; total: number };
  }
> = {
  utility_due: {
    label: '프리셋 A · 월말 공과금 마감 D-Day',
    shortDesc: '전자고지·관리비 미납 3건(14.2만원) 감지 → 원클릭 일괄납부',
    graySuggestions: [
      '납부할 공과금 3건(142,000원)이 오늘 마감이에요',
      "'어머니'에게 10만원 송금해줘",
      '내일 우리카드 결제액 부족분 미리 확인하기',
    ],
    scoring: { urgency: 0.96, impact: 0.78, routine: 0.85, total: 0.88 },
  },
  card_shortfall: {
    label: '프리셋 B · 카드결제 D-1 잔액부족 경보',
    shortDesc: '결제액 185만원 대비 WON통장 65만원 부족 → 토스뱅크에서 채우기',
    graySuggestions: [
      '내일 카드결제 잔액이 65만원 부족해요 · 채우기 제안',
      '모레 만기 예금 우대금리 연 3.65% 조건 확인하기',
      '이번 달 식비·쇼핑 지출 요약 리포트 보기',
    ],
    scoring: { urgency: 0.98, impact: 0.95, routine: 0.72, total: 0.92 },
  },
  routine: {
    label: '프리셋 C · 일상 루틴 & 자산 리밸런싱',
    shortDesc: '송금 대상자·금액 멀티슬롯 변경 및 예금 만기 갈아타기 제안',
    graySuggestions: [
      "'어머니'에게 10만원 송금해줘",
      '모레 만기되는 예금 연 3.65%로 갈아타기 (+18.4만원)',
      '환전주머니 USD · JPY 우대환율 확인하기',
    ],
    scoring: { urgency: 0.65, impact: 0.82, routine: 0.96, total: 0.77 },
  },
};

/* Non-overlapping Top Data-Driven Recommendations: Proactive risk/deadline/wealth insights ONLY (Zero transfer/routine overlap!) */
export function buildAiActionCards(
  preset: ScenarioPresetId,
  unpaidBills: UtilityBillItem[],
  wonBalance: number,
  depositRolledOver: boolean
): AiActionCard[] {
  const unpaidCount = unpaidBills.length;
  const unpaidSum = unpaidBills.reduce((acc, b) => acc + b.amount, 0);
  const shortfall = Math.max(0, CARD_PAYMENT_DUE_AMOUNT - wonBalance);

  const cards: AiActionCard[] = [];

  if (shortfall > 0) {
    const shortfallMan = `${(shortfall / 10000).toLocaleString()}만원`;
    cards.push({
      id: 'act-shortfall',
      widgetType: 'card_shortfall',
      badge: '우리카드 결제 D-1 · 연체방어',
      badgeTone: 'danger',
      title: `내일 카드결제 계좌 잔액이 ${shortfallMan} 부족해요`,
      subtitle: '오픈뱅킹 연결 계좌(토스뱅크 342만원)에서 수수료 없이 즉시 채워둘까요?',
      promptPrefix: '내일 카드결제 부족분 ',
      promptHighlight: shortfallMan,
      promptSuffix: ' 채워두기',
      metricLabel: `부족금액 ${shortfall.toLocaleString()}원`,
      ctaLabel: '오픈뱅킹 잔액 채우기',
      priorityScore: preset === 'card_shortfall' ? 0.98 : 0.89,
      dataSources: ['우리카드 청구원장', '오픈뱅킹 잔액조회'],
    });
  }

  if (unpaidCount > 0) {
    const sumMan = (unpaidSum / 10000).toFixed(1).replace(/\.0$/, '');
    cards.push({
      id: 'act-utility',
      widgetType: 'utility_bills',
      badge: `전자고지 ${unpaidCount}건 · 오늘마감`,
      badgeTone: 'primary',
      title: `납부해야 할 공과금이 ${unpaidCount}건 있어요`,
      subtitle: '상수도·전기요금·아파트관리비 목록을 조회하고 한 번에 납부 처리하세요.',
      promptPrefix: '오늘 마감 공과금 ',
      promptHighlight: `${unpaidCount}건(${sumMan}만원)`,
      promptSuffix: ' 조회·납부',
      metricLabel: `합계 ${unpaidSum.toLocaleString()}원`,
      ctaLabel: '목록 조회 및 납부',
      priorityScore: preset === 'utility_due' ? 0.96 : 0.85,
      dataSources: ['금결원 전자고지 API', '아파트아이 관리비'],
    });
  }

  if (!depositRolledOver) {
    cards.push({
      id: 'act-deposit-maturity',
      widgetType: 'deposit_rollover',
      badge: '예금 만기 D-2 · 수익기회',
      badgeTone: 'emerald',
      title: '모레 만기되는 예금, 우대금리 연 3.65%로 갈아타세요',
      subtitle: '자동재예치(2.80%) 대비 세후 이자를 +184,000원 더 받을 수 있습니다.',
      promptPrefix: '모레 만기 예금 ',
      promptHighlight: '연 3.65%',
      promptSuffix: ' 우대 갈아타기',
      metricLabel: '원금 30,000,000원',
      ctaLabel: '우대금리 비교 · 예약',
      priorityScore: preset === 'routine' ? 0.93 : 0.78,
      dataSources: ['수신 만기원장 D-2', '급여·카드 우대조건 매칭'],
    });
  }

  return cards.sort((a, b) => b.priorityScore - a.priorityScore);
}

export function parseNaturalCommand(input: string): {
  route: 'transfer' | 'utility_bills' | 'card_shortfall' | 'deposit_rollover' | 'chat_fx' | 'chat';
  extractedAmount?: number;
  extractedRecipientId?: string;
  intentName: string;
} {
  const normalized = input.trim();
  const manMatch = normalized.match(/(\d+)\s*만\s*원?/);
  const rawNumMatch = normalized.match(/(\d{4,8})\s*원?/);
  const amount = manMatch
    ? parseInt(manMatch[1], 10) * 10000
    : rawNumMatch
    ? parseInt(rawNumMatch[1], 10)
    : undefined;

  let recipientId: string | undefined;
  if (/(배우자|남편|아내|박서준)/.test(normalized)) recipientId = 'rec-spouse';
  else if (/(아들|민준)/.test(normalized)) recipientId = 'rec-son';
  else if (/(총무|모임|정훈)/.test(normalized)) recipientId = 'rec-club';
  else if (/(어머니|엄마|김영희)/.test(normalized)) recipientId = 'rec-mom';

  if (/(어머니|엄마|배우자|아들|총무|송금|보내|이체)/.test(normalized)) {
    return {
      route: 'transfer',
      extractedAmount: amount,
      extractedRecipientId: recipientId,
      intentName: 'INTENT_MULTI_SLOT_TRANSFER',
    };
  }
  if (/(공과금|전기|수도|관리비|고지서|납부)/.test(normalized)) {
    return {
      route: 'utility_bills',
      intentName: 'INTENT_PAY_UTILITY_BILLS',
    };
  }
  if (/(부족|카드결제|채워|채우기|오픈뱅킹)/.test(normalized)) {
    return {
      route: 'card_shortfall',
      intentName: 'INTENT_OPENBANKING_SWEEP_SHORTFALL',
    };
  }
  if (/(만기|예금|금리|재예치|갈아타)/.test(normalized)) {
    return {
      route: 'deposit_rollover',
      intentName: 'INTENT_DEPOSIT_MATURITY_ROLLOVER',
    };
  }
  if (/(환전|환율|달러|엔화|usd|jpy)/i.test(normalized)) {
    return {
      route: 'chat_fx',
      intentName: 'INTENT_FX_RATE_CHECK',
    };
  }
  return {
    route: 'chat',
    intentName: 'INTENT_FINANCIAL_COACHING_QA',
  };
}

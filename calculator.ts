export interface ApplianceDef {
  id: string;
  name: string;
  category: string;
  defaultWattage: number;
  standbyWattage?: number;
  alwaysOn?: boolean;
  wattageNote?: string;
}

export const APPLIANCE_DATA: ApplianceDef[] = [
  // 주방 (Kitchen)
  {
    id: 'k1', name: '냉장고', category: '주방', defaultWattage: 50, alwaysOn: true,
    wattageNote: '평균 유효전력 기준 (정격 150W). 에너지 소비효율 라벨의 월간 소비량 ÷ 720시간으로 수정하면 더 정확합니다.',
  },
  { id: 'k2', name: '전자레인지', category: '주방', defaultWattage: 1200, standbyWattage: 1 },
  { id: 'k3', name: '전기밥솥 (취사)', category: '주방', defaultWattage: 700, standbyWattage: 1 },
  { id: 'k4', name: '전기밥솥 (보온)', category: '주방', defaultWattage: 40, alwaysOn: true },
  { id: 'k5', name: '전기오븐', category: '주방', defaultWattage: 2000, standbyWattage: 1 },
  { id: 'k6', name: '식기세척기', category: '주방', defaultWattage: 1800, standbyWattage: 1 },
  { id: 'k7', name: '에어프라이어', category: '주방', defaultWattage: 1500 },
  { id: 'k8', name: '커피머신', category: '주방', defaultWattage: 1000, standbyWattage: 1 },
  { id: 'k9', name: '전기주전자', category: '주방', defaultWattage: 2000 },
  { id: 'k10', name: '블렌더', category: '주방', defaultWattage: 500 },
  { id: 'k11', name: '인덕션/전기레인지', category: '주방', defaultWattage: 2000, standbyWattage: 1 },

  // 거실 (Living Room)
  { id: 'l1', name: 'TV (55인치)', category: '거실', defaultWattage: 100, standbyWattage: 0.5 },
  { id: 'l2', name: 'TV (65인치)', category: '거실', defaultWattage: 150, standbyWattage: 0.5 },
  { id: 'l3', name: '셋톱박스', category: '거실', defaultWattage: 15, alwaysOn: true },
  { id: 'l4', name: '게임콘솔', category: '거실', defaultWattage: 150, standbyWattage: 1 },
  { id: 'l5', name: '오디오시스템', category: '거실', defaultWattage: 80, standbyWattage: 1 },

  // 냉난방 (Heating & Cooling)
  { id: 'h1', name: '에어컨 (소형)', category: '냉난방', defaultWattage: 900, standbyWattage: 1 },
  { id: 'h2', name: '에어컨 (중형)', category: '냉난방', defaultWattage: 1500, standbyWattage: 2 },
  { id: 'h3', name: '에어컨 (대형)', category: '냉난방', defaultWattage: 2500, standbyWattage: 3 },
  { id: 'h4', name: '전기히터', category: '냉난방', defaultWattage: 1500 },
  { id: 'h5', name: '전기장판', category: '냉난방', defaultWattage: 200 },
  { id: 'h6', name: '공기청정기', category: '냉난방', defaultWattage: 50, alwaysOn: true },
  { id: 'h7', name: '제습기', category: '냉난방', defaultWattage: 300, standbyWattage: 1 },
  { id: 'h8', name: '가습기', category: '냉난방', defaultWattage: 50 },

  // 세탁 (Laundry)
  { id: 'w1', name: '세탁기', category: '세탁', defaultWattage: 500, standbyWattage: 1 },
  { id: 'w2', name: '건조기', category: '세탁', defaultWattage: 2000, standbyWattage: 1 },
  { id: 'w3', name: '스타일러', category: '세탁', defaultWattage: 1500, standbyWattage: 1 },

  // 욕실 (Bathroom)
  { id: 'b1', name: '전기온수기', category: '욕실', defaultWattage: 1500 },
  { id: 'b2', name: '헤어드라이어', category: '욕실', defaultWattage: 1800 },
  { id: 'b3', name: '전동칫솔 충전', category: '욕실', defaultWattage: 5, alwaysOn: true },

  // 조명 (Lighting)
  { id: 'li1', name: 'LED 조명 (개당)', category: '조명', defaultWattage: 10 },
  { id: 'li2', name: '형광등 (개당)', category: '조명', defaultWattage: 36 },

  // 사무/취미 (Office & Hobby)
  { id: 'o1', name: '데스크탑 PC', category: '사무/취미', defaultWattage: 300, standbyWattage: 2 },
  { id: 'o2', name: '노트북', category: '사무/취미', defaultWattage: 65, standbyWattage: 1 },
  { id: 'o3', name: '모니터', category: '사무/취미', defaultWattage: 30, standbyWattage: 0.5 },
  { id: 'o4', name: '프린터', category: '사무/취미', defaultWattage: 400, standbyWattage: 2 },
  { id: 'o5', name: '공유기 (Wi-Fi)', category: '사무/취미', defaultWattage: 10, alwaysOn: true },
  { id: 'o6', name: '스마트폰 충전', category: '사무/취미', defaultWattage: 15 },
];

export const CATEGORIES = Array.from(new Set(APPLIANCE_DATA.map(a => a.category)));

export interface SelectedAppliance {
  id: string;
  defId: string;
  name: string;
  category: string;
  wattage: number;
  quantity: number;
  dailyHours: number;
  alwaysOn?: boolean;
  wattageNote?: string;
  standbyWattage?: number;
}

// ────────────────────────────────────────────────────────────────
// Rate tables (한전 2024년 기준)
// ────────────────────────────────────────────────────────────────

interface RateSet {
  tiers: [number, number];     // upper boundary of tier 1 and tier 2
  basic: [number, number, number];
  energy: [number, number, number];
}

const RATES: Record<'low' | 'high', Record<'normal' | 'summer', RateSet>> = {
  low: {
    normal: { tiers: [200, 400], basic: [910, 1600, 7300], energy: [120.0, 214.6, 307.3] },
    summer: { tiers: [300, 450], basic: [910, 1600, 7300], energy: [120.0, 214.6, 307.3] },
  },
  high: {
    normal: { tiers: [200, 400], basic: [730, 1260, 6060], energy: [108.4, 196.3, 284.4] },
    summer: { tiers: [300, 450], basic: [730, 1260, 6060], energy: [108.4, 196.3, 284.4] },
  },
};

export const SUMMER_MONTHS = [7, 8];

// ────────────────────────────────────────────────────────────────
// Settings
// ────────────────────────────────────────────────────────────────

export type HousingType = 'low' | 'high';
export type WelfareType = 'none' | 'disability' | 'family5' | 'birth3';

export interface BillSettings {
  month: number;
  housingType: HousingType;
  welfareType: WelfareType;
  includeStandby: boolean;
}

export const DEFAULT_SETTINGS: BillSettings = {
  month: new Date().getMonth() + 1,
  housingType: 'low',
  welfareType: 'none',
  includeStandby: false,
};

// ────────────────────────────────────────────────────────────────
// Result
// ────────────────────────────────────────────────────────────────

export interface BillResult {
  totalKwh: number;
  applianceKwh: number;
  standbyKwh: number;
  tier: number;
  tierThresholds: [number, number];
  nextTierKwh: number | null;
  isSummer: boolean;
  basicCharge: number;
  energyCharge: number;
  energyChargeTier1: number;
  energyChargeTier2: number;
  energyChargeTier3: number;
  climateFee: number;
  fuelAdjustment: number;
  subtotal: number;
  essentialDeduction: number;
  welfareDiscount: number;
  adjustedSubtotal: number;
  vat: number;
  fund: number;
  totalBill: number;
}

// ────────────────────────────────────────────────────────────────
// Core calculation
// ────────────────────────────────────────────────────────────────

export function calculateBill(
  appliances: SelectedAppliance[],
  settings: BillSettings = DEFAULT_SETTINGS,
): BillResult {
  const isSummer = SUMMER_MONTHS.includes(settings.month);
  const rateSet = RATES[settings.housingType][isSummer ? 'summer' : 'normal'];
  const [t1, t2] = rateSet.tiers;

  // kWh
  let applianceKwh = 0;
  let standbyKwh = 0;
  for (const app of appliances) {
    applianceKwh += (app.wattage * app.quantity * app.dailyHours * 30) / 1000;
    if (settings.includeStandby && !app.alwaysOn && app.standbyWattage) {
      const standbyHours = Math.max(0, 24 - app.dailyHours);
      standbyKwh += (app.standbyWattage * app.quantity * standbyHours * 30) / 1000;
    }
  }
  const totalKwh = applianceKwh + standbyKwh;

  // Tier
  let tier = 1;
  let basicCharge = rateSet.basic[0];
  if (totalKwh > t2) {
    tier = 3;
    basicCharge = rateSet.basic[2];
  } else if (totalKwh > t1) {
    tier = 2;
    basicCharge = rateSet.basic[1];
  }

  // Next tier remaining kWh
  let nextTierKwh: number | null = null;
  if (tier === 1) nextTierKwh = t1 - totalKwh;
  else if (tier === 2) nextTierKwh = t2 - totalKwh;
  if (nextTierKwh !== null && nextTierKwh <= 0) nextTierKwh = null;

  // Block energy charges
  let energyChargeTier1 = 0;
  let energyChargeTier2 = 0;
  let energyChargeTier3 = 0;
  if (totalKwh > t2) {
    energyChargeTier1 = t1 * rateSet.energy[0];
    energyChargeTier2 = (t2 - t1) * rateSet.energy[1];
    energyChargeTier3 = (totalKwh - t2) * rateSet.energy[2];
  } else if (totalKwh > t1) {
    energyChargeTier1 = t1 * rateSet.energy[0];
    energyChargeTier2 = (totalKwh - t1) * rateSet.energy[1];
  } else {
    energyChargeTier1 = totalKwh * rateSet.energy[0];
  }
  const energyCharge = energyChargeTier1 + energyChargeTier2 + energyChargeTier3;

  const climateFee = totalKwh * 9.0;
  const fuelAdjustment = totalKwh * 5.0;
  const subtotal = basicCharge + energyCharge + climateFee + fuelAdjustment;

  // 필수사용량 보장공제: 200kWh 이하 시 4,000원 공제
  const essentialDeduction = totalKwh <= 200 ? 4000 : 0;

  // 복지 할인: 전기요금계의 30%, 월 16,000원 한도
  const welfareDiscount =
    settings.welfareType !== 'none' ? Math.min(subtotal * 0.3, 16000) : 0;

  // 조정된 전기요금계 (최저 1,000원)
  const adjustedSubtotal = Math.max(subtotal - essentialDeduction - welfareDiscount, 1000);

  const vat = adjustedSubtotal * 0.1;
  const fund = adjustedSubtotal * 0.037;
  const totalBill = Math.round((adjustedSubtotal + vat + fund) / 10) * 10;

  return {
    totalKwh,
    applianceKwh,
    standbyKwh,
    tier,
    tierThresholds: rateSet.tiers,
    nextTierKwh,
    isSummer,
    basicCharge,
    energyCharge,
    energyChargeTier1,
    energyChargeTier2,
    energyChargeTier3,
    climateFee,
    fuelAdjustment,
    subtotal,
    essentialDeduction,
    welfareDiscount,
    adjustedSubtotal,
    vat,
    fund,
    totalBill,
  };
}

/**
 * PintCalc Deterministic HVAC & Indoor Air Sizing Engine
 *
 * Primary Standards:
 * - U.S. DOE 10 CFR Part 430 Appendix X1 (June 2019 dehumidifier test standard: 65°F, 60% RH)
 * - ENERGY STAR Portable Dehumidifier Sizing & Integrated Energy Factor (IEF >= 1.85 L/kWh for <=50 pt)
 * - AHAM AC-1 CADR Room Sizing (2/3 rule at 8 ft ceiling / 4.8 ACH)
 */

export type DampnessLevel = 'moderately_damp' | 'very_damp' | 'wet' | 'extremely_wet';

export interface DehumidifierInput {
  areaSqFt: number;
  ceilingFt?: number;
  dampness: DampnessLevel;
  ambientTempF?: number;
  electricityRateUsd?: number;
  dailyHours?: number;
}

export interface DehumidifierResult {
  areaSqFt: number;
  areaSqM: number;
  ceilingFt: number;
  dampness: DampnessLevel;
  ambientTempF: number;
  ambientTempC: number;
  exactDoe2019Pints: number;
  recommendedDoe2019Pints: number;
  legacyPre2019Pints: number;
  litersPerDay: number;
  estimatedWatts: number;
  dailyKwh: number;
  monthlyCostUsd: number;
  tankFillHours15Gal: number;
  pumpRecommended: boolean;
  frostStatus: 'normal' | 'low_temp_caution' | 'desiccant_required';
  frostNote: string;
  unitClass: string;
}

export interface ExistingUnitEvaluation {
  existingPints: number;
  requiredExactPints: number;
  recommendedDoe2019Pints: number;
  gapPints: number;
  coverageRatioPct: number;
  status: 'wrong_tech_frost' | 'undersized' | 'marginal' | 'adequate' | 'oversized_ok';
  verdictTitle: string;
  verdictDetail: string;
}

export interface PowerCostInput {
  watts: number;
  dailyHours: number;
  daysPerMonth?: number;
  rateUsd: number;
  seasonMonths?: number;
}

export interface PowerCostResult {
  watts: number;
  dailyHours: number;
  daysPerMonth: number;
  rateUsd: number;
  seasonMonths: number;
  dailyKwh: number;
  monthlyKwh: number;
  monthlyCostUsd: number;
  seasonalCostUsd: number;
  annualCostUsd: number;
}

export interface PintConversionResult {
  doe2019Pints: number;
  pre2019Pints: number;
  litersPerDay: number;
  closestRetailTier: number;
  typicalWatts: number;
}

export interface CadrInput {
  areaSqFt: number;
  ceilingFt?: number;
  targetAch?: number;
}

export interface CadrResult {
  areaSqFt: number;
  areaSqM: number;
  ceilingFt: number;
  volumeCuFt: number;
  targetAch: number;
  requiredCadrCfm: number;
  requiredAirflowM3h: number;
  ahamTwoThirdsCfm: number;
  recommendedMinCadr: number;
}

// ENERGY STAR / AHAM 2019 DOE Pint-per-Day baseline matrix (8 ft ceiling)
export const DOE_2019_CHART_ROWS = [
  { maxSqFt: 500, labelSqFt: 'Up to 500 sq ft', labelSqM: 'Up to 46 m²', moderately_damp: 20, very_damp: 22, wet: 25, extremely_wet: 30 },
  { maxSqFt: 1000, labelSqFt: '501 – 1,000 sq ft', labelSqM: '47 – 93 m²', moderately_damp: 22, very_damp: 25, wet: 30, extremely_wet: 35 },
  { maxSqFt: 1500, labelSqFt: '1,001 – 1,500 sq ft', labelSqM: '94 – 139 m²', moderately_damp: 25, very_damp: 30, wet: 35, extremely_wet: 40 },
  { maxSqFt: 2000, labelSqFt: '1,501 – 2,000 sq ft', labelSqM: '140 – 186 m²', moderately_damp: 30, very_damp: 35, wet: 40, extremely_wet: 45 },
  { maxSqFt: 2500, labelSqFt: '2,001 – 2,500 sq ft', labelSqM: '187 – 232 m²', moderately_damp: 35, very_damp: 40, wet: 45, extremely_wet: 50 },
  { maxSqFt: 3000, labelSqFt: '2,501 – 3,000 sq ft', labelSqM: '233 – 279 m²', moderately_damp: 40, very_damp: 45, wet: 50, extremely_wet: 55 },
  { maxSqFt: 3500, labelSqFt: '3,001 – 3,500 sq ft', labelSqM: '280 – 325 m²', moderately_damp: 45, very_damp: 50, wet: 55, extremely_wet: 65 },
  { maxSqFt: 4500, labelSqFt: '3,501 – 4,500 sq ft', labelSqM: '326 – 418 m²', moderately_damp: 50, very_damp: 55, wet: 65, extremely_wet: 70 },
] as const;

export const DOE_CONVERSION_TABLE = [
  { doe2019Pints: 20, pre2019Pints: 30, litersPerDay: 9.5, typicalWatts: 280, typicalCoverage: 'Up to 1,000 sq ft (moderate)' },
  { doe2019Pints: 22, pre2019Pints: 32, litersPerDay: 10.4, typicalWatts: 300, typicalCoverage: '500–1,200 sq ft' },
  { doe2019Pints: 30, pre2019Pints: 45, litersPerDay: 14.2, typicalWatts: 380, typicalCoverage: '1,000–2,000 sq ft' },
  { doe2019Pints: 35, pre2019Pints: 50, litersPerDay: 16.6, typicalWatts: 430, typicalCoverage: '1,500–2,500 sq ft' },
  { doe2019Pints: 50, pre2019Pints: 70, litersPerDay: 23.7, typicalWatts: 560, typicalCoverage: '2,500–4,000 sq ft (large basement)' },
  { doe2019Pints: 70, pre2019Pints: 95, litersPerDay: 33.1, typicalWatts: 720, typicalCoverage: '3,500–4,500+ sq ft (commercial / whole-home)' },
] as const;

const RETAIL_TIERS = [20, 22, 30, 35, 50, 70, 90, 120];
const PINTS_TO_LITERS = 0.473176;
const PRE2019_RATIO = 1.42;

export function calculateDehumidifierSize(input: DehumidifierInput): DehumidifierResult {
  const areaSqFt = Math.max(50, Math.min(20000, Number(input.areaSqFt) || 1000));
  const ceilingFt = Math.max(6, Math.min(24, Number(input.ceilingFt) || 8));
  const dampness: DampnessLevel = ['moderately_damp', 'very_damp', 'wet', 'extremely_wet'].includes(input.dampness)
    ? input.dampness
    : 'very_damp';
  const ambientTempF = Math.max(35, Math.min(105, Number(input.ambientTempF ?? 68)));
  const electricityRateUsd = Math.max(0.01, Math.min(1.5, Number(input.electricityRateUsd ?? 0.16)));
  const dailyHours = Math.max(1, Math.min(24, Number(input.dailyHours ?? 12)));

  // Look up base DOE 2019 pint value (with linear extrapolation above 4,500 sq ft)
  let basePints = 20;
  if (areaSqFt <= 4500) {
    const bracket = DOE_2019_CHART_ROWS.find((r) => areaSqFt <= r.maxSqFt) || DOE_2019_CHART_ROWS[DOE_2019_CHART_ROWS.length - 1];
    basePints = bracket[dampness];
  } else {
    const topBracket = DOE_2019_CHART_ROWS[DOE_2019_CHART_ROWS.length - 1][dampness];
    basePints = Math.round(topBracket * (areaSqFt / 4500));
  }

  // Adjust for ceilings taller than standard 8 ft
  const ceilingMultiplier = ceilingFt > 8 ? ceilingFt / 8 : 1;
  // Mild low-temp derating for compressor units between 50°F and 64°F
  const lowTempMultiplier = ambientTempF < 65 && ambientTempF >= 50 ? 1.15 : 1;

  const exactDoe2019Pints = Math.round(basePints * ceilingMultiplier * lowTempMultiplier);
  const recommendedDoe2019Pints = RETAIL_TIERS.find((t) => t >= exactDoe2019Pints) || Math.ceil(exactDoe2019Pints / 10) * 10;
  const legacyPre2019Pints = Math.round(recommendedDoe2019Pints * PRE2019_RATIO);
  const litersPerDay = Math.round(recommendedDoe2019Pints * PINTS_TO_LITERS * 10) / 10;

  // Estimate wattage using ENERGY STAR 2019 IEF (~1.85 L/kWh for <=50 pt, ~2.50 L/kWh for >50 pt whole-home)
  const ief = recommendedDoe2019Pints <= 50 ? 1.85 : 2.5;
  const estimatedWatts = Math.round(((litersPerDay / 24) / ief) * 1000 * 1.15);
  const dailyKwh = Math.round((estimatedWatts / 1000) * dailyHours * 100) / 100;
  const monthlyCostUsd = Math.round(dailyKwh * 30 * electricityRateUsd * 100) / 100;

  // Standard residential portable tank is ~1.5 gallons (12 US liquid pints)
  const tankFillHours15Gal = Math.round((12 / (recommendedDoe2019Pints / 24)) * 10) / 10;
  const pumpRecommended = tankFillHours15Gal <= 8 || recommendedDoe2019Pints >= 50;

  let frostStatus: DehumidifierResult['frostStatus'] = 'normal';
  let frostNote = 'Standard refrigerant compressor dehumidifiers run at full rated DOE 2019 efficiency at 65°F (18.3°C) or warmer.';
  if (ambientTempF < 50) {
    frostStatus = 'desiccant_required';
    frostNote = `At ${ambientTempF}°F (${Math.round(((ambientTempF - 32) * 5) / 9)}°C), standard refrigerant coils freeze solid. Skip compressor models and use a desiccant dehumidifier or a commercial low-grain unit.`;
  } else if (ambientTempF < 65) {
    frostStatus = 'low_temp_caution';
    frostNote = `Below 65°F (18.3°C), standard compressors cycle into defrost frequently and lose 15–35% capacity. Require active auto-defrost (rated down to 41°F) or step up one pint tier (already included above).`;
  }

  const unitClass =
    recommendedDoe2019Pints <= 25
      ? 'Compact bedroom / bathroom portable unit'
      : recommendedDoe2019Pints <= 35
      ? 'Medium-room portable unit (continuous drain optional)'
      : recommendedDoe2019Pints <= 50
      ? 'Large basement portable unit (built-in pump recommended)'
      : 'Commercial / crawlspace / whole-home ducted dehumidifier';

  return {
    areaSqFt,
    areaSqM: Math.round(areaSqFt * 0.092903 * 10) / 10,
    ceilingFt,
    dampness,
    ambientTempF,
    ambientTempC: Math.round((((ambientTempF - 32) * 5) / 9) * 10) / 10,
    exactDoe2019Pints,
    recommendedDoe2019Pints,
    legacyPre2019Pints,
    litersPerDay,
    estimatedWatts,
    dailyKwh,
    monthlyCostUsd,
    tankFillHours15Gal,
    pumpRecommended,
    frostStatus,
    frostNote,
    unitClass,
  };
}

export function evaluateExistingUnit(existingDoe2019Pints: number, input: DehumidifierInput): ExistingUnitEvaluation {
  const existing = Math.max(5, Math.min(200, Number(existingDoe2019Pints) || 30));
  const target = calculateDehumidifierSize(input);
  const gapPints = target.exactDoe2019Pints - existing;
  const coverageRatioPct = Math.round((existing / target.exactDoe2019Pints) * 100);

  if (target.frostStatus === 'desiccant_required') {
    return {
      existingPints: existing,
      requiredExactPints: target.exactDoe2019Pints,
      recommendedDoe2019Pints: target.recommendedDoe2019Pints,
      gapPints,
      coverageRatioPct,
      status: 'wrong_tech_frost',
      verdictTitle: 'Wrong hardware type below 50°F',
      verdictDetail: `Even a ${existing}-pint refrigerant compressor will frost over at ${Math.round(target.ambientTempF)}°F (${target.ambientTempC}°C). Switch to a desiccant dehumidifier rather than sizing up your compressor.`,
    };
  }
  if (coverageRatioPct < 80) {
    return {
      existingPints: existing,
      requiredExactPints: target.exactDoe2019Pints,
      recommendedDoe2019Pints: target.recommendedDoe2019Pints,
      gapPints,
      coverageRatioPct,
      status: 'undersized',
      verdictTitle: `Undersized by ~${gapPints} Pints/Day (${coverageRatioPct}% of needed load)`,
      verdictDetail: `Your ${existing}-pint unit will run nearly nonstop without holding 45–50% RH during damp weather. Upgrade to a ${target.recommendedDoe2019Pints}-pint DOE 2019 unit (or pair with a second unit in open rooms).`,
    };
  }
  if (coverageRatioPct < 100) {
    return {
      existingPints: existing,
      requiredExactPints: target.exactDoe2019Pints,
      recommendedDoe2019Pints: target.recommendedDoe2019Pints,
      gapPints,
      coverageRatioPct,
      status: 'marginal',
      verdictTitle: `Borderline fit (${coverageRatioPct}% of target load)`,
      verdictDetail: `Your ${existing}-pint unit can handle average days, but may struggle during rainy weeks or cool ${Math.round(target.ambientTempF)}°F spells. Attach a continuous drain hose and keep doors closed before buying a replacement.`,
    };
  }
  if (coverageRatioPct <= 165) {
    return {
      existingPints: existing,
      requiredExactPints: target.exactDoe2019Pints,
      recommendedDoe2019Pints: target.recommendedDoe2019Pints,
      gapPints,
      coverageRatioPct,
      status: 'adequate',
      verdictTitle: `Right-sized (${coverageRatioPct}% capacity match)`,
      verdictDetail: `Your ${existing}-pint DOE 2019 unit meets or exceeds the ${target.exactDoe2019Pints}-pint calculated load. Set the humidistat to 45–50% RH and verify accuracy with an inexpensive standalone hygrometer.`,
    };
  }
  return {
    existingPints: existing,
    requiredExactPints: target.exactDoe2019Pints,
    recommendedDoe2019Pints: target.recommendedDoe2019Pints,
    gapPints,
    coverageRatioPct,
    status: 'oversized_ok',
    verdictTitle: `Ample headroom (${coverageRatioPct}% of needed load — safe to keep)`,
    verdictDetail: `Because modern humidistats shut off automatically at target RH, keeping your ${existing}-pint unit works fine — it will simply finish cycles faster. Expect slightly louder airflow and warmer exhaust in small bedrooms.`,
  };
}

export function calculatePowerCost(input: PowerCostInput): PowerCostResult {
  const watts = Math.max(50, Math.min(3000, Number(input.watts) || 550));
  const dailyHours = Math.max(1, Math.min(24, Number(input.dailyHours) || 12));
  const daysPerMonth = Math.max(1, Math.min(31, Number(input.daysPerMonth ?? 30)));
  const rateUsd = Math.max(0.01, Math.min(1.5, Number(input.rateUsd) || 0.16));
  const seasonMonths = Math.max(1, Math.min(12, Number(input.seasonMonths ?? 6)));

  const dailyKwh = Math.round((watts / 1000) * dailyHours * 100) / 100;
  const monthlyKwh = Math.round(dailyKwh * daysPerMonth * 10) / 10;
  const monthlyCostUsd = Math.round(monthlyKwh * rateUsd * 100) / 100;
  const seasonalCostUsd = Math.round(monthlyCostUsd * seasonMonths * 100) / 100;
  const annualCostUsd = Math.round(monthlyCostUsd * 12 * 100) / 100;

  return {
    watts,
    dailyHours,
    daysPerMonth,
    rateUsd,
    seasonMonths,
    dailyKwh,
    monthlyKwh,
    monthlyCostUsd,
    seasonalCostUsd,
    annualCostUsd,
  };
}

export function convertDehumidifierRating(input: {
  value: number;
  from: 'doe2019' | 'pre2019' | 'liters';
}): PintConversionResult {
  const v = Math.max(1, Math.min(500, Number(input.value) || 35));
  let doe2019Pints = v;
  if (input.from === 'pre2019') {
    doe2019Pints = Math.round((v / PRE2019_RATIO) * 10) / 10;
  } else if (input.from === 'liters') {
    doe2019Pints = Math.round((v / PINTS_TO_LITERS) * 10) / 10;
  }
  const pre2019Pints = Math.round(doe2019Pints * PRE2019_RATIO * 10) / 10;
  const litersPerDay = Math.round(doe2019Pints * PINTS_TO_LITERS * 10) / 10;
  const closestRetailTier =
    RETAIL_TIERS.reduce((best, cur) => (Math.abs(cur - doe2019Pints) < Math.abs(best - doe2019Pints) ? cur : best), RETAIL_TIERS[0]);
  const ief = doe2019Pints <= 50 ? 1.85 : 2.5;
  const typicalWatts = Math.round(((litersPerDay / 24) / ief) * 1000 * 1.15);

  return {
    doe2019Pints: Math.round(doe2019Pints * 10) / 10,
    pre2019Pints,
    litersPerDay,
    closestRetailTier,
    typicalWatts,
  };
}

export function calculateCadrRoomSize(input: CadrInput): CadrResult {
  const areaSqFt = Math.max(40, Math.min(10000, Number(input.areaSqFt) || 300));
  const ceilingFt = Math.max(6, Math.min(24, Number(input.ceilingFt) || 8));
  const targetAch = Math.max(2, Math.min(8, Number(input.targetAch ?? 4.8)));
  const volumeCuFt = Math.round(areaSqFt * ceilingFt);
  const requiredCadrCfm = Math.ceil((volumeCuFt * targetAch) / 60);
  const ahamTwoThirdsCfm = Math.ceil(areaSqFt * (2 / 3));
  const recommendedMinCadr = Math.ceil(requiredCadrCfm / 10) * 10;

  return {
    areaSqFt,
    areaSqM: Math.round(areaSqFt * 0.092903 * 10) / 10,
    ceilingFt,
    volumeCuFt,
    targetAch,
    requiredCadrCfm,
    requiredAirflowM3h: Math.round(requiredCadrCfm * 1.699),
    ahamTwoThirdsCfm,
    recommendedMinCadr,
  };
}

/**
 * PintCalc Reference Dehumidifier Model Specification Dataset (2026)
 * Compiled from manufacturer specification sheets and ENERGY STAR qualified product listings.
 * All pint ratings follow the DOE 2019 test standard (65°F, 60% RH) unless marked Desiccant (68°F / low-temp rotor).
 */

export type ModelTierKey = 'compact_20' | 'mid_35' | 'basement_50' | 'desiccant' | 'crawlspace';

export interface DehumidifierModelSpec {
  id: string;
  brand: string;
  model: string;
  tier: ModelTierKey;
  tierLabel: string;
  technology: 'Compressor' | 'Desiccant';
  doe2019Pints: number;
  litersPerDay: number;
  iefLkwh: string;
  typicalWatts: number;
  hasBuiltInPump: boolean;
  tankGallons: number | null;
  minTempF: number;
  typicalPriceUsd: string;
  bestFor: string;
  honestTradeoff: string;
  energyStar: boolean;
}

export const DEHUMIDIFIER_MODELS: DehumidifierModelSpec[] = [
  // Compact 20–25 Pint Tier (Bedrooms / Bathrooms / Apartments)
  {
    id: 'midea-cube-20',
    brand: 'Midea',
    model: 'Cube 20-Pint (MAD20S1QWT)',
    tier: 'compact_20',
    tierLabel: '20–22 pt Compact',
    technology: 'Compressor',
    doe2019Pints: 20,
    litersPerDay: 9.5,
    iefLkwh: '1.90',
    typicalWatts: 265,
    hasBuiltInPump: false,
    tankGallons: 3.1,
    minTempF: 41,
    typicalPriceUsd: '$180–$215',
    bestFor: 'Bedrooms, offices, and humid apartments up to 1,000 sq ft',
    honestTradeoff: 'Full extended bucket weighs ~25 lb when carrying to a sink; no internal pump.',
    energyStar: true,
  },
  {
    id: 'frigidaire-22',
    brand: 'Frigidaire',
    model: 'FFAD2233W1 (22-Pint)',
    tier: 'compact_20',
    tierLabel: '20–22 pt Compact',
    technology: 'Compressor',
    doe2019Pints: 22,
    litersPerDay: 10.4,
    iefLkwh: '1.85',
    typicalWatts: 295,
    hasBuiltInPump: false,
    tankGallons: 1.0,
    minTempF: 41,
    typicalPriceUsd: '$175–$205',
    bestFor: 'Small bedrooms and enclosed closets with moderate summer dampness',
    honestTradeoff: 'Small 1-gallon bucket fills fast during humid streaks unless hooked to a gravity hose.',
    energyStar: true,
  },
  {
    id: 'ge-22',
    brand: 'GE Appliances',
    model: 'ADHL22LA (22-Pint)',
    tier: 'compact_20',
    tierLabel: '20–22 pt Compact',
    technology: 'Compressor',
    doe2019Pints: 22,
    litersPerDay: 10.4,
    iefLkwh: '1.85',
    typicalWatts: 290,
    hasBuiltInPump: false,
    tankGallons: 1.1,
    minTempF: 41,
    typicalPriceUsd: '$190–$220',
    bestFor: 'Compact living areas needing simple front-pull bucket maintenance',
    honestTradeoff: 'Fan noise is noticeable on high speed inside quiet sleeping rooms.',
    energyStar: true,
  },
  {
    id: 'hOmeLabs-22',
    brand: 'hOmeLabs',
    model: 'HME020030N (22-Pint)',
    tier: 'compact_20',
    tierLabel: '20–22 pt Compact',
    technology: 'Compressor',
    doe2019Pints: 22,
    litersPerDay: 10.4,
    iefLkwh: '1.85',
    typicalWatts: 285,
    hasBuiltInPump: false,
    tankGallons: 0.8,
    minTempF: 41,
    typicalPriceUsd: '$165–$195',
    bestFor: 'Budget-conscious small rooms with an accessible floor drain',
    honestTradeoff: 'Undersized 0.8-gallon reservoir requires twice-daily emptying without a drain hose.',
    energyStar: true,
  },

  // Mid-Size 30–35 Pint Tier (1,000–2,000 sq ft)
  {
    id: 'midea-cube-35',
    brand: 'Midea',
    model: 'Cube 35-Pint (MAD35S1QWT)',
    tier: 'mid_35',
    tierLabel: '30–35 pt Mid-Size',
    technology: 'Compressor',
    doe2019Pints: 35,
    litersPerDay: 16.6,
    iefLkwh: '1.90',
    typicalWatts: 415,
    hasBuiltInPump: false,
    tankGallons: 3.1,
    minTempF: 41,
    typicalPriceUsd: '$210–$245',
    bestFor: 'Mid-size living areas and mild basements without a floor drain',
    honestTradeoff: 'Costs only $30–$50 less than the 50-pint version; 50-pint is better value for basements.',
    energyStar: true,
  },
  {
    id: 'frigidaire-35',
    brand: 'Frigidaire',
    model: 'FFAD3533W1 (35-Pint)',
    tier: 'mid_35',
    tierLabel: '30–35 pt Mid-Size',
    technology: 'Compressor',
    doe2019Pints: 35,
    litersPerDay: 16.6,
    iefLkwh: '1.85',
    typicalWatts: 430,
    hasBuiltInPump: false,
    tankGallons: 1.6,
    minTempF: 41,
    typicalPriceUsd: '$205–$240',
    bestFor: '1,200–1,800 sq ft main floors with moderate-to-high summer humidity',
    honestTradeoff: 'No Wi-Fi scheduling and no built-in pump for vertical sink drainage.',
    energyStar: true,
  },
  {
    id: 'hisense-35',
    brand: 'Hisense',
    model: 'DH3520K1W (35-Pint)',
    tier: 'mid_35',
    tierLabel: '30–35 pt Mid-Size',
    technology: 'Compressor',
    doe2019Pints: 35,
    litersPerDay: 16.6,
    iefLkwh: '1.85',
    typicalWatts: 420,
    hasBuiltInPump: false,
    tankGallons: 1.4,
    minTempF: 38,
    typicalPriceUsd: '$185–$220',
    bestFor: 'Cooler mid-size basements (down to 38°F rated auto-defrost)',
    honestTradeoff: 'Still loses 20–30% real capacity below 60°F during defrost pauses.',
    energyStar: true,
  },
  {
    id: 'ge-35',
    brand: 'GE Appliances',
    model: 'ADHL35LA (35-Pint)',
    tier: 'mid_35',
    tierLabel: '30–35 pt Mid-Size',
    technology: 'Compressor',
    doe2019Pints: 35,
    litersPerDay: 16.6,
    iefLkwh: '1.85',
    typicalWatts: 435,
    hasBuiltInPump: false,
    tankGallons: 1.5,
    minTempF: 41,
    typicalPriceUsd: '$220–$255',
    bestFor: 'Mid-size rooms wanting Smart Dry auto-fan speed control',
    honestTradeoff: 'Heavier chassis than budget 35-pt units; gravity hose sold separately.',
    energyStar: true,
  },

  // Large Basement 50-Pint Tier (Most Cost-Effective Portable Tier)
  {
    id: 'midea-cube-50',
    brand: 'Midea',
    model: 'Cube 50-Pint (MAD50C1ZWS)',
    tier: 'basement_50',
    tierLabel: '50 pt Large Basement',
    technology: 'Compressor',
    doe2019Pints: 50,
    litersPerDay: 23.7,
    iefLkwh: '1.90',
    typicalWatts: 545,
    hasBuiltInPump: false,
    tankGallons: 4.2,
    minTempF: 41,
    typicalPriceUsd: '$250–$295',
    bestFor: '2,000–4,000 sq ft basements where large bucket capacity or gravity drain matters',
    honestTradeoff: 'Base model lacks a built-in pump (check the pump SKU if lifting water to a sink).',
    energyStar: true,
  },
  {
    id: 'frigidaire-50-pump',
    brand: 'Frigidaire',
    model: 'FFAP5033W1 (50-Pint w/ Pump)',
    tier: 'basement_50',
    tierLabel: '50 pt Large Basement',
    technology: 'Compressor',
    doe2019Pints: 50,
    litersPerDay: 23.7,
    iefLkwh: '1.85',
    typicalWatts: 560,
    hasBuiltInPump: true,
    tankGallons: 2.1,
    minTempF: 41,
    typicalPriceUsd: '$295–$345',
    bestFor: 'Finished basements without floor drains needing vertical lift to a utility sink',
    honestTradeoff: 'Internal condensate pumps need annual check-valve cleaning to avoid slime clogs.',
    energyStar: true,
  },
  {
    id: 'ge-50-pump',
    brand: 'GE Appliances',
    model: 'APEL50LZ (50-Pint w/ Pump)',
    tier: 'basement_50',
    tierLabel: '50 pt Large Basement',
    technology: 'Compressor',
    doe2019Pints: 50,
    litersPerDay: 23.7,
    iefLkwh: '1.85',
    typicalWatts: 565,
    hasBuiltInPump: true,
    tankGallons: 1.9,
    minTempF: 41,
    typicalPriceUsd: '$285–$330',
    bestFor: 'Heavy-load damp basements needing set-and-forget pump drainage',
    honestTradeoff: 'Draws ~565 W continuously under wet load; costs $30–$38/mo at 12h/day.',
    energyStar: true,
  },
  {
    id: 'hisense-50-pump',
    brand: 'Hisense',
    model: 'DH5020KP1WG (50-Pint w/ Pump)',
    tier: 'basement_50',
    tierLabel: '50 pt Large Basement',
    technology: 'Compressor',
    doe2019Pints: 50,
    litersPerDay: 23.7,
    iefLkwh: '1.85',
    typicalWatts: 550,
    hasBuiltInPump: true,
    tankGallons: 1.8,
    minTempF: 38,
    typicalPriceUsd: '$245–$285',
    bestFor: 'Cool 55°F–64°F basements wanting low-temp rating + pump on a mid budget',
    honestTradeoff: 'Built-in hygrometer can read 3–5% off; verify with a separate $10 digital hygrometer.',
    energyStar: true,
  },
  {
    id: 'honeywell-50',
    brand: 'Honeywell',
    model: 'TP70WKN / 50-Pint DOE',
    tier: 'basement_50',
    tierLabel: '50 pt Large Basement',
    technology: 'Compressor',
    doe2019Pints: 50,
    litersPerDay: 23.7,
    iefLkwh: '1.90',
    typicalWatts: 540,
    hasBuiltInPump: false,
    tankGallons: 1.4,
    minTempF: 41,
    typicalPriceUsd: '$265–$310',
    bestFor: 'Open basements with a floor drain and gravity hose setup',
    honestTradeoff: 'Model name still references legacy "70" pre-2019 figure — actual DOE 2019 rating is 50 pt.',
    energyStar: true,
  },

  // Desiccant / Low-Temp Tier (<50°F Unheated Spaces, Garages, Boats)
  {
    id: 'ecoseb-dd122',
    brand: 'EcoSeb',
    model: 'DD122FW-Simple (Desiccant)',
    tier: 'desiccant',
    tierLabel: 'Desiccant (<50°F)',
    technology: 'Desiccant',
    doe2019Pints: 15,
    litersPerDay: 7.0,
    iefLkwh: '0.55',
    typicalWatts: 580,
    hasBuiltInPump: false,
    tankGallons: 0.53,
    minTempF: 34,
    typicalPriceUsd: '$240–$285',
    bestFor: 'Unheated winter garages, cold cellars (35°F–50°F), RVs, and stored boats',
    honestTradeoff: 'Uses silica rotor heater (~580 W for 7 L/day) — far less energy-efficient than compressors above 65°F.',
    energyStar: false,
  },
  {
    id: 'meaco-dd8l',
    brand: 'Meaco',
    model: 'DD8L Zambezi / Junior (Desiccant)',
    tier: 'desiccant',
    tierLabel: 'Desiccant (<50°F)',
    technology: 'Desiccant',
    doe2019Pints: 17,
    litersPerDay: 8.0,
    iefLkwh: '0.60',
    typicalWatts: 650,
    hasBuiltInPump: false,
    tankGallons: 0.8,
    minTempF: 34,
    typicalPriceUsd: '$270–$350',
    bestFor: 'Cold UK/EU/Northern US conservatories, winter basements, and laundry drying below 50°F',
    honestTradeoff: 'Warms exhaust air by 10–18°F (helpful in winter, undesirable in warm summers).',
    energyStar: false,
  },

  // Crawlspace / Commercial / Whole-Home Tier (70–100+ Pints)
  {
    id: 'aprilaire-e080',
    brand: 'AprilAire',
    model: 'E080 Crawlspace (80-Pint)',
    tier: 'crawlspace',
    tierLabel: '70–90+ pt Crawlspace',
    technology: 'Compressor',
    doe2019Pints: 80,
    litersPerDay: 37.9,
    iefLkwh: '2.50',
    typicalWatts: 660,
    hasBuiltInPump: false,
    tankGallons: null,
    minTempF: 40,
    typicalPriceUsd: '$1,250–$1,450',
    bestFor: 'Encapsulated crawlspaces and large basements up to 4,400 sq ft requiring 5-yr durability',
    honestTradeoff: 'High upfront cost; gravity drain only unless paired with an external condensate pump.',
    energyStar: true,
  },
  {
    id: 'santa-fe-compact70',
    brand: 'Santa Fe',
    model: 'Compact70 (70-Pint Horizontal)',
    tier: 'crawlspace',
    tierLabel: '70–90+ pt Crawlspace',
    technology: 'Compressor',
    doe2019Pints: 70,
    litersPerDay: 33.1,
    iefLkwh: '2.45',
    typicalWatts: 590,
    hasBuiltInPump: false,
    tankGallons: null,
    minTempF: 49,
    typicalPriceUsd: '$1,350–$1,600',
    bestFor: 'Tight horizontal crawlspaces needing MERV-13 filtration and ducting options',
    honestTradeoff: 'No internal tank (drain line mandatory) and requires an optional pump kit if no floor slope.',
    energyStar: true,
  },
  {
    id: 'alorair-sentinel-hd55',
    brand: 'AlorAir',
    model: 'Sentinel HD55 / HD55S (55-Pint AHAM)',
    tier: 'crawlspace',
    tierLabel: '70–90+ pt Crawlspace',
    technology: 'Compressor',
    doe2019Pints: 55,
    litersPerDay: 26.0,
    iefLkwh: '2.25',
    typicalWatts: 480,
    hasBuiltInPump: false,
    tankGallons: null,
    minTempF: 36,
    typicalPriceUsd: '$620–$750',
    bestFor: 'Mid-budget encapsulated crawlspaces up to 1,300 sq ft with hot-gas defrost down to 36°F',
    honestTradeoff: 'Often marketed as "120-pint at saturation (90°F/90% RH)" — always size by its 55-pt AHAM rating.',
    energyStar: true,
  },
];

export function matchModelsForResult(
  recommendedDoe2019Pints: number,
  frostStatus: 'normal' | 'low_temp_caution' | 'desiccant_required',
  pumpRecommended: boolean
): { tierHeading: string; tierReason: string; models: DehumidifierModelSpec[] } {
  if (frostStatus === 'desiccant_required') {
    return {
      tierHeading: 'Desiccant models built for <50°F spaces',
      tierReason: 'Standard compressor coils freeze solid below 50°F. Compare silica-rotor desiccant units below:',
      models: DEHUMIDIFIER_MODELS.filter((m) => m.tier === 'desiccant'),
    };
  }
  if (recommendedDoe2019Pints >= 65) {
    return {
      tierHeading: 'Crawlspace & high-capacity units (55–80+ pt DOE 2019)',
      tierReason: 'Above 50 pints, portable bucket units hit their ceiling — horizontal drain-line models deliver higher IEF and longer life:',
      models: DEHUMIDIFIER_MODELS.filter((m) => m.tier === 'crawlspace'),
    };
  }
  if (recommendedDoe2019Pints >= 45) {
    const list = DEHUMIDIFIER_MODELS.filter((m) => m.tier === 'basement_50');
    const sorted = pumpRecommended
      ? [...list].sort((a, b) => Number(b.hasBuiltInPump) - Number(a.hasBuiltInPump))
      : list;
    return {
      tierHeading: pumpRecommended
        ? '50-pint basement models (pump-equipped prioritized)'
        : '50-pint basement models (DOE 2019)',
      tierReason: pumpRecommended
        ? 'At this extraction rate, a standard 1.5-gal bucket fills in under 8 hours — built-in pumps prevent frequent auto-shutoffs:'
        : '50-pint ENERGY STAR models offer the best pints-per-dollar ratio for open basements:',
      models: sorted.slice(0, 3),
    };
  }
  if (recommendedDoe2019Pints >= 30) {
    return {
      tierHeading: '30–35 pint mid-size models (DOE 2019)',
      tierReason: 'Matches mid-size living areas and mild basements. Note: if a 50-pint unit is within $40, stepping up cuts runtime:',
      models: DEHUMIDIFIER_MODELS.filter((m) => m.tier === 'mid_35').slice(0, 3),
    };
  }
  return {
    tierHeading: '20–22 pint compact models (DOE 2019)',
    tierReason: 'Fits smaller bedrooms, offices, and enclosed rooms without oversized airflow noise:',
    models: DEHUMIDIFIER_MODELS.filter((m) => m.tier === 'compact_20').slice(0, 3),
  };
}

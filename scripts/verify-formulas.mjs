#!/usr/bin/env node
/**
 * PintCalc Automated Formula Verification Suite (14 deterministic cases)
 * Checks DOE 2019 sizing brackets, ceiling scaling, <65°F derating, <50°F frost alert,
 * bucket fill interval, reverse-sizing evaluation, electricity cost, 3-way conversion, and AHAM CADR.
 *
 * Run: node projects/pintcalc/scripts/verify-formulas.mjs
 */
import assert from 'node:assert/strict';
import * as engine from '../src/lib/sizing-engine.ts';
import * as modelsMod from '../src/lib/models-data.ts';

const cases = [
  ['1. Small bedroom (350 sq ft, moderately damp, 68°F) -> 20 pt DOE 2019', () => {
    const r = engine.calculateDehumidifierSize({ areaSqFt: 350, dampness: 'moderately_damp', ambientTempF: 68 });
    assert.equal(r.recommendedDoe2019Pints, 20);
    assert.equal(r.litersPerDay, 9.5);
    assert.equal(r.frostStatus, 'normal');
  }],
  ['2. Standard living room (1,200 sq ft, very damp, 8 ft, 68°F) -> 30 pt', () => {
    const r = engine.calculateDehumidifierSize({ areaSqFt: 1200, dampness: 'very_damp', ceilingFt: 8, ambientTempF: 68 });
    assert.equal(r.exactDoe2019Pints, 30);
    assert.equal(r.recommendedDoe2019Pints, 30);
    assert.equal(r.litersPerDay, 14.2);
  }],
  ['3. Cool basement (1,800 sq ft, very damp, 60°F) -> low-temp +15% => 50 pt & pump advised', () => {
    const r = engine.calculateDehumidifierSize({ areaSqFt: 1800, dampness: 'very_damp', ceilingFt: 8, ambientTempF: 60 });
    assert.equal(r.exactDoe2019Pints, 40);
    assert.equal(r.recommendedDoe2019Pints, 50);
    assert.equal(r.frostStatus, 'low_temp_caution');
    assert.equal(r.pumpRecommended, true);
    assert.ok(r.tankFillHours15Gal <= 6, `Expected <=6h bucket fill, got ${r.tankFillHours15Gal}`);
  }],
  ['4. Cold garage (<50°F, 45°F) -> desiccant_required frost status', () => {
    const r = engine.calculateDehumidifierSize({ areaSqFt: 800, dampness: 'very_damp', ambientTempF: 45 });
    assert.equal(r.frostStatus, 'desiccant_required');
  }],
  ['5. High ceiling volume scaling (1,500 sq ft, 12 ft ceiling = 1.5x) -> 50 pt', () => {
    const r = engine.calculateDehumidifierSize({ areaSqFt: 1500, dampness: 'very_damp', ceilingFt: 12, ambientTempF: 70 });
    assert.equal(r.exactDoe2019Pints, 45);
    assert.equal(r.recommendedDoe2019Pints, 50);
  }],
  ['6. Large wet basement (4,000 sq ft, extremely wet, 68°F) -> 70 pt crawlspace class', () => {
    const r = engine.calculateDehumidifierSize({ areaSqFt: 4000, dampness: 'extremely_wet', ambientTempF: 68 });
    assert.equal(r.recommendedDoe2019Pints, 70);
    assert.equal(r.litersPerDay, 33.1);
  }],
  ['7. Reverse check: undersized 22-pt unit in 1,800 sq ft wet basement -> undersized', () => {
    const ev = engine.evaluateExistingUnit(22, { areaSqFt: 1800, dampness: 'wet', ambientTempF: 66 });
    assert.equal(ev.status, 'undersized');
    assert.ok(ev.gapPints >= 15);
  }],
  ['8. Reverse check: 50-pt unit in 1,800 sq ft very damp 60°F basement -> adequate', () => {
    const ev = engine.evaluateExistingUnit(50, { areaSqFt: 1800, dampness: 'very_damp', ambientTempF: 60 });
    assert.equal(ev.status, 'adequate');
  }],
  ['9. Reverse check: any compressor at 44°F -> wrong_tech_frost', () => {
    const ev = engine.evaluateExistingUnit(50, { areaSqFt: 1000, dampness: 'very_damp', ambientTempF: 44 });
    assert.equal(ev.status, 'wrong_tech_frost');
  }],
  ['10. Electricity cost: 550W × 12h/day × 30d × $0.16/kWh = $31.68/mo', () => {
    const c = engine.calculatePowerCost({ watts: 550, dailyHours: 12, daysPerMonth: 30, rateUsd: 0.16, seasonMonths: 6 });
    assert.equal(c.dailyKwh, 6.6);
    assert.equal(c.monthlyKwh, 198);
    assert.equal(c.monthlyCostUsd, 31.68);
    assert.equal(c.seasonalCostUsd, 190.08);
  }],
  ['11. 3-way converter: 70 pre-2019 pints -> ~49.3 DOE 2019 pints (50-pt retail tier)', () => {
    const cv = engine.convertDehumidifierRating({ value: 70, from: 'pre2019' });
    assert.equal(cv.closestRetailTier, 50);
    assert.ok(cv.doe2019Pints >= 48 && cv.doe2019Pints <= 51);
  }],
  ['12. 3-way converter: 23.7 L/day -> 50.1 DOE 2019 pints', () => {
    const cv = engine.convertDehumidifierRating({ value: 23.7, from: 'liters' });
    assert.equal(cv.closestRetailTier, 50);
  }],
  ['13. AHAM CADR: 450 sq ft × 10 ft ceiling @ 5.0 ACH -> 375 CFM (637 m³/h)', () => {
    const c = engine.calculateCadrRoomSize({ areaSqFt: 450, ceilingFt: 10, targetAch: 5.0 });
    assert.equal(c.requiredCadrCfm, 375);
    assert.equal(c.requiredAirflowM3h, 637);
    assert.equal(c.ahamTwoThirdsCfm, 300);
  }],
  ['14. Model dataset integrity: >=18 models & tier matcher returns desiccant below 50°F', () => {
    assert.ok(modelsMod.DEHUMIDIFIER_MODELS.length >= 18, `Expected >=18 models, got ${modelsMod.DEHUMIDIFIER_MODELS.length}`);
    const cold = modelsMod.matchModelsForResult(35, 'desiccant_required', false);
    assert.ok(cold.models.every((m) => m.technology === 'Desiccant'));
    const basement = modelsMod.matchModelsForResult(50, 'normal', true);
    assert.ok(basement.models[0].hasBuiltInPump === true, 'Expected pump-equipped unit prioritized first');
  }],
];

let passed = 0;
for (const [label, fn] of cases) {
  try {
    fn();
    console.log(`✅ ${label}`);
    passed++;
  } catch (err) {
    console.error(`❌ ${label}`);
    console.error('   ', err.message);
    process.exitCode = 1;
  }
}
console.log(`\nFormula Verification Summary: ${passed}/${cases.length} PASSED`);

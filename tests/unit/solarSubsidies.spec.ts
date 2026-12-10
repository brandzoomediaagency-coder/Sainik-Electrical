import { test, expect } from '@playwright/test';
import { calculateSubsidy, getCentralCfa } from '../../src/config/solarSubsidies';

test.describe('getCentralCfa', () => {
  test('1 kW -> 30,000', () => expect(getCentralCfa(1)).toBe(30000));
  test('2 kW -> 60,000', () => expect(getCentralCfa(2)).toBe(60000));
  test('3 kW -> 78,000', () => expect(getCentralCfa(3)).toBe(78000));
  test('5 kW -> capped at 78,000', () => expect(getCentralCfa(5)).toBe(78000));
  test('0 kW -> 0', () => expect(getCentralCfa(0)).toBe(0));
  test('negative kW -> 0', () => expect(getCentralCfa(-2)).toBe(0));
});

test.describe('calculateSubsidy — Uttar Pradesh', () => {
  const base = { state: 'uttar-pradesh' as const, discom: 'PuVVNL', customerType: 'residential' as const };

  test('1 kW -> central 30,000 + UP 15,000 = 45,000', () => {
    const r = calculateSubsidy({ ...base, capacityKw: 1 });
    expect(r.eligible).toBe(true);
    expect(r.centralAmount).toBe(30000);
    expect(r.stateAmount).toBe(15000);
    expect(r.totalAmount).toBe(45000);
  });

  test('2 kW -> central 60,000 + UP 30,000 (capped) = 90,000', () => {
    const r = calculateSubsidy({ ...base, capacityKw: 2 });
    expect(r.stateAmount).toBe(30000);
    expect(r.totalAmount).toBe(90000);
  });

  test('5 kW -> central capped 78,000 + UP capped 30,000 = 1,08,000', () => {
    const r = calculateSubsidy({ ...base, capacityKw: 5 });
    expect(r.totalAmount).toBe(108000);
  });
});

test.describe('calculateSubsidy — Bihar', () => {
  const base = { state: 'bihar' as const, discom: 'NBPDCL', customerType: 'residential' as const };

  test('CAPEX 3 kW -> central 78,000 + Bihar 20,000 (capped) = 98,000', () => {
    const r = calculateSubsidy({ ...base, capacityKw: 3, biharRoute: 'capex' });
    expect(r.totalAmount).toBe(98000);
  });

  test('CAPEX 1 kW -> central 30,000 + Bihar 10,000 = 40,000', () => {
    const r = calculateSubsidy({ ...base, capacityKw: 1, biharRoute: 'capex' });
    expect(r.totalAmount).toBe(40000);
  });

  test('RESCO route does not show a direct cash subsidy total', () => {
    const r = calculateSubsidy({ ...base, capacityKw: 3, biharRoute: 'resco' });
    expect(r.eligible).toBe(false);
    expect(r.stateAmount).toBe(0);
    expect(r.reason).toMatch(/RESCO/i);
  });
});

test.describe('calculateSubsidy — West Bengal', () => {
  const base = { state: 'west-bengal' as const, discom: 'CESC', customerType: 'residential' as const };

  test('SC category, 3 kW -> central 78,000 + WB 15,000 (capped) = 93,000', () => {
    const r = calculateSubsidy({ ...base, capacityKw: 3, wbCategory: 'sc' });
    expect(r.totalAmount).toBe(93000);
  });

  test('ST category, 1 kW -> central 30,000 + WB 5,000 = 35,000', () => {
    const r = calculateSubsidy({ ...base, capacityKw: 1, wbCategory: 'st' });
    expect(r.totalAmount).toBe(35000);
  });

  test('"other" category -> central only, no WB top-up', () => {
    const r = calculateSubsidy({ ...base, capacityKw: 3, wbCategory: 'other' });
    expect(r.stateAmount).toBe(0);
    expect(r.totalAmount).toBe(78000);
  });

  test('"prefer not to say" -> central only, no WB top-up', () => {
    const r = calculateSubsidy({ ...base, capacityKw: 2, wbCategory: 'prefer-not-to-say' });
    expect(r.stateAmount).toBe(0);
    expect(r.totalAmount).toBe(60000);
  });
});

test.describe('calculateSubsidy — customer type gating', () => {
  test('commercial customer gets no residential subsidy figure', () => {
    const r = calculateSubsidy({ state: 'west-bengal', discom: 'CESC', customerType: 'commercial', capacityKw: 3 });
    expect(r.eligible).toBe(false);
    expect(r.totalAmount).toBe(0);
    expect(r.reason).toMatch(/commercial/i);
  });

  test('industrial customer gets no residential subsidy figure', () => {
    const r = calculateSubsidy({ state: 'uttar-pradesh', discom: 'PuVVNL', customerType: 'industrial', capacityKw: 5 });
    expect(r.eligible).toBe(false);
  });

  test('RWA customer is flagged separately, not given a residential figure', () => {
    const r = calculateSubsidy({ state: 'bihar', discom: 'NBPDCL', customerType: 'rwa', capacityKw: 3 });
    expect(r.eligible).toBe(false);
    expect(r.reason).toMatch(/RWA/i);
  });
});

test.describe('calculateSubsidy — invalid input', () => {
  test('zero capacity is rejected, not shown as a bogus figure', () => {
    const r = calculateSubsidy({ state: 'uttar-pradesh', discom: 'PuVVNL', customerType: 'residential', capacityKw: 0 });
    expect(r.eligible).toBe(false);
  });

  test('negative capacity is rejected', () => {
    const r = calculateSubsidy({ state: 'bihar', discom: 'NBPDCL', customerType: 'residential', capacityKw: -3 });
    expect(r.eligible).toBe(false);
  });
});

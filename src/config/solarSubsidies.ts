// Centralized government solar subsidy configuration.
// All subsidy figures, eligibility rules and calculation logic live here so
// they are never hardcoded inside components, and so a new government
// notification only needs one file updated. See
// docs/GOVERNMENT-SOLAR-SUBSIDY-RESEARCH.md for full source citations,
// verification dates and unresolved ambiguities behind every figure below.

export type StateCode = 'west-bengal' | 'uttar-pradesh' | 'bihar';
export type CustomerType = 'residential' | 'rwa' | 'commercial' | 'industrial';
export type BiharRoute = 'capex' | 'resco' | 'not-sure';
export type WbCategory = 'sc' | 'st' | 'other' | 'prefer-not-to-say';

export interface SourceRef {
  label: string;
  url: string;
}

export const VERIFICATION = {
  researchDate: '2026-12-10',
  note:
    'Figures below reflect the best information available from official and corroborated secondary sources as of the research date. Government schemes change; always confirm current rates on the official portal before relying on them financially.',
};

// -----------------------------------------------------------------------
// Central Government — PM Surya Ghar: Muft Bijli Yojana
// -----------------------------------------------------------------------
export const CENTRAL_CFA = {
  name: 'PM Surya Ghar: Muft Bijli Yojana — Central Financial Assistance (CFA)',
  perKwFirstTwoKw: 30000,
  perKwThirdKw: 18000,
  capacityCapKw: 3,
  maxAmount: 78000,
  eligibleCustomerTypes: ['residential'] as CustomerType[],
  sources: [
    { label: 'MNRE — PM Surya Ghar CFA Guidelines (PDF)', url: 'https://mnre.gov.in/static/uploads/2025/07/fa89c9df8a171d9bfb30e3c7124fd12e.pdf' },
    { label: 'PM Surya Ghar — Official Portal', url: 'https://pmsuryaghar.gov.in/' },
  ] as SourceRef[],
  verificationStatus: 'verified' as const,
  lastVerified: '2026-12-10',
};

/** Central CFA amount for a given capacity — residential only. */
export function getCentralCfa(capacityKw: number): number {
  if (capacityKw <= 0) return 0;
  const firstTwo = Math.min(capacityKw, 2) * CENTRAL_CFA.perKwFirstTwoKw;
  const third = Math.max(0, Math.min(capacityKw, CENTRAL_CFA.capacityCapKw) - 2) * CENTRAL_CFA.perKwThirdKw;
  return Math.min(firstTwo + third, CENTRAL_CFA.maxAmount);
}

// -----------------------------------------------------------------------
// State schemes
// -----------------------------------------------------------------------
export interface StateScheme {
  code: StateCode;
  label: string;
  discoms: string[];
  perKw: number;
  maxAmount: number;
  description: string;
  conditions: string[];
  sources: SourceRef[];
  verificationStatus: 'verified' | 'partially-verified' | 'unverified';
  lastVerified: string;
  ambiguityNote?: string;
}

export const STATE_SCHEMES: Record<StateCode, StateScheme> = {
  'uttar-pradesh': {
    code: 'uttar-pradesh',
    label: 'Uttar Pradesh',
    discoms: ['PuVVNL'],
    perKw: 15000,
    maxAmount: 30000,
    description: 'UPNEDA state assistance for eligible residential rooftop solar, on top of the central PM Surya Ghar CFA.',
    conditions: [
      'Residential household with a valid metered domestic electricity connection.',
      'Installation must meet applicable UPNEDA technical and vendor requirements.',
      'Released automatically after central CFA for applications made via the national portal, per UPNEDA guidance.',
    ],
    sources: [
      { label: 'UPNEDA', url: 'https://www.upneda.org.in/' },
      { label: 'UPNEDA Solar Rooftop Portal', url: 'https://www.upnedasolarrooftopportal.com/' },
    ],
    verificationStatus: 'partially-verified',
    lastVerified: '2026-12-10',
    ambiguityNote:
      'Rate and cap corroborated across multiple independent secondary sources; the primary UPNEDA circular text was not directly accessed during this research pass.',
  },
  bihar: {
    code: 'bihar',
    label: 'Bihar',
    discoms: ['NBPDCL'],
    perKw: 10000,
    maxAmount: 20000,
    description: 'Bihar state financial assistance for eligible residential (Consumer-Owned/CAPEX) rooftop solar, over and above the central CFA, disbursed via DBT.',
    conditions: [
      'Applies to Consumer-Owned/CAPEX residential installations — not RESCO/ULA developer-owned projects.',
      'Scheme is reported to be capped at up to 5 lakh eligible residential beneficiaries statewide, subject to budget and period limits.',
      'State assistance follows the central CFA process and eligibility verification; it is not a discount applied by the installer.',
    ],
    sources: [
      { label: 'Bihar e-Gazette', url: 'https://egazette.bihar.gov.in/' },
      { label: 'NBPDCL', url: 'https://nbpdcl.co.in/' },
    ],
    verificationStatus: 'partially-verified',
    lastVerified: '2026-12-10',
    ambiguityNote:
      'The brief references a gazette resolution dated 14 August 2026 (published 17 August 2026); independent reporting found describes Bihar Cabinet approval on 12 August 2026 for the same ₹10,000/kW, max ₹20,000 measure. The rate/cap are consistent across sources; the exact gazette date should be confirmed against the primary e-Gazette publication before being quoted to a customer or regulator.',
  },
  'west-bengal': {
    code: 'west-bengal',
    label: 'West Bengal',
    discoms: ['CESC', 'WBSEDCL'],
    perKw: 5000,
    maxAmount: 15000,
    description: 'Additional West Bengal state assistance for eligible SC/ST domestic beneficiaries under PM Surya Ghar, per Power Department Order No. 1406 (03 Sept 2026). WBSEDCL is the nodal agency, including for CESC/IPCL licensed areas.',
    conditions: [
      'Applies to eligible SC/ST domestic consumers specifically — not a general benefit for every West Bengal household.',
      'Non-SC/ST residential consumers are eligible for the central CFA only; no additional WB state amount is shown for them.',
      'Subject to the approved SOP, caste verification process and current DBT implementation status.',
    ],
    sources: [
      { label: 'West Bengal Government', url: 'https://wb.gov.in/' },
      { label: 'WBSEDCL', url: 'https://www.wbsedcl.in/' },
      { label: 'CESC', url: 'https://www.cesc.co.in/' },
    ],
    verificationStatus: 'unverified',
    lastVerified: '2026-12-10',
    ambiguityNote:
      'CONFLICTING SECONDARY REPORTS FOUND: the figures here (₹5k/₹10k/₹15k, combining with central CFA to a ₹93,000 cap for 3kW+ SC/ST) match the brief supplied for this build. However, independent secondary sources describe Order 1406 as a universal ₹5k/kW (max ₹15k) top-up for ALL domestic consumers, with a SEPARATE additional ₹15,000 specifically for SC/ST on top of that — which would put the SC/ST combined total nearer ₹1,08,000 for 3kW+, not ₹93,000. The primary order text was not directly accessed. Displaying the lower, brief-supplied figure pending confirmation of the actual order text — do not increase this without verifying the primary WBSEDCL/Power Department circular.',
  },
};

// -----------------------------------------------------------------------
// Calculation
// -----------------------------------------------------------------------
export interface SubsidyCalcInput {
  state: StateCode;
  discom: string;
  customerType: CustomerType;
  capacityKw: number;
  wbCategory?: WbCategory;
  biharRoute?: BiharRoute;
}

export interface SubsidyCalcResult {
  eligible: boolean;
  reason?: string;
  centralAmount: number;
  stateAmount: number;
  totalAmount: number;
  breakdown: string[];
  conditions: string[];
}

/**
 * Pure calculation function — no React, no side effects, unit-testable.
 * Returns eligible: false with a reason whenever the inputs don't map to a
 * figure we can responsibly show, rather than inventing a number.
 */
export function calculateSubsidy(input: SubsidyCalcInput): SubsidyCalcResult {
  const { state, customerType, capacityKw, wbCategory, biharRoute } = input;

  if (!Number.isFinite(capacityKw) || capacityKw <= 0) {
    return {
      eligible: false,
      reason: 'Please enter a valid solar capacity greater than 0 kW.',
      centralAmount: 0,
      stateAmount: 0,
      totalAmount: 0,
      breakdown: [],
      conditions: [],
    };
  }

  if (customerType !== 'residential') {
    return {
      eligible: false,
      reason:
        customerType === 'rwa'
          ? 'RWA / Group Housing Society CFA follows separate PM Surya Ghar rules and cannot be shown via this residential calculator. Our team can help check your specific eligibility.'
          : 'PM Surya Ghar residential subsidy does not apply to commercial or industrial connections. Our team can advise on applicable commercial solar options separately.',
      centralAmount: 0,
      stateAmount: 0,
      totalAmount: 0,
      breakdown: [],
      conditions: [],
    };
  }

  const centralAmount = getCentralCfa(capacityKw);
  const breakdown: string[] = [
    `Central CFA: ₹${CENTRAL_CFA.perKwFirstTwoKw.toLocaleString('en-IN')}/kW for the first 2 kW, ₹${CENTRAL_CFA.perKwThirdKw.toLocaleString('en-IN')} for the 3rd kW, capped at ₹${CENTRAL_CFA.maxAmount.toLocaleString('en-IN')}.`,
  ];
  let stateAmount = 0;
  const conditions: string[] = [...CENTRAL_CFA.sources.map((s) => `${s.label}: ${s.url}`)];

  if (state === 'uttar-pradesh') {
    const scheme = STATE_SCHEMES['uttar-pradesh'];
    stateAmount = Math.min(capacityKw * scheme.perKw, scheme.maxAmount);
    breakdown.push(`UPNEDA state assistance: ₹${scheme.perKw.toLocaleString('en-IN')}/kW, capped at ₹${scheme.maxAmount.toLocaleString('en-IN')}.`);
    conditions.push(...scheme.conditions);
  } else if (state === 'bihar') {
    const scheme = STATE_SCHEMES.bihar;
    if (biharRoute === 'resco') {
      return {
        eligible: false,
        reason:
          'RESCO/ULA-owned projects receive developer-side payments, not a direct cash subsidy to the individual customer. This calculator only estimates Consumer-Owned (CAPEX) eligibility.',
        centralAmount,
        stateAmount: 0,
        totalAmount: centralAmount,
        breakdown,
        conditions,
      };
    }
    stateAmount = Math.min(capacityKw * scheme.perKw, scheme.maxAmount);
    breakdown.push(`Bihar state assistance (Consumer-Owned/CAPEX): ₹${scheme.perKw.toLocaleString('en-IN')}/kW, capped at ₹${scheme.maxAmount.toLocaleString('en-IN')}.`);
    conditions.push(...scheme.conditions);
    if (biharRoute === 'not-sure') {
      conditions.push('Confirm whether your installation is Consumer-Owned (CAPEX) or RESCO/ULA — this changes how the state assistance is paid.');
    }
  } else if (state === 'west-bengal') {
    const scheme = STATE_SCHEMES['west-bengal'];
    if (wbCategory === 'sc' || wbCategory === 'st') {
      stateAmount = Math.min(capacityKw * scheme.perKw, scheme.maxAmount);
      breakdown.push(`West Bengal additional SC/ST assistance: ₹${scheme.perKw.toLocaleString('en-IN')}/kW, capped at ₹${scheme.maxAmount.toLocaleString('en-IN')} (figure pending final confirmation — see conditions below).`);
      conditions.push(...scheme.conditions, scheme.ambiguityNote!);
    } else {
      breakdown.push('No additional West Bengal state assistance applies for this category — central CFA only.');
      conditions.push('Only eligible SC/ST domestic consumers currently receive the additional West Bengal state assistance under Order No. 1406.');
    }
  }

  return {
    eligible: true,
    centralAmount,
    stateAmount,
    totalAmount: centralAmount + stateAmount,
    breakdown,
    conditions,
  };
}

export const SUBSIDY_DISCLAIMER =
  'Subsidy amounts are indicative and subject to applicable government scheme guidelines, consumer eligibility, DISCOM feasibility approval, vendor registration, technical specifications, commissioning, verification, fund availability and final government approval. The subsidy is not guaranteed. The applicable payment process is governed by the respective scheme and may involve direct benefit transfer or other approved arrangements.';

'use client';

import { useMemo, useState } from 'react';
import { MessageCircle, Calculator, Info, ArrowRight } from 'lucide-react';
import {
  calculateSubsidy,
  SUBSIDY_DISCLAIMER,
  type StateCode,
  type CustomerType,
  type WbCategory,
  type BiharRoute,
} from '@/config/solarSubsidies';
import { getWhatsAppUrl } from '@/config/business';

const DISTRICTS: Record<StateCode, string[]> = {
  'west-bengal': ['Kolkata', 'Maheshtala', 'Other'],
  'uttar-pradesh': ['Mau', 'Other'],
  bihar: ['Siwan', 'Other'],
};

const DISCOMS: Record<StateCode, string[]> = {
  'west-bengal': ['CESC', 'WBSEDCL', 'Other (subject to verification)'],
  'uttar-pradesh': ['PuVVNL', 'Other (subject to verification)'],
  bihar: ['NBPDCL', 'Other (subject to verification)'],
};

const CAPACITY_OPTIONS = [1, 2, 3, 4, 5];

export default function SubsidyCalculator() {
  const [state, setState] = useState<StateCode>('west-bengal');
  const [district, setDistrict] = useState(DISTRICTS['west-bengal'][0]);
  const [discom, setDiscom] = useState(DISCOMS['west-bengal'][0]);
  const [customerType, setCustomerType] = useState<CustomerType>('residential');
  const [capacityKw, setCapacityKw] = useState<number>(3);
  const [customCapacity, setCustomCapacity] = useState('');
  const [useCustomCapacity, setUseCustomCapacity] = useState(false);
  const [wbCategory, setWbCategory] = useState<WbCategory>('other');
  const [biharRoute, setBiharRoute] = useState<BiharRoute>('capex');
  const [submitted, setSubmitted] = useState(false);

  const effectiveCapacity = useCustomCapacity ? Number(customCapacity) : capacityKw;

  const result = useMemo(() => {
    if (!submitted) return null;
    return calculateSubsidy({
      state,
      discom,
      customerType,
      capacityKw: effectiveCapacity,
      wbCategory: state === 'west-bengal' ? wbCategory : undefined,
      biharRoute: state === 'bihar' ? biharRoute : undefined,
    });
  }, [submitted, state, discom, customerType, effectiveCapacity, wbCategory, biharRoute]);

  const handleStateChange = (next: StateCode) => {
    setState(next);
    setDistrict(DISTRICTS[next][0]);
    setDiscom(DISCOMS[next][0]);
    setSubmitted(false);
  };

  const whatsappMessage = result
    ? `Hello ARK SOLAR AND ELECTRICALS,\n\nI used the Government Solar Subsidy calculator on your website.\n\nState: ${state}\nDistrict: ${district}\nDISCOM: ${discom}\nCustomer Type: ${customerType}\nSolar Capacity: ${effectiveCapacity} kW\n${
        result.eligible ? `Estimated Total Assistance: ₹${result.totalAmount.toLocaleString('en-IN')}` : `Note: ${result.reason}`
      }\n\nPlease help me check my eligibility and provide an installation quotation.`
    : undefined;

  return (
    <div className="rounded-3xl bg-white border border-slate-200 shadow-premium p-6 sm:p-10">
      <div className="flex items-center gap-2 mb-6">
        <Calculator className="h-5 w-5 text-brand-blue" aria-hidden="true" />
        <h3 className="text-lg sm:text-xl font-bold text-slate-900">Check Your Solar Subsidy Eligibility</h3>
      </div>

      <div className="space-y-6">
        {/* Step 1: Location */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div>
            <label htmlFor="sc-state" className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
              State
            </label>
            <select
              id="sc-state"
              value={state}
              onChange={(e) => handleStateChange(e.target.value as StateCode)}
              className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-base text-slate-900 focus-visible:outline-brand-blue"
            >
              <option value="west-bengal">West Bengal</option>
              <option value="uttar-pradesh">Uttar Pradesh</option>
              <option value="bihar">Bihar</option>
            </select>
          </div>

          <div>
            <label htmlFor="sc-district" className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
              District / City
            </label>
            <select
              id="sc-district"
              value={district}
              onChange={(e) => { setDistrict(e.target.value); setSubmitted(false); }}
              className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-base text-slate-900 focus-visible:outline-brand-blue"
            >
              {DISTRICTS[state].map((d) => (
                <option key={d}>{d}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Step 2: DISCOM */}
        <div>
          <label htmlFor="sc-discom" className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
            Electricity Provider (DISCOM)
          </label>
          <select
            id="sc-discom"
            value={discom}
            onChange={(e) => { setDiscom(e.target.value); setSubmitted(false); }}
            className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-base text-slate-900 focus-visible:outline-brand-blue"
          >
            {DISCOMS[state].map((d) => (
              <option key={d}>{d}</option>
            ))}
          </select>
          <p className="mt-1.5 text-[11px] text-slate-500">
            Not sure? Check your latest electricity bill for your exact DISCOM — it is not always determined by city or PIN code alone.
          </p>
        </div>

        {/* Step 3: Customer type */}
        <div>
          <label htmlFor="sc-customer" className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
            Customer Type
          </label>
          <select
            id="sc-customer"
            value={customerType}
            onChange={(e) => { setCustomerType(e.target.value as CustomerType); setSubmitted(false); }}
            className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-base text-slate-900 focus-visible:outline-brand-blue"
          >
            <option value="residential">Residential Individual Household</option>
            <option value="rwa">RWA / Group Housing Society</option>
            <option value="commercial">Commercial</option>
            <option value="industrial">Industrial</option>
          </select>
        </div>

        {/* Step 4: Capacity */}
        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">Solar Capacity Required</label>
          <div className="flex flex-wrap gap-2 mb-3">
            {CAPACITY_OPTIONS.map((kw) => (
              <button
                key={kw}
                type="button"
                onClick={() => { setCapacityKw(kw); setUseCustomCapacity(false); setSubmitted(false); }}
                className={`rounded-lg border px-4 py-2 text-sm font-semibold transition-colors ${
                  !useCustomCapacity && capacityKw === kw
                    ? 'bg-brand-blue text-white border-brand-blue'
                    : 'border-slate-300 text-slate-700 hover:bg-slate-50'
                }`}
              >
                {kw} kW
              </button>
            ))}
            <button
              type="button"
              onClick={() => { setUseCustomCapacity(true); setSubmitted(false); }}
              className={`rounded-lg border px-4 py-2 text-sm font-semibold transition-colors ${
                useCustomCapacity ? 'bg-brand-blue text-white border-brand-blue' : 'border-slate-300 text-slate-700 hover:bg-slate-50'
              }`}
            >
              Custom
            </button>
          </div>
          {useCustomCapacity && (
            <input
              type="number"
              min="0.5"
              step="0.5"
              placeholder="Enter capacity in kW"
              value={customCapacity}
              onChange={(e) => { setCustomCapacity(e.target.value); setSubmitted(false); }}
              className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-base text-slate-900 focus-visible:outline-brand-blue"
            />
          )}
        </div>

        {/* Step 5: Additional eligibility, state-specific */}
        {state === 'west-bengal' && customerType === 'residential' && (
          <div>
            <label htmlFor="sc-wb" className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
              Category (for West Bengal additional state assistance)
            </label>
            <select
              id="sc-wb"
              value={wbCategory}
              onChange={(e) => { setWbCategory(e.target.value as WbCategory); setSubmitted(false); }}
              className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-base text-slate-900 focus-visible:outline-brand-blue"
            >
              <option value="other">Other / General Category</option>
              <option value="sc">SC</option>
              <option value="st">ST</option>
              <option value="prefer-not-to-say">Prefer not to disclose</option>
            </select>
            <p className="mt-1.5 text-[11px] text-slate-500">
              This is only used to estimate the additional West Bengal state assistance under Order No. 1406 for eligible SC/ST domestic consumers. We do not collect or store caste certificates through this form.
            </p>
          </div>
        )}

        {state === 'bihar' && customerType === 'residential' && (
          <div>
            <label htmlFor="sc-bihar" className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
              Installation Route
            </label>
            <select
              id="sc-bihar"
              value={biharRoute}
              onChange={(e) => { setBiharRoute(e.target.value as BiharRoute); setSubmitted(false); }}
              className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-base text-slate-900 focus-visible:outline-brand-blue"
            >
              <option value="capex">Consumer-Owned (CAPEX)</option>
              <option value="resco">ULA / RESCO (developer-owned)</option>
              <option value="not-sure">Not sure</option>
            </select>
          </div>
        )}

        <button
          type="button"
          onClick={() => setSubmitted(true)}
          className="w-full flex items-center justify-center gap-2 rounded-xl bg-brand-blue px-6 py-4 text-base font-bold text-white shadow-lg hover:bg-brand-blue-700 transition-all"
        >
          <Calculator className="h-4 w-4" aria-hidden="true" />
          <span>Calculate My Potential Subsidy</span>
        </button>
      </div>

      {result && (
        <div className="mt-8 rounded-2xl bg-slate-900 text-white p-6 sm:p-8">
          {result.eligible ? (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
                <div className="rounded-xl bg-slate-800/90 p-5 border border-slate-700">
                  <span className="text-xs text-slate-400 font-medium block">Central Government Assistance</span>
                  <p className="text-2xl font-extrabold text-white mt-1">₹{result.centralAmount.toLocaleString('en-IN')}</p>
                </div>
                <div className="rounded-xl bg-slate-800/90 p-5 border border-slate-700">
                  <span className="text-xs text-slate-400 font-medium block">Additional State Assistance</span>
                  <p className="text-2xl font-extrabold text-brand-gold mt-1">₹{result.stateAmount.toLocaleString('en-IN')}</p>
                </div>
                <div className="rounded-xl bg-slate-800/90 p-5 border border-slate-700">
                  <span className="text-xs text-slate-400 font-medium block">Total Potential Assistance</span>
                  <p className="text-2xl font-extrabold text-brand-green-300 mt-1">₹{result.totalAmount.toLocaleString('en-IN')}</p>
                </div>
              </div>

              <div className="mb-4">
                <p className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">How this was calculated</p>
                <ul className="space-y-1.5 text-sm text-slate-300">
                  {result.breakdown.map((line, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="text-brand-gold mt-0.5">&bull;</span>
                      <span>{line}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {result.conditions.length > 0 && (
                <div className="mb-4">
                  <p className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">Eligibility conditions to verify</p>
                  <ul className="space-y-1.5 text-xs text-slate-400">
                    {result.conditions.map((c, i) => (
                      <li key={i}>&bull; {c}</li>
                    ))}
                  </ul>
                </div>
              )}
            </>
          ) : (
            <div className="rounded-xl bg-amber-950/40 border border-amber-800 p-5 text-sm text-amber-100">
              <p className="font-bold mb-1">Your subsidy eligibility requires verification.</p>
              <p>{result.reason} Our solar team can help check the applicable government scheme.</p>
            </div>
          )}

          <div className="mt-5 rounded-xl bg-slate-800/60 border border-slate-700 p-4 flex items-start gap-3">
            <Info className="h-4 w-4 text-brand-gold shrink-0 mt-0.5" aria-hidden="true" />
            <p className="text-xs text-slate-300 leading-relaxed">{SUBSIDY_DISCLAIMER}</p>
          </div>

          <a
            href={getWhatsAppUrl(whatsappMessage)}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-xl bg-brand-whatsapp px-6 py-3.5 text-sm font-bold text-white shadow-lg hover:bg-brand-whatsapp-dark transition-all"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            <span>Discuss This With Our Solar Team</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      )}
    </div>
  );
}

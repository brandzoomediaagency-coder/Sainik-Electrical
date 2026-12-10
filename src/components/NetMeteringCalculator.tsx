'use client';

import { useMemo, useState } from 'react';
import { Calculator, MessageCircle, ArrowRight, Info } from 'lucide-react';
import { getWhatsAppUrl } from '@/config/business';

export default function NetMeteringCalculator() {
  const [eimp, setEimp] = useState('300');
  const [eexp, setEexp] = useState('220');
  const [ebf, setEbf] = useState('0');
  const [tariff, setTariff] = useState('8');

  const parsed = useMemo(() => {
    const toNum = (v: string) => {
      const n = Number(v);
      return Number.isFinite(n) && n >= 0 ? n : NaN;
    };
    return {
      eimp: toNum(eimp),
      eexp: toNum(eexp),
      ebf: toNum(ebf),
      tariff: toNum(tariff),
    };
  }, [eimp, eexp, ebf, tariff]);

  const hasError = Object.values(parsed).some((v) => Number.isNaN(v));

  const result = useMemo(() => {
    if (hasError) return null;
    const { eimp, eexp, ebf, tariff } = parsed;
    if (eimp < eexp + ebf) {
      return {
        nmet: 0,
        carryForward: eexp + ebf - eimp,
        billAmount: 0,
      };
    }
    const nmet = (eimp - eexp - ebf) * tariff;
    return {
      nmet,
      carryForward: 0,
      billAmount: nmet,
    };
  }, [parsed, hasError]);

  const whatsappMessage = result
    ? `Hello ARK SOLAR AND ELECTRICALS, I used the Net Metering estimator on your website.\n\nEnergy Imported: ${eimp} kWh\nEnergy Exported: ${eexp} kWh\nCarried Forward: ${ebf} kWh\nTariff: Rs. ${tariff}/kWh\nEstimated Bill: Rs. ${result.billAmount.toFixed(2)}\n\nPlease help me understand this further.`
    : undefined;

  return (
    <div className="rounded-3xl bg-slate-900 border border-slate-700 p-6 sm:p-10 shadow-2xl text-white">
      <div className="flex items-center gap-2 mb-2">
        <Calculator className="h-5 w-5 text-brand-gold" aria-hidden="true" />
        <h3 className="text-lg sm:text-xl font-bold">Net Metering Bill Estimator</h3>
      </div>
      <p className="text-xs sm:text-sm text-slate-300 mb-8">
        Based on the formula: N<sub>met</sub> = {'{'}(E<sub>imp</sub> − E<sub>exp</sub>) − E<sub>bf</sub>{'}'} × T
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-6">
        <div>
          <label htmlFor="eimp" className="block text-xs font-semibold text-slate-300 mb-1.5">
            Energy Imported from Grid, E<sub>imp</sub> (kWh)
          </label>
          <input
            id="eimp"
            type="number"
            min="0"
            value={eimp}
            onChange={(e) => setEimp(e.target.value)}
            className="w-full rounded-xl border border-slate-700 bg-slate-800 px-4 py-3 text-base text-white focus-visible:outline-brand-gold"
          />
        </div>

        <div>
          <label htmlFor="eexp" className="block text-xs font-semibold text-slate-300 mb-1.5">
            Energy Exported to Grid, E<sub>exp</sub> (kWh)
          </label>
          <input
            id="eexp"
            type="number"
            min="0"
            value={eexp}
            onChange={(e) => setEexp(e.target.value)}
            className="w-full rounded-xl border border-slate-700 bg-slate-800 px-4 py-3 text-base text-white focus-visible:outline-brand-gold"
          />
        </div>

        <div>
          <label htmlFor="ebf" className="block text-xs font-semibold text-slate-300 mb-1.5">
            Carried Forward from Previous Cycle, E<sub>bf</sub> (kWh)
          </label>
          <input
            id="ebf"
            type="number"
            min="0"
            value={ebf}
            onChange={(e) => setEbf(e.target.value)}
            className="w-full rounded-xl border border-slate-700 bg-slate-800 px-4 py-3 text-base text-white focus-visible:outline-brand-gold"
          />
        </div>

        <div>
          <label htmlFor="tariff" className="block text-xs font-semibold text-slate-300 mb-1.5">
            Applicable Tariff, T (₹/kWh)
          </label>
          <input
            id="tariff"
            type="number"
            min="0"
            step="0.1"
            value={tariff}
            onChange={(e) => setTariff(e.target.value)}
            className="w-full rounded-xl border border-slate-700 bg-slate-800 px-4 py-3 text-base text-white focus-visible:outline-brand-gold"
          />
        </div>
      </div>

      {hasError ? (
        <div className="rounded-2xl bg-red-950/40 border border-red-800 p-5 text-sm text-red-200 mb-6">
          Please enter valid, non-negative numbers in all fields.
        </div>
      ) : (
        result && (
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
            <div className="rounded-2xl bg-slate-800/90 p-5 border border-slate-700">
              <span className="text-xs text-slate-400 font-medium block">Net Energy Chargeable</span>
              <p className="text-2xl font-extrabold text-white mt-1">
                {result.nmet > 0 ? ((parsed.eimp - parsed.eexp - parsed.ebf)).toFixed(2) : '0.00'}{' '}
                <span className="text-sm font-normal text-slate-300">kWh</span>
              </p>
            </div>
            <div className="rounded-2xl bg-slate-800/90 p-5 border border-slate-700">
              <span className="text-xs text-slate-400 font-medium block">Estimated Bill Amount</span>
              <p className="text-2xl font-extrabold text-brand-gold mt-1">₹{result.billAmount.toFixed(2)}</p>
            </div>
            <div className="rounded-2xl bg-slate-800/90 p-5 border border-slate-700">
              <span className="text-xs text-slate-400 font-medium block">Carried Forward (Next Cycle)</span>
              <p className="text-2xl font-extrabold text-brand-green-300 mt-1">
                {result.carryForward.toFixed(2)} <span className="text-sm font-normal text-slate-300">kWh</span>
              </p>
            </div>
          </div>
        )
      )}

      <div className="rounded-2xl bg-brand-blue-900/40 border border-brand-blue-800/60 p-4 flex items-start gap-3 mb-6">
        <Info className="h-4 w-4 text-brand-gold shrink-0 mt-0.5" aria-hidden="true" />
        <p className="text-xs text-slate-300 leading-relaxed">
          This is an educational estimate only. Actual billing depends on your DISCOM&rsquo;s applicable rules, tariff
          structure (including components such as MVCA) and your electricity bill. Please confirm current rules with
          your DISCOM before making any financial decision.
        </p>
      </div>

      {result && !hasError && (
        <a
          href={getWhatsAppUrl(whatsappMessage)}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-xl bg-brand-whatsapp px-6 py-3.5 text-sm font-bold text-white shadow-lg hover:bg-brand-whatsapp-dark transition-all"
        >
          <MessageCircle className="h-4 w-4" aria-hidden="true" />
          <span>Discuss This Estimate on WhatsApp</span>
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </a>
      )}
    </div>
  );
}

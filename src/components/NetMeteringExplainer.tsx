import { ArrowRight, Sun, Gauge, Home, Zap } from 'lucide-react';
import { businessConfig } from '@/config/business';

function DiagramBox({ icon: Icon, label }: { icon: typeof Sun; label: string }) {
  return (
    <div className="flex flex-col items-center gap-2 text-center w-28 sm:w-32">
      <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-white border border-slate-200 shadow-sm">
        <Icon className="h-6 w-6 text-brand-blue" aria-hidden="true" />
      </div>
      <span className="text-[11px] font-semibold text-slate-700 leading-tight">{label}</span>
    </div>
  );
}

export default function NetMeteringExplainer() {
  return (
    <div className="space-y-16">
      {/* Formula */}
      <div className="rounded-3xl bg-white border border-slate-200 p-6 sm:p-10 shadow-sm">
        <h3 className="text-xl font-bold text-slate-900 mb-2">Net Metering Billing Formula</h3>
        <p className="text-sm text-slate-600 mb-6 max-w-3xl">{businessConfig.netMetering.formulaNote}</p>

        <div className="rounded-2xl bg-slate-900 text-white p-6 sm:p-8 font-mono text-center text-lg sm:text-2xl overflow-x-auto">
          N<sub>met</sub> = {'{'}(E<sub>imp</sub> − E<sub>exp</sub>) − E<sub>bf</sub>{'}'} × T
        </div>

        <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-slate-700">
          <p><strong className="text-slate-900">N<sub>met</sub></strong> = Amount billed to a Net Metering prosumer</p>
          <p><strong className="text-slate-900">E<sub>imp</sub></strong> = Energy imported from the grid (kWh) during the billing period</p>
          <p><strong className="text-slate-900">E<sub>exp</sub></strong> = Energy exported to the grid (kWh) during the billing period</p>
          <p><strong className="text-slate-900">E<sub>bf</sub></strong> = Excess exported energy carried forward from the previous billing cycle (kWh)</p>
          <p className="sm:col-span-2"><strong className="text-slate-900">T</strong> = Applicable consumer tariff (₹/kWh), including MVCA, if any</p>
        </div>

        <div className="mt-6 rounded-xl bg-amber-50 border border-amber-200 p-4 text-sm text-amber-900">
          If E<sub>imp</sub> &lt; (E<sub>exp</sub> + E<sub>bf</sub>), then N<sub>met</sub> = 0, and the energy{' '}
          (E<sub>exp</sub> + E<sub>bf</sub> − E<sub>imp</sub>) is carried forward to the next billing cycle.
        </div>

        <p className="mt-4 text-xs text-slate-500">{businessConfig.netMetering.regulationNote}</p>
      </div>

      {/* Diagram */}
      <div className="rounded-3xl bg-slate-50 border border-slate-200 p-6 sm:p-10">
        <h3 className="text-xl font-bold text-slate-900 mb-6 text-center">How Rooftop Solar Interacts With the Grid</h3>
        <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4">
          <DiagramBox icon={Sun} label="Solar PV Panel System" />
          <ArrowRight className="h-5 w-5 text-slate-400 shrink-0" aria-hidden="true" />
          <DiagramBox icon={Gauge} label="Generation Meter" />
          <ArrowRight className="h-5 w-5 text-slate-400 shrink-0" aria-hidden="true" />
          <DiagramBox icon={Home} label="Consumer Panel & Load" />
          <ArrowRight className="h-5 w-5 text-slate-400 shrink-0" aria-hidden="true" />
          <DiagramBox icon={Zap} label="Bi-Directional Meter" />
          <ArrowRight className="h-5 w-5 text-slate-400 shrink-0" aria-hidden="true" />
          <DiagramBox icon={Gauge} label="Distribution Grid" />
        </div>
        <p className="mt-6 text-center text-xs text-slate-500 max-w-2xl mx-auto">
          Solar generation first meets your consumer load; any surplus flows through the bi-directional meter to the
          distribution grid, and grid supply flows back during periods your solar system is not generating enough.
        </p>
      </div>

      {/* Comparison cards */}
      <div>
        <h3 className="text-xl font-bold text-slate-900 mb-6 text-center">Net Metering vs Net Billing vs Gross Metering</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="rounded-2xl bg-white border border-slate-200 p-6 shadow-sm">
            <span className="inline-block text-xs font-bold uppercase tracking-wider text-brand-blue bg-brand-blue-50 px-2.5 py-1 rounded-full mb-3">
              Net Metering
            </span>
            <p className="text-sm text-slate-700 leading-relaxed">
              Consumers are billed for net electricity usage after adjusting imported and exported electricity, with
              the net energy billed at the applicable retail tariff.
            </p>
          </div>
          <div className="rounded-2xl bg-white border border-slate-200 p-6 shadow-sm">
            <span className="inline-block text-xs font-bold uppercase tracking-wider text-brand-green bg-brand-green-50 px-2.5 py-1 rounded-full mb-3">
              Net Billing
            </span>
            <p className="text-sm text-slate-700 leading-relaxed">
              Consumers pay for imported electricity at the applicable retail tariff and receive separate
              compensation for exported energy at a feed-in tariff, both reflected on the same bill.
            </p>
          </div>
          <div className="rounded-2xl bg-white border border-slate-200 p-6 shadow-sm">
            <span className="inline-block text-xs font-bold uppercase tracking-wider text-brand-gold bg-brand-gold-50 px-2.5 py-1 rounded-full mb-3">
              Gross Metering
            </span>
            <p className="text-sm text-slate-700 leading-relaxed">
              The entire solar generation is exported to the grid and compensated at the feed-in tariff, while
              electricity consumed from the grid is separately charged at the applicable retail tariff.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

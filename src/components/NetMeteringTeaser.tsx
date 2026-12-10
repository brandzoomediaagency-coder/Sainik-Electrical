import Link from 'next/link';
import { Gauge, ArrowRight } from 'lucide-react';

export default function NetMeteringTeaser() {
  return (
    <section aria-labelledby="net-metering-teaser-heading" className="py-20 bg-slate-50 border-t border-slate-200">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-brand-blue bg-brand-blue-50 px-3 py-1 rounded-full border border-brand-blue-100 mb-3">
            <Gauge className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Understand Your Solar Bill</span>
          </span>
          <h2 id="net-metering-teaser-heading" className="font-display text-3xl font-extrabold text-slate-900 sm:text-4xl tracking-tight">
            Net Metering, Net Billing &amp; Gross Metering
          </h2>
          <p className="mt-4 text-base sm:text-lg text-slate-600">
            Once your rooftop solar system is connected to the grid, your billing depends on which metering
            arrangement applies to you.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          <div className="rounded-2xl bg-white border border-slate-200 p-6 shadow-sm">
            <span className="inline-block text-xs font-bold uppercase tracking-wider text-brand-blue bg-brand-blue-50 px-2.5 py-1 rounded-full mb-3">
              Net Metering
            </span>
            <p className="text-sm text-slate-700 leading-relaxed">
              Billed for net usage after adjusting imported and exported electricity at the applicable retail tariff.
            </p>
          </div>
          <div className="rounded-2xl bg-white border border-slate-200 p-6 shadow-sm">
            <span className="inline-block text-xs font-bold uppercase tracking-wider text-brand-green bg-brand-green-50 px-2.5 py-1 rounded-full mb-3">
              Net Billing
            </span>
            <p className="text-sm text-slate-700 leading-relaxed">
              Pay for imported electricity at retail tariff; exported energy is compensated separately at a feed-in
              tariff.
            </p>
          </div>
          <div className="rounded-2xl bg-white border border-slate-200 p-6 shadow-sm">
            <span className="inline-block text-xs font-bold uppercase tracking-wider text-brand-gold bg-brand-gold-50 px-2.5 py-1 rounded-full mb-3">
              Gross Metering
            </span>
            <p className="text-sm text-slate-700 leading-relaxed">
              All solar generation is exported and compensated at feed-in tariff; grid consumption is billed
              separately.
            </p>
          </div>
        </div>

        <div className="text-center">
          <Link
            href="/net-metering"
            className="inline-flex items-center gap-2 rounded-xl bg-brand-blue px-6 py-3.5 text-sm font-bold text-white shadow-md hover:bg-brand-blue-700 transition-all"
          >
            <span>View Full Net Metering Guide &amp; Bill Estimator</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}

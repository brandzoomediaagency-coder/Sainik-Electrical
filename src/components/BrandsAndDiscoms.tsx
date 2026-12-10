import { Zap, Plug } from 'lucide-react';
import { businessConfig } from '@/config/business';

export default function BrandsAndDiscoms() {
  return (
    <section aria-labelledby="brands-heading" className="py-20 bg-white border-t border-slate-200">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-14">
          <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-brand-blue bg-brand-blue-50 px-3 py-1 rounded-full border border-brand-blue-100 mb-3">
            <Zap className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Brands We Work With</span>
          </span>
          <h2 id="brands-heading" className="font-display text-3xl font-extrabold text-slate-900 sm:text-4xl tracking-tight">
            Solar Brands &amp; DISCOMs
          </h2>
          <p className="mt-4 text-base sm:text-lg text-slate-600">
            We work with established solar brands and support customers across these DISCOM service areas.
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-16">
          {businessConfig.solarBrands.map((brand) => (
            <div
              key={brand.name}
              className="flex flex-col items-center justify-center text-center rounded-2xl border border-slate-200 bg-slate-50 p-6 hover:border-brand-blue-200 hover:bg-brand-blue-50 transition-colors"
            >
              <span className="font-display font-extrabold text-lg text-slate-900">{brand.name}</span>
              <span className="text-[11px] text-slate-500 mt-1">{brand.note}</span>
            </div>
          ))}
        </div>

        <div className="rounded-3xl bg-slate-50 border border-slate-200 p-8 sm:p-10">
          <div className="flex items-start gap-3 mb-8">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-blue-50 text-brand-blue">
              <Plug className="h-5 w-5" aria-hidden="true" />
            </div>
            <div>
              <h3 className="text-xl font-bold text-slate-900">DISCOMs We Support Customers With</h3>
              <p className="text-sm text-slate-600 mt-1 max-w-2xl">
                We help guide customers through net metering, net billing and gross metering paperwork for the
                following electricity distribution companies.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {businessConfig.discoms.map((d) => (
              <div key={d.name} className="rounded-xl bg-white border border-slate-200 p-5">
                <p className="font-display font-extrabold text-brand-blue text-lg">{d.name}</p>
                <p className="text-xs text-slate-600 mt-1">{d.fullName}</p>
                <p className="text-[11px] text-slate-500 mt-2">{d.states}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

import { Sun, MapPin, ShieldCheck, CheckCircle2 } from 'lucide-react';
import { businessConfig } from '@/config/business';

export default function TrustStrip() {
  const items = [
    { icon: Sun, label: `Established ${businessConfig.establishedYear}`, sub: 'Solar & Electrical Focus' },
    { icon: MapPin, label: '3 Office Locations', sub: 'West Bengal · Uttar Pradesh · Bihar' },
    { icon: ShieldCheck, label: 'MNRE Empanelled*', sub: '*As informed by the business' },
    { icon: CheckCircle2, label: `${businessConfig.solarBrands.length} Solar Brands`, sub: 'Waaree · Vikram · Tata · Adani' },
  ];

  return (
    <section aria-label="Key facts" className="relative -mt-6 z-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4 rounded-2xl bg-white p-6 shadow-xl border border-slate-100">
          {items.map((item, index) => (
            <div
              key={item.label}
              className={`flex flex-col items-center text-center p-3 sm:p-4 ${
                index !== items.length - 1 ? 'md:border-r md:border-slate-100' : ''
              }`}
            >
              <div className="mb-2 flex h-10 w-10 items-center justify-center rounded-xl bg-slate-50">
                <item.icon className="h-5 w-5 text-brand-blue" aria-hidden="true" />
              </div>
              <p className="text-sm sm:text-base font-extrabold text-slate-900 tracking-tight">{item.label}</p>
              <p className="text-[11px] sm:text-xs text-slate-500 mt-1">{item.sub}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

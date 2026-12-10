import { Sun, MapPin, ShieldCheck, FileCheck, Camera, MessageCircle, CheckCircle } from 'lucide-react';
import { businessConfig } from '@/config/business';

export default function WhyChooseUs() {
  const iconMap: Record<string, React.ReactNode> = {
    Sun: <Sun className="h-6 w-6 text-brand-gold" aria-hidden="true" />,
    MapPin: <MapPin className="h-6 w-6 text-brand-blue" aria-hidden="true" />,
    ShieldCheck: <ShieldCheck className="h-6 w-6 text-brand-green" aria-hidden="true" />,
    FileCheck: <FileCheck className="h-6 w-6 text-brand-blue" aria-hidden="true" />,
    Camera: <Camera className="h-6 w-6 text-brand-gold" aria-hidden="true" />,
    MessageCircle: <MessageCircle className="h-6 w-6 text-brand-green" aria-hidden="true" />,
  };

  return (
    <section id="why-us" aria-labelledby="why-us-heading" className="py-20 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-block text-xs font-bold uppercase tracking-widest text-brand-blue bg-brand-blue-50 px-3 py-1 rounded-full border border-brand-blue-100 mb-3">
            Why Choose {businessConfig.shortName}
          </span>
          <h2 id="why-us-heading" className="font-display text-3xl font-extrabold text-slate-900 sm:text-4xl tracking-tight">
            Built Around Solar Expertise &amp; Direct Support
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {businessConfig.whyChooseUs.map((item) => (
            <div
              key={item.title}
              className="rounded-2xl bg-slate-50 p-8 border border-slate-200/80 shadow-sm hover:shadow-md hover:border-slate-300 transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                <div className="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-white shadow-sm border border-slate-200">
                  {iconMap[item.icon] || <CheckCircle className="h-6 w-6 text-slate-700" />}
                </div>
                <h3 className="text-lg font-bold text-slate-900 mb-2">{item.title}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

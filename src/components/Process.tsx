import { PhoneCall, MessageSquare, ClipboardList, FileSpreadsheet, FileCheck2, Wrench } from 'lucide-react';
import { businessConfig } from '@/config/business';

export default function Process() {
  const stepIcons = [
    <PhoneCall key="1" className="h-6 w-6 text-brand-blue" aria-hidden="true" />,
    <MessageSquare key="2" className="h-6 w-6 text-brand-green" aria-hidden="true" />,
    <ClipboardList key="3" className="h-6 w-6 text-brand-gold" aria-hidden="true" />,
    <FileSpreadsheet key="4" className="h-6 w-6 text-brand-blue" aria-hidden="true" />,
    <FileCheck2 key="5" className="h-6 w-6 text-brand-green" aria-hidden="true" />,
    <Wrench key="6" className="h-6 w-6 text-brand-gold" aria-hidden="true" />,
  ];

  return (
    <section aria-labelledby="process-heading" className="py-20 bg-slate-50 border-t border-slate-200">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-block text-xs font-bold uppercase tracking-widest text-brand-blue bg-brand-blue-50 px-3 py-1 rounded-full border border-brand-blue-100 mb-3">
            How It Works
          </span>
          <h2 id="process-heading" className="font-display text-3xl font-extrabold text-slate-900 sm:text-4xl tracking-tight">
            Your Solar Journey, Step by Step
          </h2>
          <p className="mt-4 text-base sm:text-lg text-slate-600">
            A general customer journey — the exact steps can vary depending on your specific requirement.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {businessConfig.processSteps.map((step, index) => (
            <div
              key={step.step}
              className="relative flex flex-col justify-between rounded-2xl bg-white p-6 shadow-sm border border-slate-200"
            >
              <div>
                <div className="flex items-center justify-between mb-6">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-slate-50 border border-slate-100">
                    {stepIcons[index]}
                  </div>
                  <span className="text-3xl font-black text-slate-300 font-mono">{step.step}</span>
                </div>
                <h3 className="text-base font-bold text-slate-900 mb-2">{step.title}</h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{step.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

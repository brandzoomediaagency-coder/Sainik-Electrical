import Link from 'next/link';
import { MessageCircle, ArrowRight } from 'lucide-react';
import SubsidyComparisonCards from './SubsidyComparisonCards';
import GovernmentSchemeTrust from './GovernmentSchemeTrust';
import { getWhatsAppUrl } from '@/config/business';

export default function HomepageSubsidySection() {
  return (
    <section aria-labelledby="subsidy-heading" className="py-20 bg-slate-50 border-t border-slate-200">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-10">
          <span className="inline-block text-xs font-bold uppercase tracking-widest text-brand-blue bg-brand-blue-50 px-3 py-1 rounded-full border border-brand-blue-100 mb-3">
            Government Solar Subsidy
          </span>
          <h2 id="subsidy-heading" className="font-display text-3xl font-extrabold text-slate-900 sm:text-4xl tracking-tight">
            Make Your Solar Investment More Affordable
          </h2>
          <p className="mt-4 text-base sm:text-lg text-slate-600">
            Eligible residential consumers in West Bengal, Uttar Pradesh and Bihar may receive Central and State
            Government financial assistance toward rooftop solar.
          </p>
        </div>

        <div className="mb-10">
          <GovernmentSchemeTrust />
        </div>

        <SubsidyComparisonCards />

        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            href="/government-solar-subsidy#calculator"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-brand-blue px-6 py-3.5 text-sm font-bold text-white shadow-md hover:bg-brand-blue-700 transition-all"
          >
            <span>Check My Solar Subsidy</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
          <a
            href={getWhatsAppUrl('Hello ARK SOLAR AND ELECTRICALS, I want to enquire about Government Solar Subsidy eligibility.')}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-brand-whatsapp px-6 py-3.5 text-sm font-bold text-white shadow-md hover:bg-brand-whatsapp-dark transition-all"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            <span>WhatsApp Us</span>
          </a>
        </div>
      </div>
    </section>
  );
}

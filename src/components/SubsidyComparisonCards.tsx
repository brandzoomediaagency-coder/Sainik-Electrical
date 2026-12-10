import Link from 'next/link';
import { MessageCircle, ExternalLink } from 'lucide-react';
import { STATE_SCHEMES, CENTRAL_CFA } from '@/config/solarSubsidies';
import { getWhatsAppUrl } from '@/config/business';

const CARDS = [
  {
    scheme: STATE_SCHEMES['uttar-pradesh'],
    maxCombined: 108000,
    maxLabel: 'Up to ₹1,08,000',
    eligibleFor: 'Eligible residential households in Uttar Pradesh (e.g. Mau), on a valid PuVVNL/applicable DISCOM domestic connection.',
  },
  {
    scheme: STATE_SCHEMES.bihar,
    maxCombined: 98000,
    maxLabel: 'Up to ₹98,000',
    eligibleFor: 'Eligible residential (Consumer-Owned/CAPEX) households in Bihar (e.g. Siwan) on NBPDCL.',
  },
  {
    scheme: STATE_SCHEMES['west-bengal'],
    maxCombined: 93000,
    maxLabel: 'Up to ₹93,000 (SC/ST) · Up to ₹78,000 (others)',
    eligibleFor: 'Eligible SC/ST domestic consumers in West Bengal get the additional top-up; other residential households receive the central CFA.',
  },
];

export default function SubsidyComparisonCards() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {CARDS.map(({ scheme, maxLabel, eligibleFor }) => (
        <div key={scheme.code} className="flex flex-col rounded-2xl bg-white border border-slate-200 shadow-sm p-6">
          <span className="inline-block w-fit text-xs font-bold uppercase tracking-wider text-brand-blue bg-brand-blue-50 px-2.5 py-1 rounded-full mb-3">
            {scheme.label}
          </span>
          <p className="text-2xl font-extrabold text-slate-900 mb-4">{maxLabel}</p>

          <dl className="space-y-2 text-sm text-slate-700 mb-4">
            <div className="flex justify-between gap-2">
              <dt className="text-slate-500">Central support</dt>
              <dd className="font-semibold">Up to ₹{CENTRAL_CFA.maxAmount.toLocaleString('en-IN')}</dd>
            </div>
            <div className="flex justify-between gap-2">
              <dt className="text-slate-500">State support</dt>
              <dd className="font-semibold">Up to ₹{scheme.maxAmount.toLocaleString('en-IN')}</dd>
            </div>
          </dl>

          <p className="text-xs text-slate-600 mb-3">{eligibleFor}</p>

          <ul className="text-xs text-slate-500 space-y-1 mb-4 list-disc list-inside">
            {scheme.conditions.slice(0, 2).map((c, i) => (
              <li key={i}>{c}</li>
            ))}
          </ul>

          <div className="mt-auto space-y-2.5 pt-2">
            <a
              href={scheme.sources[0].url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand-blue hover:underline"
            >
              Official information <ExternalLink className="h-3 w-3" aria-hidden="true" />
            </a>
            <div className="flex flex-col gap-2 pt-1">
              <Link
                href="/government-solar-subsidy#calculator"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-300 px-4 py-2.5 text-xs font-bold text-slate-800 hover:bg-slate-50 transition-all"
              >
                Check Eligibility
              </Link>
              <a
                href={getWhatsAppUrl(
                  `Hello ARK SOLAR AND ELECTRICALS, I am interested in the government solar subsidy for ${scheme.label}. Please help me check my eligibility.`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-brand-whatsapp px-4 py-2.5 text-xs font-bold text-white hover:bg-brand-whatsapp-dark transition-all"
              >
                <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                Enquire on WhatsApp
              </a>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

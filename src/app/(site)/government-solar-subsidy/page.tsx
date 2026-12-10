import type { Metadata } from 'next';
import Link from 'next/link';
import { MessageCircle, Phone, Info } from 'lucide-react';
import PageHeader from '@/components/PageHeader';
import SubsidyCalculator from '@/components/SubsidyCalculator';
import SubsidyComparisonCards from '@/components/SubsidyComparisonCards';
import GovernmentSchemeTrust from '@/components/GovernmentSchemeTrust';
import SubsidyJourney from '@/components/SubsidyJourney';
import ContactSection from '@/components/ContactSection';
import { SUBSIDY_DISCLAIMER } from '@/config/solarSubsidies';
import { businessConfig, getWhatsAppUrl, getPhoneCallUrl } from '@/config/business';

export const metadata: Metadata = {
  title: 'Government Solar Subsidy in India',
  description:
    'Explore Central and State Government financial assistance for eligible residential rooftop solar installations in West Bengal, Uttar Pradesh and Bihar, and check your potential subsidy with our calculator.',
  alternates: { canonical: '/government-solar-subsidy' },
  keywords: [
    'solar subsidy in Uttar Pradesh',
    'solar subsidy in Mau',
    'PM Surya Ghar subsidy Mau',
    'solar subsidy in Bihar',
    'solar subsidy in Siwan',
    'PM Surya Ghar subsidy Bihar',
    'solar subsidy in West Bengal',
    'PM Surya Ghar Kolkata',
    'solar subsidy calculator',
    'government registered solar vendor',
    'rooftop solar government scheme',
  ],
};

const FAQS = [
  {
    q: 'How much government subsidy can I get for rooftop solar?',
    a: 'The central government offers up to ₹78,000 for eligible residential rooftop solar under PM Surya Ghar. Depending on your state — West Bengal, Uttar Pradesh or Bihar — an additional state assistance may apply, as shown in the calculator above. The exact amount depends on your capacity, customer category and DISCOM.',
  },
  {
    q: 'Is the subsidy guaranteed once I install solar panels?',
    a: 'No. Subsidy disbursal depends on government eligibility rules, DISCOM feasibility approval, correct vendor registration, technical compliance, commissioning and verification. It is not a discount applied automatically by any installer.',
  },
  {
    q: 'Can commercial or industrial customers get the PM Surya Ghar subsidy?',
    a: 'No. The PM Surya Ghar residential Central Financial Assistance applies to eligible individual residential households (and, under separate rules, RWAs/Group Housing Societies). Commercial and industrial connections are not eligible for this particular subsidy.',
  },
  {
    q: 'How do I know my DISCOM?',
    a: 'Check your latest electricity bill — it will state your distribution company (e.g. CESC, WBSEDCL, PuVVNL or NBPDCL). City or PIN code alone does not reliably determine your DISCOM.',
  },
  {
    q: 'Does ARK Solar and Electricals release the subsidy payment?',
    a: 'No. ARK assists with documentation and installation, but the subsidy itself is processed and paid by the relevant government mechanism (such as Direct Benefit Transfer) after DISCOM inspection and commissioning — not by ARK.',
  },
];

export default function GovernmentSolarSubsidyPage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: FAQS.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <PageHeader
        eyebrow="Government Solar Subsidy"
        title="Switch to Solar. Get the Government Benefits You May Be Eligible For."
        description="Explore Central and State Government financial assistance for eligible residential rooftop solar installations in West Bengal, Uttar Pradesh and Bihar."
        crumbs={[{ label: 'Home', href: '/' }, { label: 'Government Solar Subsidy' }]}
      />

      <section className="py-10 bg-brand-blue-900">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href="#calculator"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-brand-green px-7 py-4 text-base font-bold text-white shadow-lg hover:bg-brand-green-800 transition-all"
          >
            CHECK MY SOLAR SUBSIDY
          </Link>
          <a
            href={getWhatsAppUrl(businessConfig.whatsapp.generalEnquiryMessage)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-xl border-2 border-white/20 bg-white/5 px-6 py-4 text-base font-semibold text-white hover:bg-white/10 transition-all"
          >
            <MessageCircle className="h-5 w-5 text-brand-gold" aria-hidden="true" />
            TALK TO OUR SOLAR EXPERT
          </a>
        </div>
      </section>

      <section className="py-16 sm:py-20 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-16">
          <GovernmentSchemeTrust headingLevel="h2" />

          <div>
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight mb-2 text-center">
              Subsidy by State
            </h2>
            <p className="text-sm text-slate-600 text-center mb-8 max-w-2xl mx-auto">
              Illustrative maximum combined assistance for eligible residential consumers. Actual eligibility and
              amount depend on your specific DISCOM, capacity and category.
            </p>
            <SubsidyComparisonCards />
          </div>

          <div id="calculator" className="scroll-mt-24">
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight mb-2 text-center">
              Subsidy Eligibility Calculator
            </h2>
            <p className="text-sm text-slate-600 text-center mb-8 max-w-2xl mx-auto">
              Answer a few questions about your location and requirement to see an estimated breakdown.
            </p>
            <SubsidyCalculator />
          </div>

          <div>
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight mb-2 text-center">
              How the Subsidy Process Works
            </h2>
            <p className="text-sm text-slate-600 text-center mb-8 max-w-2xl mx-auto">
              A general customer journey — the exact steps can vary depending on your scheme and DISCOM.
            </p>
            <SubsidyJourney />
          </div>

          <div>
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight mb-6 text-center">
              Frequently Asked Questions
            </h2>
            <div className="max-w-3xl mx-auto space-y-4">
              {FAQS.map((f, i) => (
                <details key={i} className="group rounded-2xl border border-slate-200 bg-slate-50 p-5">
                  <summary className="cursor-pointer font-bold text-slate-900 text-sm sm:text-base list-none flex items-center justify-between gap-4">
                    {f.q}
                    <span className="text-brand-blue group-open:rotate-180 transition-transform">&#9660;</span>
                  </summary>
                  <p className="mt-3 text-sm text-slate-600 leading-relaxed">{f.a}</p>
                </details>
              ))}
            </div>
          </div>

          <div className="rounded-2xl bg-amber-50 border border-amber-200 p-5 flex items-start gap-3 max-w-4xl mx-auto">
            <Info className="h-4 w-4 text-amber-700 shrink-0 mt-0.5" aria-hidden="true" />
            <p className="text-xs text-amber-900 leading-relaxed">{SUBSIDY_DISCLAIMER}</p>
          </div>

          <div className="text-center">
            <a
              href={getPhoneCallUrl()}
              className="inline-flex items-center gap-2 text-sm font-semibold text-brand-blue hover:underline"
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
              Or call {businessConfig.phones.primaryDisplay} to discuss your eligibility
            </a>
          </div>
        </div>
      </section>

      <ContactSection />
    </>
  );
}

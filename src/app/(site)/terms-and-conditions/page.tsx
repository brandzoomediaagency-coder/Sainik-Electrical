import type { Metadata } from 'next';
import PageHeader from '@/components/PageHeader';
import { businessConfig } from '@/config/business';

export const metadata: Metadata = {
  title: 'Terms & Conditions',
  description: `Terms and conditions for using the ${businessConfig.name} website.`,
  alternates: { canonical: '/terms-and-conditions' },
};

export default function TermsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Legal"
        title="Terms & Conditions"
        crumbs={[{ label: 'Home', href: '/' }, { label: 'Terms & Conditions' }]}
      />
      <section className="py-16 bg-white">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <p className="text-sm text-slate-500">
            These terms govern your use of this website ({businessConfig.domain}), operated by{' '}
            {businessConfig.legalName}.
          </p>

          <h2 className="text-xl font-bold text-slate-900 mt-8 mb-3">Informational Purpose</h2>
          <p className="text-sm text-slate-700 leading-relaxed">
            Content on this website, including service descriptions, the net metering estimator and FAQ answers, is
            provided for general informational purposes. It does not constitute a binding quotation, contract, or
            guarantee of pricing, savings, subsidy eligibility or installation timelines.
          </p>

          <h2 className="text-xl font-bold text-slate-900 mt-8 mb-3">Net Metering Estimator</h2>
          <p className="text-sm text-slate-700 leading-relaxed">
            The net metering bill estimator on this website is an educational tool based on a formula applicable
            under the relevant state electricity regulations as supplied to us. It does not reflect your actual
            electricity bill, which depends on your DISCOM&rsquo;s applicable rules, tariff structure and account
            details. Always confirm current rules with your DISCOM.
          </p>

          <h2 className="text-xl font-bold text-slate-900 mt-8 mb-3">Third-Party Brands</h2>
          <p className="text-sm text-slate-700 leading-relaxed">
            References to solar equipment brands on this website indicate brands we work with and do not imply an
            exclusive distributorship or formal partnership unless explicitly stated.
          </p>

          <h2 className="text-xl font-bold text-slate-900 mt-8 mb-3">Enquiries</h2>
          <p className="text-sm text-slate-700 leading-relaxed">
            Submitting the enquiry form or contacting us via WhatsApp or phone does not create a binding agreement.
            Scope of work, pricing and timelines are confirmed separately after discussion with our team.
          </p>

          <h2 className="text-xl font-bold text-slate-900 mt-8 mb-3">Contact Us</h2>
          <p className="text-sm text-slate-700 leading-relaxed">
            Questions about these terms can be sent to{' '}
            <a href={`mailto:${businessConfig.email.primary}`} className="text-brand-blue font-semibold">
              {businessConfig.email.primary}
            </a>
            .
          </p>

          <p className="text-xs text-slate-400 mt-10">
            This is a general terms template and has not been reviewed by a lawyer. Please have it reviewed before
            relying on it for compliance purposes.
          </p>
        </div>
      </section>
    </>
  );
}

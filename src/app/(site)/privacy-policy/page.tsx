import type { Metadata } from 'next';
import PageHeader from '@/components/PageHeader';
import { businessConfig } from '@/config/business';

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: `Privacy policy for the ${businessConfig.name} website.`,
  alternates: { canonical: '/privacy-policy' },
};

export default function PrivacyPolicyPage() {
  return (
    <>
      <PageHeader
        eyebrow="Legal"
        title="Privacy Policy"
        crumbs={[{ label: 'Home', href: '/' }, { label: 'Privacy Policy' }]}
      />
      <section className="py-16 bg-white">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <p className="text-sm text-slate-500">
            This policy explains how this website ({businessConfig.domain}), operated by {businessConfig.legalName},
            handles information you share with us.
          </p>

          <h2 className="text-xl font-bold text-slate-900 mt-8 mb-3">Information We Collect</h2>
          <p className="text-sm text-slate-700 leading-relaxed">
            The enquiry form on this website asks for details such as your name, mobile number, city, PIN code,
            property type, solar requirement, DISCOM and an optional message. When you submit the form, this
            information is formatted into a message and opened directly in WhatsApp for you to send to us — it is not
            stored on this website or on any server operated by us as part of that submission.
          </p>

          <h2 className="text-xl font-bold text-slate-900 mt-8 mb-3">How We Use Information</h2>
          <p className="text-sm text-slate-700 leading-relaxed">
            Information you send us via WhatsApp or phone call is used solely to respond to your enquiry about our
            solar and electrical solutions. We do not sell or share your contact information with unrelated third
            parties.
          </p>

          <h2 className="text-xl font-bold text-slate-900 mt-8 mb-3">Cookies &amp; Analytics</h2>
          <p className="text-sm text-slate-700 leading-relaxed">
            This website does not currently use third-party advertising cookies. If analytics tools are added in the
            future, this policy will be updated accordingly.
          </p>

          <h2 className="text-xl font-bold text-slate-900 mt-8 mb-3">Third-Party Links</h2>
          <p className="text-sm text-slate-700 leading-relaxed">
            This website links to third-party services including WhatsApp, Google Maps, Facebook and Instagram. Your
            use of those services is governed by their own respective privacy policies.
          </p>

          <h2 className="text-xl font-bold text-slate-900 mt-8 mb-3">Contact Us</h2>
          <p className="text-sm text-slate-700 leading-relaxed">
            For questions about this policy, contact us at{' '}
            <a href={`mailto:${businessConfig.email.primary}`} className="text-brand-blue font-semibold">
              {businessConfig.email.primary}
            </a>{' '}
            or {businessConfig.phones.primaryDisplay}.
          </p>

          <p className="text-xs text-slate-400 mt-10">
            This is a general policy template and has not been reviewed by a lawyer. Please have it reviewed before
            relying on it for compliance purposes.
          </p>
        </div>
      </section>
    </>
  );
}

import type { Metadata } from 'next';
import PageHeader from '@/components/PageHeader';
import NetMeteringExplainer from '@/components/NetMeteringExplainer';
import NetMeteringCalculator from '@/components/NetMeteringCalculator';
import ContactSection from '@/components/ContactSection';

export const metadata: Metadata = {
  title: 'Net Metering & Billing Guide',
  description:
    'Understand net metering, net billing and gross metering for rooftop solar, with the official billing formula and an educational bill estimator.',
  alternates: { canonical: '/net-metering' },
};

export default function NetMeteringPage() {
  return (
    <>
      <PageHeader
        eyebrow="Net Metering & Billing"
        title="Understand Your Solar Electricity Bill"
        description="How net metering, net billing and gross metering work, the official billing formula, and an educational estimator."
        crumbs={[{ label: 'Home', href: '/' }, { label: 'Net Metering & Billing' }]}
      />
      <div className="py-16 sm:py-20 bg-slate-50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <NetMeteringExplainer />
          <div className="mt-16">
            <NetMeteringCalculator />
          </div>
        </div>
      </div>
      <ContactSection />
    </>
  );
}

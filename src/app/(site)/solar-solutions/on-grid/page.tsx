import type { Metadata } from 'next';
import PageHeader from '@/components/PageHeader';
import SolarSolutionDetail from '@/components/SolarSolutionDetail';
import ContactSection from '@/components/ContactSection';
import { businessConfig } from '@/config/business';

export const metadata: Metadata = {
  title: 'On-Grid Solar Systems',
  description:
    'On-grid (grid-tied) solar systems from ARK Solar and Electricals — reduce your electricity bill with net metering, net billing or gross metering support.',
  alternates: { canonical: '/solar-solutions/on-grid' },
};

export default function OnGridPage() {
  const service = businessConfig.services.find((s) => s.id === 'on-grid-solar')!;
  return (
    <>
      <PageHeader
        eyebrow="Solar Solutions"
        title="On-Grid Solar Systems"
        description="Grid-connected solar systems with net metering, net billing or gross metering support."
        crumbs={[{ label: 'Home', href: '/' }, { label: 'Solar Solutions', href: '/solar-solutions' }, { label: 'On-Grid' }]}
      />
      <SolarSolutionDetail service={service} />
      <ContactSection />
    </>
  );
}

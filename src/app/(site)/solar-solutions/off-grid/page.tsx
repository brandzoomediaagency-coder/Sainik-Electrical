import type { Metadata } from 'next';
import PageHeader from '@/components/PageHeader';
import SolarSolutionDetail from '@/components/SolarSolutionDetail';
import ContactSection from '@/components/ContactSection';
import { businessConfig } from '@/config/business';

export const metadata: Metadata = {
  title: 'Off-Grid Solar Systems',
  description:
    'Off-grid solar systems with battery backup from ARK Solar and Electricals, suited to locations with an unreliable or absent grid connection.',
  alternates: { canonical: '/solar-solutions/off-grid' },
};

export default function OffGridPage() {
  const service = businessConfig.services.find((s) => s.id === 'off-grid-solar')!;
  return (
    <>
      <PageHeader
        eyebrow="Solar Solutions"
        title="Off-Grid Solar Systems"
        description="Standalone solar systems with battery backup, independent of the utility grid."
        crumbs={[{ label: 'Home', href: '/' }, { label: 'Solar Solutions', href: '/solar-solutions' }, { label: 'Off-Grid' }]}
      />
      <SolarSolutionDetail service={service} />
      <ContactSection />
    </>
  );
}

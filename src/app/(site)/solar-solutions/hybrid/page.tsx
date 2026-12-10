import type { Metadata } from 'next';
import PageHeader from '@/components/PageHeader';
import SolarSolutionDetail from '@/components/SolarSolutionDetail';
import ContactSection from '@/components/ContactSection';
import { businessConfig } from '@/config/business';

export const metadata: Metadata = {
  title: 'Hybrid Solar Systems',
  description:
    'Hybrid solar systems from ARK Solar and Electricals, combining grid connectivity with battery backup for savings and uninterrupted power.',
  alternates: { canonical: '/solar-solutions/hybrid' },
};

export default function HybridPage() {
  const service = businessConfig.services.find((s) => s.id === 'hybrid-solar')!;
  return (
    <>
      <PageHeader
        eyebrow="Solar Solutions"
        title="Hybrid Solar Systems"
        description="Grid connectivity combined with battery backup, for savings and resilience during outages."
        crumbs={[{ label: 'Home', href: '/' }, { label: 'Solar Solutions', href: '/solar-solutions' }, { label: 'Hybrid' }]}
      />
      <SolarSolutionDetail service={service} />
      <ContactSection />
    </>
  );
}

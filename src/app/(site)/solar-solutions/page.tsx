import type { Metadata } from 'next';
import PageHeader from '@/components/PageHeader';
import Services from '@/components/Services';
import BrandsAndDiscoms from '@/components/BrandsAndDiscoms';
import Process from '@/components/Process';
import ContactSection from '@/components/ContactSection';

export const metadata: Metadata = {
  title: 'Solar Solutions',
  description:
    'Explore solar solutions from ARK Solar and Electricals, including on-grid, off-grid and hybrid solar systems, rooftop installation, and equipment supply.',
  alternates: { canonical: '/solar-solutions' },
};

export default function SolarSolutionsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Solar Solutions"
        title="Solar Solutions for Every Requirement"
        description="On-grid, off-grid and hybrid solar systems, along with rooftop installation and equipment supply."
        crumbs={[{ label: 'Home', href: '/' }, { label: 'Solar Solutions' }]}
      />
      <Services />
      <BrandsAndDiscoms />
      <Process />
      <ContactSection />
    </>
  );
}

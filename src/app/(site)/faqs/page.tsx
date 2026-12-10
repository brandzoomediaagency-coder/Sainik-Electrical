import type { Metadata } from 'next';
import PageHeader from '@/components/PageHeader';
import Faq from '@/components/Faq';
import ContactSection from '@/components/ContactSection';

export const metadata: Metadata = {
  title: 'Solar FAQs',
  description:
    'Frequently asked questions about grid-interactive rooftop solar PV systems, net metering, net billing, gross metering and the PM Surya Ghar scheme.',
  alternates: { canonical: '/faqs' },
};

export default function FaqsPage() {
  return (
    <>
      <PageHeader
        eyebrow="FAQs"
        title="Solar FAQs"
        description="Searchable answers on net metering, PM Surya Ghar, and CESC's rooftop solar application process."
        crumbs={[{ label: 'Home', href: '/' }, { label: 'FAQs' }]}
      />
      <Faq showSearch />
      <ContactSection />
    </>
  );
}

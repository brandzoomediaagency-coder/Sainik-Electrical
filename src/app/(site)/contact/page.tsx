import type { Metadata } from 'next';
import PageHeader from '@/components/PageHeader';
import ContactSection from '@/components/ContactSection';
import LocationMap from '@/components/LocationMap';

export const metadata: Metadata = {
  title: 'Contact Us',
  description:
    'Contact ARK Solar and Electricals — registered office in Kolkata, with branch offices in Mau (Uttar Pradesh) and Siwan (Bihar).',
  alternates: { canonical: '/contact' },
};

export default function ContactPage() {
  return (
    <>
      <PageHeader
        eyebrow="Contact Us"
        title="Get In Touch"
        description="Reach out by phone, WhatsApp, or the enquiry form below."
        crumbs={[{ label: 'Home', href: '/' }, { label: 'Contact Us' }]}
      />
      <ContactSection />
      <LocationMap />
    </>
  );
}

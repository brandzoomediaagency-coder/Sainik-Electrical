import type { Metadata } from 'next';
import PageHeader from '@/components/PageHeader';
import About from '@/components/About';
import WhyChooseUs from '@/components/WhyChooseUs';
import BrandsAndDiscoms from '@/components/BrandsAndDiscoms';
import LocationMap from '@/components/LocationMap';
import ContactSection from '@/components/ContactSection';
import { businessConfig } from '@/config/business';

export const metadata: Metadata = {
  title: 'About Us',
  description:
    'Learn about ARK Solar and Electricals, a solar energy and electrical solutions company established in 2024 by Amit Kumar Singh, with offices in Kolkata, Mau and Siwan.',
  alternates: { canonical: '/about' },
};

export default function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow="About Us"
        title={`About ${businessConfig.name}`}
        description="Solar energy solutions, solar rooftop systems and electrical services."
        crumbs={[{ label: 'Home', href: '/' }, { label: 'About Us' }]}
      />
      <About />
      <WhyChooseUs />
      <BrandsAndDiscoms />
      <LocationMap />
      <ContactSection />
    </>
  );
}

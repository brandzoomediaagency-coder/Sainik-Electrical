import type { Metadata } from 'next';
import PageHeader from '@/components/PageHeader';
import Gallery from '@/components/Gallery';
import ContactSection from '@/components/ContactSection';

export const metadata: Metadata = {
  title: 'Our Projects',
  description: 'Authentic rooftop solar installation photographs from ARK Solar and Electricals project work.',
  alternates: { canonical: '/projects' },
};

export default function ProjectsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Our Projects"
        title="Our Installation Portfolio"
        description="Real rooftop solar installation photographs — not stock photography."
        crumbs={[{ label: 'Home', href: '/' }, { label: 'Our Projects' }]}
      />
      <Gallery />
      <ContactSection />
    </>
  );
}

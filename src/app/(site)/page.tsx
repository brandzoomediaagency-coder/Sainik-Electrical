import Hero from '@/components/Hero';
import TrustStrip from '@/components/TrustStrip';
import About from '@/components/About';
import Services from '@/components/Services';
import WhyChooseUs from '@/components/WhyChooseUs';
import BrandsAndDiscoms from '@/components/BrandsAndDiscoms';
import Gallery from '@/components/Gallery';
import Process from '@/components/Process';
import NetMeteringTeaser from '@/components/NetMeteringTeaser';
import Faq from '@/components/Faq';
import LocationMap from '@/components/LocationMap';
import ContactSection from '@/components/ContactSection';

export default function Home() {
  return (
    <>
      <Hero />
      <TrustStrip />
      <About />
      <Services />
      <WhyChooseUs />
      <BrandsAndDiscoms />
      <Gallery />
      <Process />
      <NetMeteringTeaser />
      <Faq limit={6} showViewAllLink />
      <LocationMap />
      <ContactSection />
    </>
  );
}

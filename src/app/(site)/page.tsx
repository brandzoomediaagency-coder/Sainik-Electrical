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
import Reveal from '@/components/Reveal';

export default function Home() {
  return (
    <>
      <Hero />
      <TrustStrip />
      <Reveal>
        <About />
      </Reveal>
      <Reveal>
        <Services />
      </Reveal>
      <Reveal>
        <WhyChooseUs />
      </Reveal>
      <Reveal>
        <BrandsAndDiscoms />
      </Reveal>
      <Reveal>
        <Gallery />
      </Reveal>
      <Reveal>
        <Process />
      </Reveal>
      <Reveal>
        <NetMeteringTeaser />
      </Reveal>
      <Reveal>
        <Faq limit={6} showViewAllLink />
      </Reveal>
      <Reveal>
        <LocationMap />
      </Reveal>
      <Reveal>
        <ContactSection />
      </Reveal>
    </>
  );
}

import Image from 'next/image';
import { Sun, MapPin, ShieldCheck, Zap, Phone, MessageCircle } from 'lucide-react';
import { businessConfig, getWhatsAppUrl, getPhoneCallUrl } from '@/config/business';

export default function About() {
  return (
    <section id="about" aria-labelledby="about-heading" className="py-20 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-12">
          <span className="inline-block text-xs font-bold uppercase tracking-widest text-brand-blue bg-brand-blue-50 px-3 py-1 rounded-full border border-brand-blue-100 mb-3">
            About {businessConfig.name}
          </span>
          <h2 id="about-heading" className="font-display text-3xl font-extrabold text-slate-900 sm:text-4xl tracking-tight">
            A Dedicated Solar Energy &amp; Electrical Solutions Company
          </h2>
          <p className="mt-4 text-base sm:text-lg text-slate-600 leading-relaxed">
            {businessConfig.name} was established in {businessConfig.establishedYear} under the leadership of{' '}
            <strong>{businessConfig.owner}</strong>, with a focus on solar energy solutions, solar rooftop systems and
            supporting electrical services.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-5 relative">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-slate-200 aspect-[4/5] bg-slate-100">
              <Image
                src="/images/gallery/rooftop-solar-installation-03.jpg"
                alt="Rooftop solar panels installed by ARK Solar and Electricals"
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
                loading="lazy"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent" />
              <div className="absolute bottom-6 left-6 right-6 text-white">
                <div className="flex items-center gap-2 mb-2">
                  <span className="flex h-2.5 w-2.5 rounded-full bg-brand-green" />
                  <span className="text-xs font-bold uppercase tracking-wider text-brand-green-300">
                    Real Installation Photo
                  </span>
                </div>
                <p className="text-lg font-bold">Rooftop Solar Installation</p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 flex flex-col justify-center space-y-6">
            <div className="space-y-4 text-slate-700 leading-relaxed text-base">
              <p>
                We work with homes, businesses and institutions to understand their electricity requirement and guide
                them through choosing an appropriate solar system — on-grid, off-grid or hybrid — along with the
                electrical equipment and documentation that goes with it.
              </p>
              <p>
                With a registered office in Kolkata and branch offices in Mau (Uttar Pradesh) and Siwan (Bihar), our
                team is positioned to support customers across West Bengal, Uttar Pradesh and Bihar.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
                <div className="flex items-center gap-2 text-slate-900 font-bold mb-1.5 text-sm">
                  <Sun className="h-4 w-4 text-brand-gold shrink-0" aria-hidden="true" />
                  <span>Solar-Focused Company</span>
                </div>
                <p className="text-xs text-slate-600">
                  Solar energy solutions and solar rooftop systems are our core focus, alongside supporting electrical
                  services.
                </p>
              </div>

              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
                <div className="flex items-center gap-2 text-slate-900 font-bold mb-1.5 text-sm">
                  <MapPin className="h-4 w-4 text-brand-blue shrink-0" aria-hidden="true" />
                  <span>Multi-State Presence</span>
                </div>
                <p className="text-xs text-slate-600">Registered office in Kolkata, with branches in Mau (UP) and Siwan (Bihar).</p>
              </div>

              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
                <div className="flex items-center gap-2 text-slate-900 font-bold mb-1.5 text-sm">
                  <ShieldCheck className="h-4 w-4 text-brand-green shrink-0" aria-hidden="true" />
                  <span>Recognized Solar Brands</span>
                </div>
                <p className="text-xs text-slate-600">We work with Waaree, Vikram Solar, Tata Power Solar and Adani Solar.</p>
              </div>

              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
                <div className="flex items-center gap-2 text-slate-900 font-bold mb-1.5 text-sm">
                  <Zap className="h-4 w-4 text-brand-gold shrink-0" aria-hidden="true" />
                  <span>Net Metering Guidance</span>
                </div>
                <p className="text-xs text-slate-600">
                  We help customers understand net metering, net billing and gross metering, and the documentation
                  typically required.
                </p>
              </div>
            </div>

            <div className="pt-4 flex flex-wrap items-center gap-4">
              <a
                href={getWhatsAppUrl(businessConfig.whatsapp.defaultMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-brand-green px-6 py-3.5 text-sm font-bold text-white shadow-md hover:bg-brand-green-700 transition-all"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>Consult on WhatsApp</span>
              </a>

              <a
                href={getPhoneCallUrl()}
                className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-3.5 text-sm font-semibold text-slate-800 hover:bg-slate-50 transition-all"
              >
                <Phone className="h-4 w-4 text-brand-blue" aria-hidden="true" />
                <span>Call {businessConfig.phones.primaryDisplay}</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

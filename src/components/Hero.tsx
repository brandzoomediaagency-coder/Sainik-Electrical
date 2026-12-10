import Image from 'next/image';
import { MessageCircle, Phone, ArrowRight, Sun, MapPin, ShieldCheck } from 'lucide-react';
import { businessConfig, getWhatsAppUrl, getPhoneCallUrl } from '@/config/business';

export default function Hero() {
  return (
    <section
      aria-label={`Welcome to ${businessConfig.name}`}
      className="relative overflow-hidden bg-brand-blue-900 pt-8 pb-16 lg:pt-16 lg:pb-24 text-white"
    >
      <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
        <div className="absolute inset-0 bg-gradient-to-br from-brand-blue-900 via-brand-blue-800 to-brand-blue-900" />
        <div className="absolute top-0 right-0 h-72 w-72 sm:h-96 sm:w-96 rounded-full bg-brand-gold/15 blur-3xl" />
        <div className="absolute bottom-0 left-0 h-72 w-72 sm:h-96 sm:w-96 rounded-full bg-brand-green/15 blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7 flex flex-col justify-center">
            <div className="inline-flex items-center gap-2 self-start rounded-full bg-white/10 border border-white/15 px-3.5 py-1.5 text-xs font-medium text-slate-100 backdrop-blur-md mb-5">
              <Sun className="h-3.5 w-3.5 text-brand-gold" aria-hidden="true" />
              <span>Solar Energy &amp; Electrical Solutions · Established {businessConfig.establishedYear}</span>
            </div>

            <h1 className="font-display text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.1]">
              Power Your Future with{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-gold via-amber-300 to-brand-green">
                Smarter Solar Energy
              </span>
            </h1>

            <p className="mt-5 text-base sm:text-lg text-slate-200 max-w-2xl leading-relaxed">
              Discover reliable solar energy and electrical solutions from <strong className="text-white font-semibold">{businessConfig.name}</strong>. From understanding your rooftop requirements to installation and net-metering assistance, get professional guidance for your solar journey.
            </p>

            <div className="mt-8 flex flex-col sm:flex-row gap-4 sm:items-center">
              <a
                href={getWhatsAppUrl(businessConfig.whatsapp.generalEnquiryMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-3 rounded-xl bg-brand-green px-7 py-4 text-base font-bold text-white shadow-lg transition-all hover:bg-brand-green-700 hover:scale-[1.02] focus-visible:outline-white"
              >
                <span>GET A FREE SOLAR CONSULTATION</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-3 rounded-xl border-2 border-white/20 bg-white/5 px-6 py-4 text-base font-semibold text-white backdrop-blur-md transition-all hover:bg-white/10"
              >
                <MessageCircle className="h-5 w-5 text-brand-gold" aria-hidden="true" />
                <span>WHATSAPP US</span>
              </a>
            </div>

            <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 border-t border-white/10 pt-6">
              <div className="flex items-center gap-2.5">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-brand-gold/15 text-brand-gold">
                  <Sun className="h-5 w-5" aria-hidden="true" />
                </div>
                <div className="text-xs">
                  <span className="font-semibold text-white block">Established {businessConfig.establishedYear}</span>
                  <span className="text-slate-300">Solar &amp; Electrical Focus</span>
                </div>
              </div>

              <div className="flex items-center gap-2.5">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-brand-green/15 text-brand-green-300">
                  <MapPin className="h-5 w-5" aria-hidden="true" />
                </div>
                <div className="text-xs">
                  <span className="font-semibold text-white block">3 Locations</span>
                  <span className="text-slate-300">West Bengal · UP · Bihar</span>
                </div>
              </div>

              <div className="flex items-center gap-2.5 col-span-2 sm:col-span-1">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white/10 text-white">
                  <ShieldCheck className="h-5 w-5" aria-hidden="true" />
                </div>
                <div className="text-xs">
                  <span className="font-semibold text-white block">MNRE Empanelled*</span>
                  <span className="text-slate-300">*as informed by the business</span>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              <div className="relative rounded-2xl bg-gradient-to-tr from-brand-gold/40 via-white/10 to-brand-green/40 p-1 shadow-2xl">
                <div className="relative overflow-hidden rounded-xl bg-brand-blue-950 aspect-[4/3]">
                  <Image
                    src="/images/gallery/rooftop-solar-installation-01.jpg"
                    alt="Rooftop solar panel installation by ARK Solar and Electricals"
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 40vw"
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-brand-blue-950/90 via-transparent to-brand-blue-950/20 pointer-events-none" />

                  <div className="absolute bottom-3 left-3 right-3 bg-slate-900/90 backdrop-blur-md rounded-lg p-3 border border-white/10 text-xs">
                    <p className="font-bold text-white text-sm">{businessConfig.name}</p>
                    <p className="text-slate-300 text-[11px]">Real rooftop solar installation photo</p>
                  </div>
                </div>
              </div>

              <div className="absolute -bottom-5 -left-4 sm:-bottom-6 sm:-left-6 hidden sm:flex items-center gap-3 rounded-xl bg-white p-3.5 shadow-xl text-slate-900 border border-slate-100">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-brand-gold text-brand-blue-900 font-bold">
                  <Sun className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-xs font-bold text-slate-900">On-Grid · Off-Grid · Hybrid</p>
                  <p className="text-[11px] text-slate-600">Waaree · Vikram · Tata · Adani</p>
                </div>
              </div>

              <div className="absolute -top-4 -right-4 hidden sm:flex items-center gap-2 rounded-xl bg-brand-green px-3.5 py-2 text-white shadow-xl text-xs font-semibold">
                <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{businessConfig.phones.primaryDisplay}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

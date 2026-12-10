import Image from 'next/image';
import Link from 'next/link';
import { MessageCircle, Check, ArrowRight, Sparkles } from 'lucide-react';
import { businessConfig, getWhatsAppUrl } from '@/config/business';

export default function Services() {
  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="py-20 bg-slate-50 border-t border-b border-slate-200"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-brand-blue bg-brand-blue-50 px-3 py-1 rounded-full border border-brand-blue-100 mb-3">
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Solar &amp; Electrical Solutions</span>
          </span>
          <h2 id="services-heading" className="font-display text-3xl font-extrabold text-slate-900 sm:text-4xl tracking-tight">
            Our Solar Services
          </h2>
          <p className="mt-4 text-base sm:text-lg text-slate-600">
            From system design through installation and net metering documentation — explore what we offer.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {businessConfig.services.map((service) => (
            <article
              key={service.id}
              className="flex flex-col overflow-hidden rounded-2xl bg-white shadow-md border border-slate-200 transition-all duration-300 hover:shadow-xl hover:-translate-y-1 hover:border-slate-300 group"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-100">
                <Image
                  src={service.image}
                  alt={service.title}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  loading="lazy"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent" />

                <div className="absolute top-3 left-3">
                  <span className="inline-block rounded-full bg-slate-900/85 backdrop-blur-md px-3 py-1 text-[11px] font-bold text-brand-gold border border-white/10">
                    {service.badge}
                  </span>
                </div>

                <div className="absolute bottom-3 left-3 right-3 text-white">
                  <h3 className="text-lg font-bold leading-snug drop-shadow-sm">{service.title}</h3>
                </div>
              </div>

              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <p className="text-sm text-slate-600 leading-relaxed">{service.shortDesc}</p>

                  <ul className="mt-5 space-y-2.5 border-t border-slate-100 pt-4" aria-label="Key features">
                    {service.features.map((feature, idx) => (
                      <li key={idx} className="flex items-start gap-2.5 text-xs text-slate-700">
                        <span className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-brand-green-50 text-brand-green-700 mt-0.5">
                          <Check className="h-3 w-3 stroke-[3]" aria-hidden="true" />
                        </span>
                        <span className="leading-snug">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-100 flex flex-col gap-2.5">
                  {service.href && (
                    <Link
                      href={service.href}
                      className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-slate-200 px-4 py-3 text-xs font-bold text-slate-800 transition-all hover:bg-slate-50"
                    >
                      <span>Learn More</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  )}
                  <a
                    href={getWhatsAppUrl(service.whatsappMessage)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-brand-whatsapp px-4 py-3 text-xs font-bold text-white shadow-sm transition-all hover:bg-brand-whatsapp-dark focus-visible:outline-brand-whatsapp"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    <span>Enquire on WhatsApp</span>
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

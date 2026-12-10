import Image from 'next/image';
import Link from 'next/link';
import { Check, MessageCircle, Phone, Landmark, ArrowRight } from 'lucide-react';
import { Service, getPhoneCallUrl } from '@/config/business';
import EnquireButton from './EnquireButton';

export default function SolarSolutionDetail({ service }: { service: Service }) {
  return (
    <section className="py-16 sm:py-20 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6">
            <span className="inline-block text-xs font-bold uppercase tracking-widest text-brand-blue bg-brand-blue-50 px-3 py-1 rounded-full border border-brand-blue-100 mb-4">
              {service.badge}
            </span>
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight mb-4">
              {service.title}
            </h2>
            <p className="text-base text-slate-700 leading-relaxed mb-6">{service.fullDesc}</p>

            <ul className="space-y-3 mb-8">
              {service.features.map((feature, idx) => (
                <li key={idx} className="flex items-start gap-3 text-sm text-slate-700">
                  <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brand-green-50 text-brand-green-700 mt-0.5">
                    <Check className="h-3.5 w-3.5 stroke-[3]" aria-hidden="true" />
                  </span>
                  <span>{feature}</span>
                </li>
              ))}
            </ul>

            <div className="flex flex-wrap gap-4">
              <EnquireButton
                contextLabel={service.title}
                className="inline-flex items-center gap-2 rounded-xl bg-brand-whatsapp px-6 py-3.5 text-sm font-bold text-white shadow-md hover:bg-brand-whatsapp-dark transition-all"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>Enquire on WhatsApp</span>
              </EnquireButton>
              <a
                href={getPhoneCallUrl()}
                className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-3.5 text-sm font-semibold text-slate-800 hover:bg-slate-50 transition-all"
              >
                <Phone className="h-4 w-4 text-brand-blue" aria-hidden="true" />
                <span>Call to Discuss</span>
              </a>
            </div>

            <Link
              href="/government-solar-subsidy"
              className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-brand-blue hover:underline"
            >
              <Landmark className="h-4 w-4" aria-hidden="true" />
              <span>For residential installs, check your government solar subsidy eligibility</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>

          <div className="lg:col-span-6">
            <div className="relative aspect-[4/3] rounded-2xl overflow-hidden shadow-xl border border-slate-200 bg-slate-100">
              <Image src={service.image} alt={service.title} fill sizes="(max-width: 1024px) 100vw, 40vw" className="object-cover" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

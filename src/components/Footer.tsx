import Image from 'next/image';
import Link from 'next/link';
import { Phone, MessageCircle, MapPin, ExternalLink, ShieldCheck, Facebook, Instagram } from 'lucide-react';
import { businessConfig, getWhatsAppUrl, getPhoneCallUrl } from '@/config/business';

export default function Footer() {
  const registeredOffice = businessConfig.branches.find((b) => b.kind === 'registered-office')!;
  const branchOffices = businessConfig.branches.filter((b) => b.kind === 'branch');

  return (
    <footer className="bg-slate-950 text-slate-400 text-sm border-t border-slate-800">
      <div className="mx-auto max-w-7xl px-4 pt-16 pb-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          <div className="lg:col-span-4 space-y-4">
            <Link href="/" className="inline-flex items-center gap-3">
              <div className="relative h-12 w-12 shrink-0">
                <Image src="/images/brand/logo.png" alt="ARK Solar and Electricals" fill sizes="48px" className="object-contain" />
              </div>
              <span className="font-display font-extrabold text-white text-base">ARK SOLAR AND ELECTRICALS</span>
            </Link>

            <p className="text-xs text-slate-400 leading-relaxed max-w-sm">
              Solar energy solutions, solar rooftop systems and electrical services, established in{' '}
              {businessConfig.establishedYear} under the leadership of {businessConfig.owner}.
            </p>

            <div className="flex items-center gap-2 text-xs text-brand-green-300 font-semibold pt-1">
              <ShieldCheck className="h-4 w-4" aria-hidden="true" />
              <span>Solar &amp; Electrical Solutions Provider</span>
            </div>

            <div className="flex items-center gap-3 pt-2">
              <a
                href={businessConfig.socials.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="ARK Solar and Electricals on Facebook"
                className="flex h-9 w-9 items-center justify-center rounded-lg bg-white/5 hover:bg-white/10 transition-colors"
              >
                <Facebook className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href={businessConfig.socials.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="ARK Solar and Electricals on Instagram"
                className="flex h-9 w-9 items-center justify-center rounded-lg bg-white/5 hover:bg-white/10 transition-colors"
              >
                <Instagram className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-2 space-y-3">
            <p className="font-bold text-white text-sm uppercase tracking-wider">Quick Links</p>
            <ul className="space-y-2 text-xs">
              <li><Link href="/" className="hover:text-white transition-colors">Home</Link></li>
              <li><Link href="/about" className="hover:text-white transition-colors">About Us</Link></li>
              <li><Link href="/solar-solutions" className="hover:text-white transition-colors">Solar Solutions</Link></li>
              <li><Link href="/net-metering" className="hover:text-white transition-colors">Net Metering &amp; Billing</Link></li>
              <li><Link href="/government-solar-subsidy" className="hover:text-white transition-colors">Government Solar Subsidy</Link></li>
              <li><Link href="/projects" className="hover:text-white transition-colors">Our Projects</Link></li>
              <li><Link href="/faqs" className="hover:text-white transition-colors">FAQs</Link></li>
              <li><Link href="/contact" className="hover:text-white transition-colors">Contact Us</Link></li>
            </ul>
          </div>

          <div className="lg:col-span-3 space-y-3">
            <p className="font-bold text-white text-sm uppercase tracking-wider">Services</p>
            <ul className="space-y-2 text-xs">
              {businessConfig.services.map((s) => (
                <li key={s.id}>
                  <Link href={s.href || '/solar-solutions'} className="hover:text-white transition-colors">
                    {s.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3 space-y-4">
            <p className="font-bold text-white text-sm uppercase tracking-wider">Contact &amp; Locations</p>

            <div className="flex items-center gap-2.5 text-xs">
              <Phone className="h-4 w-4 text-brand-gold shrink-0" aria-hidden="true" />
              <a href={getPhoneCallUrl()} className="text-white font-semibold hover:underline">
                {businessConfig.phones.primaryDisplay}
              </a>
            </div>

            <div className="flex items-center gap-2.5 text-xs">
              <MessageCircle className="h-4 w-4 text-brand-green-300 shrink-0" aria-hidden="true" />
              <a href={getWhatsAppUrl()} target="_blank" rel="noopener noreferrer" className="text-brand-green-300 font-semibold hover:underline">
                WhatsApp: {businessConfig.whatsapp.displayNumber}
              </a>
            </div>

            <div className="pt-2 space-y-3 text-xs">
              <div className="flex items-start gap-2.5">
                <MapPin className="h-4 w-4 text-brand-gold shrink-0 mt-0.5" aria-hidden="true" />
                <span>
                  <strong className="text-white block">Registered Office</strong>
                  {registeredOffice.full}
                </span>
              </div>
              {branchOffices.map((b) => (
                <div key={b.id} className="flex items-start gap-2.5">
                  <MapPin className="h-4 w-4 text-brand-gold shrink-0 mt-0.5" aria-hidden="true" />
                  <span>
                    <strong className="text-white block">Branch — {b.city}</strong>
                    {b.full}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <p>
            &copy; {new Date().getFullYear()} {businessConfig.name}. All Rights Reserved.
          </p>
          <div className="flex items-center gap-4">
            <Link href="/privacy-policy" className="hover:text-white transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms-and-conditions" className="hover:text-white transition-colors">
              Terms &amp; Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

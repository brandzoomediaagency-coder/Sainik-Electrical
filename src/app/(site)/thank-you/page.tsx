import type { Metadata } from 'next';
import Link from 'next/link';
import { CheckCircle2, Phone, MessageCircle, ArrowRight } from 'lucide-react';
import { businessConfig, getWhatsAppUrl, getPhoneCallUrl } from '@/config/business';

export const metadata: Metadata = {
  title: 'Thank You',
  description: 'Thank you for your enquiry to ARK Solar and Electricals.',
  robots: { index: false, follow: true },
};

export default function ThankYouPage({ searchParams }: { searchParams: { name?: string } }) {
  const name = searchParams?.name?.trim();

  return (
    <section className="min-h-[70vh] flex items-center bg-slate-50 py-16 sm:py-24">
      <div className="mx-auto max-w-2xl px-4 sm:px-6 lg:px-8 text-center">
        <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-brand-green-50 text-brand-green-700">
          <CheckCircle2 className="h-9 w-9" aria-hidden="true" />
        </div>

        <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
          {name ? `Thank You, ${name}!` : 'Thank You!'}
        </h1>
        <p className="mt-4 text-base sm:text-lg text-slate-600 leading-relaxed">
          Your enquiry details have been prepared for WhatsApp. If a WhatsApp tab or app did not open automatically,
          use the button below, or call us directly — our team at {businessConfig.name} will get back to you shortly.
        </p>

        <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href={getWhatsAppUrl(businessConfig.whatsapp.defaultMessage)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-brand-whatsapp px-6 py-3.5 text-sm font-bold text-white shadow-md hover:bg-brand-whatsapp-dark transition-all"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            <span>Open WhatsApp</span>
          </a>
          <a
            href={getPhoneCallUrl()}
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-6 py-3.5 text-sm font-semibold text-slate-800 hover:bg-slate-50 transition-all"
          >
            <Phone className="h-4 w-4 text-brand-blue" aria-hidden="true" />
            <span>Call {businessConfig.phones.primaryDisplay}</span>
          </a>
        </div>

        <div className="mt-10 pt-8 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-center gap-6 text-sm">
          <Link href="/solar-solutions" className="inline-flex items-center gap-1.5 font-semibold text-brand-blue hover:underline">
            Explore Solar Solutions <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
          <Link href="/faqs" className="inline-flex items-center gap-1.5 font-semibold text-brand-blue hover:underline">
            Read Solar FAQs <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
          <Link href="/" className="inline-flex items-center gap-1.5 font-semibold text-slate-600 hover:underline">
            Back to Home
          </Link>
        </div>
      </div>
    </section>
  );
}

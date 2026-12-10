'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { ChevronDown, HelpCircle, MessageCircle, Search } from 'lucide-react';
import { businessConfig, getWhatsAppUrl } from '@/config/business';

interface FaqProps {
  limit?: number;
  showSearch?: boolean;
  showViewAllLink?: boolean;
}

export default function Faq({ limit, showSearch = false, showViewAllLink = false }: FaqProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [query, setQuery] = useState('');

  const categories = useMemo(
    () => ['All', ...Array.from(new Set(businessConfig.faqs.map((f) => f.category)))],
    []
  );

  const filtered = useMemo(() => {
    let items = businessConfig.faqs;
    if (activeCategory !== 'All') {
      items = items.filter((f) => f.category === activeCategory);
    }
    if (query.trim()) {
      const q = query.trim().toLowerCase();
      items = items.filter((f) => f.question.toLowerCase().includes(q) || f.answer.toLowerCase().includes(q));
    }
    return limit ? items.slice(0, limit) : items;
  }, [activeCategory, query, limit]);

  const toggleAccordion = (index: number) => setOpenIndex(openIndex === index ? null : index);

  return (
    <section id="faqs" aria-labelledby="faq-heading" className="py-20 bg-white">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-brand-blue bg-brand-blue-50 px-3 py-1 rounded-full border border-brand-blue-100 mb-3">
            <HelpCircle className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Got Questions?</span>
          </span>
          <h2 id="faq-heading" className="font-display text-3xl font-extrabold text-slate-900 sm:text-4xl tracking-tight">
            Frequently Asked Questions
          </h2>
          <p className="mt-4 text-base sm:text-lg text-slate-600">
            Grid-interactive rooftop solar PV system, PM Surya Ghar scheme, and metering questions.
          </p>
          <p className="mt-2 text-xs text-slate-500">
            Items marked <span className="font-semibold text-brand-blue">CESC-specific</span> reflect rules published by
            CESC for West Bengal and may not apply to every DISCOM. Please confirm current rules with your own DISCOM.
          </p>
          <p className="mt-2 text-xs text-slate-500">
            Official CESC rooftop solar resource page:{' '}
            <a
              href="https://www.cesc.co.in/roofTopSolarAnnexures"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-brand-blue hover:underline"
            >
              cesc.co.in/roofTopSolarAnnexures
            </a>
          </p>
        </div>

        {showSearch && (
          <div className="mb-8 space-y-4">
            <div className="relative max-w-xl mx-auto">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" aria-hidden="true" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search FAQs..."
                className="w-full rounded-xl border border-slate-300 bg-white py-3 pl-11 pr-4 text-sm text-slate-900 focus-visible:outline-brand-blue"
                aria-label="Search FAQs"
              />
            </div>
            <div className="flex flex-wrap items-center justify-center gap-2">
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActiveCategory(cat)}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all ${
                    activeCategory === cat
                      ? 'bg-brand-blue text-white shadow-md'
                      : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        )}

        <div className="space-y-4">
          {filtered.map((faq, index) => {
            const isOpen = openIndex === index;
            const contentId = `faq-content-${index}`;
            const buttonId = `faq-button-${index}`;

            return (
              <div key={index} className="overflow-hidden rounded-2xl border border-slate-200 bg-slate-50 transition-colors">
                <h3>
                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={contentId}
                    onClick={() => toggleAccordion(index)}
                    className="flex w-full items-center justify-between gap-4 p-5 sm:p-6 text-left font-bold text-slate-900 transition-colors hover:text-brand-blue focus-visible:outline-brand-blue"
                  >
                    <span className="flex flex-col gap-1.5">
                      <span className="text-base sm:text-lg leading-snug">{faq.question}</span>
                      <span className="flex items-center gap-1.5">
                        <span className="text-[10px] font-semibold uppercase tracking-wider text-slate-500">
                          {faq.category}
                        </span>
                        {faq.cescSpecific && (
                          <span className="text-[10px] font-bold uppercase tracking-wider text-brand-blue bg-brand-blue-50 px-1.5 py-0.5 rounded">
                            CESC-specific
                          </span>
                        )}
                      </span>
                    </span>
                    <span
                      className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white text-slate-700 shadow-sm transition-transform duration-300 ${
                        isOpen ? 'rotate-180 bg-brand-blue text-white' : ''
                      }`}
                    >
                      <ChevronDown className="h-4 w-4" aria-hidden="true" />
                    </span>
                  </button>
                </h3>

                <div
                  id={contentId}
                  role="region"
                  aria-labelledby={buttonId}
                  hidden={!isOpen}
                  className={`px-5 sm:px-6 pb-6 pt-1 text-sm sm:text-base text-slate-600 leading-relaxed border-t border-slate-200/60 ${
                    isOpen ? 'block' : 'hidden'
                  }`}
                >
                  <p>{faq.answer}</p>
                </div>
              </div>
            );
          })}
          {filtered.length === 0 && (
            <p className="text-center text-sm text-slate-500 py-8">No FAQs match your search.</p>
          )}
        </div>

        {showViewAllLink && (
          <div className="mt-8 text-center">
            <Link
              href="/faqs"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-6 py-3 text-sm font-bold text-slate-800 shadow-sm hover:bg-slate-50 transition-all"
            >
              View All FAQs
            </Link>
          </div>
        )}

        <div className="mt-12 rounded-2xl bg-slate-100 p-6 text-center border border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-left">
            <h3 className="font-bold text-slate-900 text-base">Have a specific question not covered here?</h3>
            <p className="text-xs text-slate-600 mt-0.5">Ask our team directly on WhatsApp for assistance.</p>
          </div>

          <a
            href={getWhatsAppUrl(
              'Hello ARK SOLAR AND ELECTRICALS, I have a question regarding solar systems or net metering.'
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="shrink-0 inline-flex items-center gap-2 rounded-xl bg-brand-whatsapp px-5 py-3 text-xs font-bold text-white shadow-sm hover:bg-brand-whatsapp-dark transition-colors"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            <span>Ask Us on WhatsApp</span>
          </a>
        </div>
      </div>
    </section>
  );
}

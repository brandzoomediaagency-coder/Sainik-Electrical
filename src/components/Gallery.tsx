'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import { Camera, X, ZoomIn } from 'lucide-react';
import { businessConfig } from '@/config/business';

export default function Gallery() {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [activeImage, setActiveImage] = useState<(typeof businessConfig.gallery)[0] | null>(null);

  useEffect(() => {
    if (!activeImage) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveImage(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeImage]);

  const categories = ['All', ...Array.from(new Set(businessConfig.gallery.map((item) => item.category)))];

  const filteredItems =
    selectedCategory === 'All'
      ? businessConfig.gallery
      : businessConfig.gallery.filter((item) => item.category === selectedCategory);

  return (
    <section id="gallery" aria-labelledby="gallery-heading" className="py-20 bg-slate-50 border-t border-slate-200">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-brand-blue bg-brand-blue-50 px-3 py-1 rounded-full border border-brand-blue-100 mb-3">
            <Camera className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Authentic Project Photography</span>
          </span>
          <h2 id="gallery-heading" className="font-display text-3xl font-extrabold text-slate-900 sm:text-4xl tracking-tight">
            Our Installation Portfolio
          </h2>
          <p className="mt-4 text-base sm:text-lg text-slate-600">
            Real rooftop solar installation photographs from our project work.
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-2 mb-12" role="tablist" aria-label="Gallery categories">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              role="tab"
              aria-selected={selectedCategory === cat}
              onClick={() => setSelectedCategory(cat)}
              className={`rounded-full px-4 py-2 text-xs sm:text-sm font-semibold transition-all ${
                selectedCategory === cat
                  ? 'bg-brand-blue text-white shadow-md'
                  : 'bg-white text-slate-700 hover:bg-slate-100 border border-slate-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredItems.map((item, idx) => (
            <div
              key={idx}
              onClick={() => setActiveImage(item)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setActiveImage(item);
                }
              }}
              tabIndex={0}
              role="button"
              className="group relative cursor-pointer overflow-hidden rounded-2xl bg-white shadow-sm border border-slate-200 transition-all duration-300 hover:shadow-xl hover:-translate-y-1 focus-visible:outline-brand-blue text-left"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-slate-100">
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  loading="lazy"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />

                <div className="absolute inset-0 bg-slate-950/60 opacity-0 transition-opacity duration-300 group-hover:opacity-100 flex items-center justify-center">
                  <div className="rounded-full bg-white/20 p-3 backdrop-blur-sm text-white">
                    <ZoomIn className="h-6 w-6" aria-hidden="true" />
                  </div>
                </div>

                <div className="absolute top-2.5 left-2.5">
                  <span className="rounded-md bg-slate-900/80 backdrop-blur-md px-2 py-0.5 text-[10px] font-bold text-brand-gold">
                    {item.category}
                  </span>
                </div>
              </div>

              <div className="p-4">
                <h3 className="font-bold text-slate-900 text-sm line-clamp-1 group-hover:text-brand-blue transition-colors">
                  {item.title}
                </h3>
                <p className="text-xs text-slate-500 mt-1 line-clamp-2">{item.description}</p>
              </div>
            </div>
          ))}
        </div>

        {activeImage && (
          <div
            role="dialog"
            aria-modal="true"
            aria-label={activeImage.title}
            className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/90 p-4 backdrop-blur-md animate-fadeIn"
            onClick={() => setActiveImage(null)}
          >
            <div
              className="relative max-w-4xl w-full overflow-hidden rounded-2xl bg-slate-900 text-white shadow-2xl border border-slate-800"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                onClick={() => setActiveImage(null)}
                className="absolute top-4 right-4 z-10 rounded-full bg-slate-800/80 p-2 text-white hover:bg-slate-700 transition-colors focus-visible:outline-white"
                aria-label="Close photo preview"
              >
                <X className="h-6 w-6" aria-hidden="true" />
              </button>

              <div className="relative aspect-[16/10] w-full bg-black">
                <Image src={activeImage.image} alt={activeImage.title} fill sizes="100vw" className="object-contain" />
              </div>

              <div className="p-6 bg-slate-900 border-t border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-brand-gold">{activeImage.category}</span>
                  <h3 className="text-xl font-bold mt-1">{activeImage.title}</h3>
                  <p className="text-sm text-slate-300 mt-1 max-w-2xl">{activeImage.description}</p>
                </div>

                <button
                  type="button"
                  onClick={() => setActiveImage(null)}
                  className="rounded-xl bg-slate-800 px-5 py-2.5 text-xs font-bold text-white hover:bg-slate-700 transition-colors shrink-0"
                >
                  Close Preview
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

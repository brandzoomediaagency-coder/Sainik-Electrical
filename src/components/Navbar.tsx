'use client';

import { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Phone, MessageCircle, Menu, X, ChevronDown } from 'lucide-react';
import { businessConfig, getWhatsAppUrl, getPhoneCallUrl } from '@/config/business';

const navLinks = [
  { label: 'Home', href: '/' },
  { label: 'About Us', href: '/about' },
  {
    label: 'Solar Solutions',
    href: '/solar-solutions',
    children: [
      { label: 'All Solar Solutions', href: '/solar-solutions' },
      { label: 'On-Grid Solar', href: '/solar-solutions/on-grid' },
      { label: 'Off-Grid Solar', href: '/solar-solutions/off-grid' },
      { label: 'Hybrid Solar', href: '/solar-solutions/hybrid' },
    ],
  },
  { label: 'Net Metering & Billing', href: '/net-metering' },
  { label: 'Subsidy', href: '/government-solar-subsidy' },
  { label: 'Our Projects', href: '/projects' },
  { label: 'FAQs', href: '/faqs' },
  { label: 'Contact Us', href: '/contact' },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [openSubmenu, setOpenSubmenu] = useState(false);
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close the mobile menu on Escape or on a click/tap outside the nav.
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsOpen(false);
    };
    const handleOutsideClick = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) setIsOpen(false);
    };

    window.addEventListener('keydown', handleKeyDown);
    document.addEventListener('mousedown', handleOutsideClick);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('mousedown', handleOutsideClick);
    };
  }, [isOpen]);

  return (
    <header className="sticky top-0 z-50 w-full transition-all duration-300">
      <nav
        ref={navRef}
        aria-label="Main navigation"
        className={`w-full transition-all duration-300 ${
          isScrolled ? 'bg-white/95 shadow-md backdrop-blur-md py-2.5' : 'bg-white shadow-sm py-3.5'
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <Link href="/" className="flex items-center gap-3 rounded-lg focus-visible:outline-brand-blue">
            <div className="relative h-11 w-11 sm:h-12 sm:w-12 shrink-0">
              <Image
                src="/images/brand/logo.png"
                alt="ARK Solar and Electricals logo"
                fill
                priority
                sizes="48px"
                className="object-contain"
              />
            </div>
            <div className="leading-tight">
              <span className="block text-sm sm:text-base font-display font-extrabold text-brand-blue tracking-tight">
                ARK SOLAR
              </span>
              <span className="block text-[10px] sm:text-[11px] font-semibold uppercase tracking-wider text-brand-green">
                &amp; Electricals
              </span>
            </div>
          </Link>

          <div className="hidden xl:flex items-center space-x-1 text-sm font-medium text-slate-700">
            {navLinks.map((link) =>
              link.children ? (
                <div key={link.href} className="relative group">
                  <Link
                    href={link.href}
                    className="flex items-center gap-1 rounded-lg px-3 py-2 transition-colors hover:text-brand-blue hover:bg-brand-blue-50"
                  >
                    {link.label}
                    <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                  <div className="invisible absolute left-0 top-full z-20 w-56 rounded-xl border border-slate-100 bg-white p-2 opacity-0 shadow-premium transition-all duration-150 group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100">
                    {link.children.map((child) => (
                      <Link
                        key={child.href}
                        href={child.href}
                        className="block rounded-lg px-3 py-2 text-sm text-slate-700 hover:bg-brand-blue-50 hover:text-brand-blue"
                      >
                        {child.label}
                      </Link>
                    ))}
                  </div>
                </div>
              ) : (
                <Link
                  key={link.href}
                  href={link.href}
                  className="rounded-lg px-3 py-2 transition-colors hover:text-brand-blue hover:bg-brand-blue-50"
                >
                  {link.label}
                </Link>
              )
            )}
          </div>

          <div className="hidden sm:flex items-center gap-3">
            <a
              href={getPhoneCallUrl()}
              className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2 text-xs font-semibold text-slate-800 transition-all hover:bg-slate-100 hover:border-slate-300"
            >
              <Phone className="h-3.5 w-3.5 text-brand-blue" aria-hidden="true" />
              <span>Call Now</span>
            </a>
            <a
              href={getWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg bg-brand-whatsapp px-4 py-2 text-xs font-semibold text-white shadow-sm transition-all hover:bg-brand-whatsapp-dark"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>WhatsApp Us</span>
            </a>
          </div>

          <div className="flex items-center gap-2 xl:hidden">
            <a
              href={getWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center p-2.5 rounded-lg bg-brand-whatsapp text-white sm:hidden"
              aria-label="WhatsApp Us"
            >
              <MessageCircle className="h-5 w-5" aria-hidden="true" />
            </a>
            <button
              type="button"
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center rounded-lg p-2 text-slate-700 hover:bg-slate-100 focus-visible:outline-brand-blue"
              aria-expanded={isOpen}
              aria-label={isOpen ? 'Close menu' : 'Open menu'}
            >
              {isOpen ? <X className="h-6 w-6" aria-hidden="true" /> : <Menu className="h-6 w-6" aria-hidden="true" />}
            </button>
          </div>
        </div>

        {isOpen && (
          <div className="xl:hidden border-t border-slate-100 bg-white px-4 pt-4 pb-6 shadow-xl animate-fadeIn">
            <div className="flex flex-col space-y-1">
              {navLinks.map((link) =>
                link.children ? (
                  <div key={link.href}>
                    <button
                      type="button"
                      onClick={() => setOpenSubmenu((v) => !v)}
                      className="flex w-full items-center justify-between rounded-md px-3 py-2.5 text-base font-medium text-slate-800 hover:bg-slate-50"
                      aria-expanded={openSubmenu}
                    >
                      <span>{link.label}</span>
                      <ChevronDown
                        className={`h-4 w-4 transition-transform ${openSubmenu ? 'rotate-180' : ''}`}
                        aria-hidden="true"
                      />
                    </button>
                    {openSubmenu && (
                      <div className="ml-3 flex flex-col space-y-1 border-l border-slate-100 pl-3">
                        {link.children.map((child) => (
                          <Link
                            key={child.href}
                            href={child.href}
                            onClick={() => setIsOpen(false)}
                            className="rounded-md px-3 py-2 text-sm text-slate-700 hover:bg-slate-50 hover:text-brand-blue"
                          >
                            {child.label}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                ) : (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setIsOpen(false)}
                    className="rounded-md px-3 py-2.5 text-base font-medium text-slate-800 hover:bg-slate-50 hover:text-brand-blue transition-colors"
                  >
                    {link.label}
                  </Link>
                )
              )}

              <div className="pt-4 mt-2 border-t border-slate-100 flex flex-col gap-2.5">
                <a
                  href={getPhoneCallUrl()}
                  className="flex items-center justify-center gap-2 rounded-lg border border-slate-200 bg-slate-50 py-3 text-sm font-semibold text-slate-800"
                >
                  <Phone className="h-4 w-4 text-brand-blue" aria-hidden="true" />
                  <span>Call {businessConfig.phones.primaryDisplay}</span>
                </a>
                <a
                  href={getWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 rounded-lg bg-brand-whatsapp py-3 text-sm font-semibold text-white shadow-sm"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>Enquire on WhatsApp</span>
                </a>
              </div>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}

'use client';

import { useState, useRef, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { X, Send, AlertCircle } from 'lucide-react';
import { businessConfig } from '@/config/business';

const CAPACITY_OPTIONS = ['1 kW', '2 kW', '3 kW', '5 kW', '7 kW', '10 kW', 'Above 10 kW', 'Not Sure'];
const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

interface EnquireButtonProps {
  contextLabel: string;
  className: string;
  children: React.ReactNode;
}

export default function EnquireButton({ contextLabel, className, children }: EnquireButtonProps) {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [name, setName] = useState('');
  const [mobile, setMobile] = useState('');
  const [capacity, setCapacity] = useState('');
  const [error, setError] = useState('');
  const triggerRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);

  const close = () => {
    setOpen(false);
    setError('');
    triggerRef.current?.focus();
  };

  // Focus management: move focus into the dialog on open, trap it there
  // while open, and close on Escape.
  useEffect(() => {
    if (!open) return;

    const dialog = dialogRef.current;
    const firstField = dialog?.querySelector<HTMLElement>('#qe-name');
    firstField?.focus();

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        close();
        return;
      }
      if (e.key !== 'Tab' || !dialog) return;

      const focusable = Array.from(dialog.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR));
      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanMobile = mobile.replace(/\D/g, '');
    if (!name.trim() || name.trim().length < 2) {
      setError('Please enter your full name.');
      return;
    }
    if (!/^[6-9]\d{9}$/.test(cleanMobile)) {
      setError('Please enter a valid 10-digit Indian mobile number.');
      return;
    }
    if (!capacity) {
      setError('Please select the solar capacity you need.');
      return;
    }

    const message =
      `Hello ARK SOLAR AND ELECTRICALS,\n\n` +
      `I am interested in: ${contextLabel}\n\n` +
      `Name: ${name.trim()}\n` +
      `Mobile: ${mobile.trim()}\n` +
      `Required Solar Capacity: ${capacity}\n\n` +
      `Please contact me with more details.`;

    window.open(
      `https://wa.me/${businessConfig.whatsapp.number}?text=${encodeURIComponent(message)}`,
      '_blank',
      'noopener,noreferrer'
    );
    router.push(`/thank-you?name=${encodeURIComponent(name.trim().split(' ')[0])}`);
  };

  return (
    <>
      <button ref={triggerRef} type="button" onClick={() => setOpen(true)} className={className}>
        {children}
      </button>

      {open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="quick-enquiry-heading"
          className="fixed inset-0 z-[60] flex items-center justify-center bg-slate-950/70 p-4 backdrop-blur-sm animate-fadeIn"
          onClick={close}
        >
          <div
            ref={dialogRef}
            className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between mb-1">
              <h3 id="quick-enquiry-heading" className="text-lg font-bold text-slate-900">
                Quick Enquiry
              </h3>
              <button
                type="button"
                onClick={close}
                aria-label="Close"
                className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100 hover:text-slate-800"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
            <p className="text-xs text-slate-500 mb-5">
              Regarding: <span className="font-semibold text-slate-700">{contextLabel}</span>
            </p>

            <form onSubmit={submit} className="space-y-4" noValidate>
              <div>
                <label htmlFor="qe-name" className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                  Full Name
                </label>
                <input
                  id="qe-name"
                  type="text"
                  autoComplete="name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm text-slate-900 focus-visible:outline-brand-blue"
                />
              </div>

              <div>
                <label htmlFor="qe-mobile" className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                  Mobile Number
                </label>
                <input
                  id="qe-mobile"
                  type="tel"
                  inputMode="tel"
                  autoComplete="tel"
                  placeholder="10-digit mobile number"
                  value={mobile}
                  onChange={(e) => setMobile(e.target.value)}
                  className="w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm text-slate-900 focus-visible:outline-brand-blue"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                  Required Solar Capacity
                </label>
                <div className="grid grid-cols-4 gap-2">
                  {CAPACITY_OPTIONS.map((opt) => (
                    <button
                      type="button"
                      key={opt}
                      onClick={() => setCapacity(opt)}
                      className={`rounded-lg border px-2 py-2 text-[11px] font-semibold transition-colors ${
                        capacity === opt
                          ? 'bg-brand-blue text-white border-brand-blue'
                          : 'border-slate-300 text-slate-700 hover:bg-slate-50'
                      }`}
                    >
                      {opt}
                    </button>
                  ))}
                </div>
              </div>

              {error && (
                <p className="flex items-center gap-1.5 text-xs text-red-600 font-medium">
                  <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>{error}</span>
                </p>
              )}

              <button
                type="submit"
                className="w-full flex items-center justify-center gap-2 rounded-xl bg-brand-whatsapp px-4 py-3 text-sm font-bold text-white shadow-md hover:bg-brand-whatsapp-dark transition-colors"
              >
                <Send className="h-4 w-4" aria-hidden="true" />
                <span>Send via WhatsApp</span>
              </button>

              <p className="text-[10px] text-slate-500 text-center">
                Your details are sent directly to us via WhatsApp and are not stored on this website.
              </p>
            </form>
          </div>
        </div>
      )}
    </>
  );
}

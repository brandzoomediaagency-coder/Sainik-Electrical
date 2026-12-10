import { ShieldCheck, FileCheck } from 'lucide-react';
import { VENDOR_CREDENTIALS, hasAnyVerifiedVendorCredential } from '@/config/vendorCredentials';

/**
 * Deliberately does NOT render a "Registered / Empanelled Vendor" badge.
 * No certificate, registration number, or public directory listing for
 * ARK Solar and Electricals was found or supplied during this build (see
 * docs/GOVERNMENT-SOLAR-SUBSIDY-RESEARCH.md). hasAnyVerifiedVendorCredential()
 * will be false until that changes, and this component only ever shows the
 * honest "assistance" framing below — never a vendor-status claim.
 */
export default function GovernmentSchemeTrust({ headingLevel = 'h3' }: { headingLevel?: 'h2' | 'h3' }) {
  const verified = hasAnyVerifiedVendorCredential();
  const Heading = headingLevel;

  return (
    <div className="rounded-2xl bg-brand-blue-50 border border-brand-blue-100 p-6 sm:p-8 flex flex-col sm:flex-row items-start gap-5">
      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white shadow-sm border border-brand-blue-100 text-brand-blue">
        <ShieldCheck className="h-6 w-6" aria-hidden="true" />
      </div>
      <div>
        <Heading className="text-base font-bold text-slate-900 mb-1">
          {verified ? 'Registered Solar Vendor' : 'Government Scheme Assistance'}
        </Heading>
        <p className="text-sm text-slate-700 leading-relaxed">
          Helping eligible homeowners explore rooftop solar solutions under applicable government solar programmes,
          and understand the documentation involved in applying through the official PM Surya Ghar portal and the
          relevant state scheme.
        </p>
        {!verified && (
          <p className="mt-2 text-xs text-slate-500 flex items-start gap-1.5">
            <FileCheck className="h-3.5 w-3.5 shrink-0 mt-0.5" aria-hidden="true" />
            <span>
              Vendor registration status with {VENDOR_CREDENTIALS.map((c) => c.authority).join(', ')} is being
              verified and will be displayed here once confirmed against official records.
            </span>
          </p>
        )}
      </div>
    </div>
  );
}

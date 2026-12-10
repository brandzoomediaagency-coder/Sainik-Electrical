// Vendor/registration credential tracking for ARK Solar and Electricals.
//
// IMPORTANT: Every entry below is marked `validityStatus: 'pending_verification'`
// because no certificate, registration number, or official directory listing
// for "ARK Solar and Electricals" was located or supplied during this build.
// A targeted search of the MNRE national rooftop solar vendor directory and
// WBSEDCL's public vendor information did not surface a matching entry.
//
// DO NOT change `publicDisplayPermission` to true, and do not render any
// "Registered Vendor" / "Empanelled" trust badge on the website, until the
// business supplies the actual certificate(s) and/or a confirmed public
// directory listing for each entry below. See
// docs/GOVERNMENT-SOLAR-SUBSIDY-RESEARCH.md for the research trail.

export type ValidityStatus = 'active' | 'expired' | 'suspended' | 'pending_verification';

export interface VendorCredential {
  authority: string;
  registeredName: string | null;
  registrationNumber: string | null;
  category: string;
  state: string;
  discom: string | null;
  portalListingUrl: string | null;
  validityStatus: ValidityStatus;
  verificationDate: string;
  certificatePath: string | null;
  publicDisplayPermission: boolean;
  note: string;
}

export const VENDOR_CREDENTIALS: VendorCredential[] = [
  {
    authority: 'MNRE / National Portal for Rooftop Solar (PM Surya Ghar)',
    registeredName: null,
    registrationNumber: null,
    category: 'Empanelled Vendor',
    state: 'All (national)',
    discom: null,
    portalListingUrl: 'https://api.solarrooftop.gov.in/VendorList/statewiseVendor',
    validityStatus: 'pending_verification',
    verificationDate: '2026-12-10',
    certificatePath: null,
    publicDisplayPermission: false,
    note: 'Self-reported as "MNRE empanelled" in the original business questionnaire; no certificate or registration number supplied. Not found in a search of the public national vendor directory. Needs the actual certificate before any badge is shown.',
  },
  {
    authority: 'CESC',
    registeredName: null,
    registrationNumber: null,
    category: 'Rooftop Solar Vendor',
    state: 'West Bengal',
    discom: 'CESC',
    portalListingUrl: 'https://www.cesc.co.in/roofTopSolarAnnexures',
    validityStatus: 'pending_verification',
    verificationDate: '2026-12-10',
    certificatePath: null,
    publicDisplayPermission: false,
    note: 'Self-reported; no registration number or certificate supplied.',
  },
  {
    authority: 'WBSEDCL',
    registeredName: null,
    registrationNumber: null,
    category: 'Rooftop Solar Vendor',
    state: 'West Bengal',
    discom: 'WBSEDCL',
    portalListingUrl: 'https://vendorapp.wbsedcl.in/',
    validityStatus: 'pending_verification',
    verificationDate: '2026-12-10',
    certificatePath: null,
    publicDisplayPermission: false,
    note: 'Self-reported; no registration number or certificate supplied.',
  },
  {
    authority: 'NBPDCL',
    registeredName: null,
    registrationNumber: null,
    category: 'Rooftop Solar Vendor',
    state: 'Bihar',
    discom: 'NBPDCL',
    portalListingUrl: 'https://nbpdcl.co.in/',
    validityStatus: 'pending_verification',
    verificationDate: '2026-12-10',
    certificatePath: null,
    publicDisplayPermission: false,
    note: 'Self-reported; no registration number or certificate supplied.',
  },
  {
    authority: 'PUVVNL',
    registeredName: null,
    registrationNumber: null,
    category: 'Rooftop Solar Vendor',
    state: 'Uttar Pradesh',
    discom: 'PuVVNL',
    portalListingUrl: 'https://www.upnedasolarrooftopportal.com/',
    validityStatus: 'pending_verification',
    verificationDate: '2026-12-10',
    certificatePath: null,
    publicDisplayPermission: false,
    note: 'Self-reported; no registration number or certificate supplied.',
  },
  {
    authority: 'UPNEDA',
    registeredName: null,
    registrationNumber: null,
    category: 'Approved Vendor Listing',
    state: 'Uttar Pradesh',
    discom: null,
    portalListingUrl: 'https://www.upneda.org.in/',
    validityStatus: 'pending_verification',
    verificationDate: '2026-12-10',
    certificatePath: null,
    publicDisplayPermission: false,
    note: 'Not checked against an official approved-vendor list during this build; no supporting document available.',
  },
];

/** True only when every credential has been confirmed active and cleared for display. */
export function hasAnyVerifiedVendorCredential(): boolean {
  return VENDOR_CREDENTIALS.some((c) => c.validityStatus === 'active' && c.publicDisplayPermission);
}

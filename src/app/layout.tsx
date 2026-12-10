import type { Metadata, Viewport } from 'next';
import { Manrope, DM_Sans } from 'next/font/google';
import './globals.css';
import { businessConfig } from '@/config/business';

const dmSans = DM_Sans({
  subsets: ['latin'],
  variable: '--font-dm-sans',
  display: 'swap',
});

const manrope = Manrope({
  subsets: ['latin'],
  variable: '--font-manrope',
  display: 'swap',
});

export const viewport: Viewport = {
  themeColor: '#18498C',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
};

const siteUrl = businessConfig.domain;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'ARK Solar and Electricals | Solar Rooftop & Electrical Solutions',
    template: '%s | ARK Solar and Electricals',
  },
  description:
    'ARK Solar and Electricals provides solar rooftop installation, on-grid/off-grid/hybrid solar systems and electrical solutions, with offices in Kolkata (West Bengal), Mau (Uttar Pradesh) and Siwan (Bihar).',
  keywords: [
    'ARK Solar and Electricals',
    'solar panel installation Kolkata',
    'rooftop solar installation Maheshtala',
    'solar company Mau Uttar Pradesh',
    'solar company Siwan Bihar',
    'on-grid solar system',
    'off-grid solar system',
    'hybrid solar system',
    'solar net metering',
    'solar installation consultation',
  ],
  authors: [{ name: 'ARK Solar and Electricals' }],
  creator: 'ARK Solar and Electricals',
  publisher: 'ARK Solar and Electricals',
  formatDetection: {
    telephone: true,
    address: true,
    email: true,
  },
  alternates: {
    canonical: siteUrl,
  },
  openGraph: {
    title: 'ARK Solar and Electricals | Solar Rooftop & Electrical Solutions',
    description:
      'Solar rooftop installation, on-grid/off-grid/hybrid solar systems, and electrical solutions from ARK Solar and Electricals. Offices in Kolkata, Mau and Siwan.',
    url: siteUrl,
    siteName: 'ARK Solar and Electricals',
    locale: 'en_IN',
    type: 'website',
    images: [
      {
        url: '/images/brand/logo.png',
        width: 512,
        height: 512,
        alt: 'ARK Solar and Electricals logo',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'ARK Solar and Electricals',
    description:
      'Solar rooftop installation, on-grid/off-grid/hybrid solar systems, and electrical solutions, with offices in Kolkata, Mau and Siwan.',
    images: ['/images/brand/logo.png'],
  },
  icons: {
    icon: '/images/brand/logo.png',
    apple: '/images/brand/logo.png',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const registeredOffice = businessConfig.branches.find((b) => b.kind === 'registered-office')!;
  const branchOffices = businessConfig.branches.filter((b) => b.kind === 'branch');

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: businessConfig.name,
    legalName: businessConfig.legalName,
    url: siteUrl,
    logo: `${siteUrl}/images/brand/logo.png`,
    image: `${siteUrl}/images/brand/logo.png`,
    foundingDate: String(businessConfig.establishedYear),
    founder: {
      '@type': 'Person',
      name: businessConfig.owner,
    },
    email: businessConfig.email.primary,
    telephone: businessConfig.phones.primary,
    sameAs: [businessConfig.socials.facebook, businessConfig.socials.instagram],
    address: {
      '@type': 'PostalAddress',
      streetAddress: registeredOffice.addressLines[0],
      addressLocality: registeredOffice.city,
      addressRegion: registeredOffice.state,
      postalCode: registeredOffice.postalCode,
      addressCountry: 'IN',
    },
    department: branchOffices.map((branch) => ({
      '@type': 'LocalBusiness',
      name: `${businessConfig.name} — ${branch.city}`,
      telephone: branch.phone,
      address: {
        '@type': 'PostalAddress',
        streetAddress: branch.addressLines[0],
        addressLocality: branch.city,
        addressRegion: branch.state,
        postalCode: branch.postalCode,
        addressCountry: 'IN',
      },
    })),
  };

  const websiteJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: businessConfig.name,
    url: siteUrl,
  };

  return (
    <html lang="en" className={`scroll-smooth ${dmSans.variable} ${manrope.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
        />
      </head>
      <body className="min-h-screen bg-slate-50 font-sans text-slate-900 selection:bg-brand-blue selection:text-white">
        {children}
      </body>
    </html>
  );
}

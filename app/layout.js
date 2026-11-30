import './globals.css';
import AppShell from '../components/AppShell';
import { getDatabase } from '../lib/db';

export const dynamic = 'force-dynamic';
export const revalidate = 0; // Dynamic server rendering to reflect admin updates immediately

export async function generateViewport() {
  const db = getDatabase();
  const seo = db?.seoSettings || {};
  return {
    themeColor: seo.themeColor || '#091e3a',
    width: 'device-width',
    initialScale: 1,
  };
}

export async function generateMetadata() {
  const db = getDatabase();
  const seo = db?.seoSettings || {};
  const company = db?.company || {};
  const baseUrl = seo.canonicalUrl || 'https://drapharmaceutical.com';

  const otherMeta = {
    'geo.region': seo.geoRegion || 'IN-UP',
    'geo.placename': seo.geoPlacename || 'Kaushambi, Uttar Pradesh, India',
    'geo.position': seo.geoPosition || '25.5312;81.3789',
    'ICBM': seo.icbm || '25.5312, 81.3789',
    'target-audience': 'Doctors, Physicians, Hospitals, Pharmacies, Stockists, Healthcare Providers',
    'distribution': 'Global / National (India)',
    'coverage': 'India',
  };

  if (seo.googleVerification) {
    otherMeta['google-site-verification'] = seo.googleVerification;
  }
  if (seo.bingVerification) {
    otherMeta['msvalidate.01'] = seo.bingVerification;
  }

  return {
    metadataBase: new URL(baseUrl),
    title: {
      default: seo.siteTitle || 'DRA PHARMACEUTICAL | A Division Starzac Formulation',
      template: '%s | DRA PHARMACEUTICAL',
    },
    description:
      seo.metaDescription ||
      'DRA PHARMACEUTICAL (A Division Starzac Formulation) - Manufacturer of certified pharmaceutical formulations including Dranac-Forte TC, Lactaloss-DSF, and D-P. Head Office in Kaushambi & Manufacturing in Zirakpur.',
    keywords:
      seo.metaKeywords ||
      'DRA Pharmaceutical, Starzac Formulation, Dranac-Forte TC, Lactaloss-DSF, D-P tablets, Sandra Pharma, Kaushambi pharma, Zirakpur pharma, WHO GMP certified',
    alternates: {
      canonical: '/',
    },
    authors: [
      { name: 'Sharvan Singh', url: `${baseUrl}/about` },
      { name: 'Kuvar Singh', url: `${baseUrl}/about` },
    ],
    creator: 'DRA PHARMACEUTICAL',
    publisher: 'DRA PHARMACEUTICAL (A Division Starzac Formulation)',
    other: otherMeta,
    openGraph: {
      title: seo.siteTitle || 'DRA PHARMACEUTICAL | A Division Starzac Formulation',
      description:
        seo.metaDescription ||
        'Certified pharmaceutical formulation company manufacturing quality medicines. Head Office in Kaushambi, U.P. and Manufacturing in Zirakpur, Punjab.',
      url: baseUrl,
      siteName: 'DRA PHARMACEUTICAL',
      images: [
        {
          url: seo.ogImage || '/images/dp-logo.jpg',
          width: 1200,
          height: 630,
          alt: 'DRA PHARMACEUTICAL Logo & Corporate Identity',
        },
      ],
      locale: 'en_IN',
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title: seo.siteTitle || 'DRA PHARMACEUTICAL',
      description:
        seo.metaDescription ||
        'WHO-GMP Compliant Pharmaceutical Formulations: Dranac-Forte TC, Lactaloss-DSF, D-P.',
      images: [seo.ogImage || '/images/dp-logo.jpg'],
    },
    icons: {
      icon: '/images/dp-logo.jpg',
      shortcut: '/images/dp-logo.jpg',
      apple: '/images/dp-logo.jpg',
    },
  };
}

export default function RootLayout({ children }) {
  const db = getDatabase();
  const company = db?.company || {};
  const headOffice = db?.headOffice || {};
  const manufacturing = db?.manufacturingUnit || {};
  const superStockist = db?.superStockist || {};
  const director = db?.executives?.director || {};
  const manager = db?.executives?.manager || {};
  const seo = db?.seoSettings || {};

  const baseUrl = seo.canonicalUrl || 'https://drapharmaceutical.com';

  // Comprehensive Schema.org JSON-LD Structured Data
  const jsonLdCorporate = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': ['MedicalBusiness', 'Corporation', 'Pharmacy'],
        '@id': `${baseUrl}/#organization`,
        name: 'DRA PHARMACEUTICAL',
        alternateName: ['A Division Starzac Formulation', 'DRA Pharma', 'DP'],
        slogan: company.slogan || 'Thank You DOCTOR',
        url: baseUrl,
        logo: `${baseUrl}/images/dp-logo.jpg`,
        image: `${baseUrl}/images/dp-logo.jpg`,
        description:
          seo.metaDescription ||
          'Manufacturer of certified pharmaceutical formulations adhering to WHO-GMP standards.',
        telephone: `+91-${headOffice.phone || '8858576367'}`,
        email: headOffice.email || 'contact@drapharmaceutical.com',
        priceRange: '₹₹',
        address: {
          '@type': 'PostalAddress',
          streetAddress: headOffice.address || 'Ashok Nagar, Manjhanpur',
          addressLocality: 'Kaushambi',
          addressRegion: 'Uttar Pradesh',
          postalCode: '212207',
          addressCountry: 'IN',
        },
        geo: {
          '@type': 'GeoCoordinates',
          latitude: 25.5312,
          longitude: 81.3789,
        },
        hasCredential: [
          {
            '@type': 'EducationalOccupationalCredential',
            credentialCategory: 'WHO-GMP Compliant Manufacturing Facility',
          },
          {
            '@type': 'EducationalOccupationalCredential',
            credentialCategory: 'ISO 9001:2015 Certified Unit',
          },
        ],
        founder: {
          '@type': 'Person',
          name: director.name || 'Sharvan Singh',
          jobTitle: 'Director',
          telephone: `+91-${director.phone || '9452576367'}`,
        },
        employee: [
          {
            '@type': 'Person',
            name: manager.name || 'Kuvar Singh',
            jobTitle: 'General Manager (Operations & Logistics)',
            telephone: `+91-${manager.phone || '8400204550'}`,
          },
        ],
        subOrganization: {
          '@type': 'LocalBusiness',
          name: 'DRA PHARMACEUTICAL - Manufacturing & Registered Facility',
          address: {
            '@type': 'PostalAddress',
            streetAddress: manufacturing.address || 'Wadhawa Nagar, SCF-2, Dhakoli',
            addressLocality: 'Zirakpur, SAS Nagar',
            addressRegion: 'Punjab',
            postalCode: '140603',
            addressCountry: 'IN',
          },
          geo: {
            '@type': 'GeoCoordinates',
            latitude: 30.6425,
            longitude: 76.8173,
          },
          telephone: `+91-${manufacturing.phone || '9452576367'}`,
        },
        partner: {
          '@type': 'Organization',
          name: superStockist.name || 'Sandra Pharma',
          roleName: 'Authorized Prime Super Stockist & Regional Supply Partner',
        },
        openingHoursSpecification: [
          {
            '@type': 'OpeningHoursSpecification',
            dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
            opens: '09:00',
            closes: '19:00',
          },
        ],
      },
      {
        '@type': 'WebSite',
        '@id': `${baseUrl}/#website`,
        url: baseUrl,
        name: 'DRA PHARMACEUTICAL',
        publisher: { '@id': `${baseUrl}/#organization` },
        inLanguage: 'en-IN',
      },
    ],
  };

  return (
    <html lang="en">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdCorporate) }}
        />
        {/* Geo-targeting Meta Tags for Local & Regional Search Engines */}
        <meta name="geo.region" content={seo.geoRegion || 'IN-UP'} />
        <meta name="geo.placename" content={seo.geoPlacename || 'Kaushambi, Uttar Pradesh, India'} />
        <meta name="geo.position" content={seo.geoPosition || '25.5312;81.3789'} />
        <meta name="ICBM" content={seo.icbm || '25.5312, 81.3789'} />
      </head>
      <body className="min-h-screen flex flex-col bg-slate-50 text-slate-800 antialiased selection:bg-blue-600 selection:text-white">
        <AppShell initialData={db}>{children}</AppShell>
      </body>
    </html>
  );
}

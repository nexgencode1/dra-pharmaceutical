import Link from 'next/link';
import { Pill, Sparkles, ShieldCheck, HeartHandshake } from 'lucide-react';
import ProductsFilter from '../../components/ProductsFilter';
import { getDatabase } from '../../lib/db';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

export const metadata = {
  title: 'Pharmaceutical Formulations & Product Catalog | DRA PHARMACEUTICAL',
  description:
    'Explore WHO-GMP certified medicine catalog by DRA PHARMACEUTICAL including Dranac-Forte TC, Lactaloss-DSF, and D-P. High quality tablets, syrups, and formulations.',
  keywords:
    'DRA Pharmaceutical products, Dranac-Forte TC, Lactaloss-DSF, D-P tablets, Trypsin Chymotrypsin, Lactulose syrup, Diclofenac Paracetamol, WHO GMP medicines',
  alternates: {
    canonical: '/products',
  },
  openGraph: {
    title: 'Pharmaceutical Formulations & Medicines | DRA PHARMACEUTICAL',
    description:
      'Certified pharmaceutical formulation catalog including Dranac-Forte TC, Lactaloss-DSF, and D-P.',
    images: [{ url: '/images/dra-logo.svg', alt: 'DRA Pharmaceutical Products' }],
  },
};

export default function ProductsPage() {
  const db = getDatabase();
  const products = db?.products || [];
  const headOffice = db?.headOffice || {};
  const superStockist = db?.superStockist || {};
  const baseUrl = db?.seoSettings?.canonicalUrl || 'https://drapharmaceutical.com';

  const itemListSchema = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'DRA Pharmaceutical Products & Formulations',
    url: `${baseUrl}/products`,
    itemListElement: (products || []).map((prod, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: prod.name,
      url: `${baseUrl}/product/${prod.slug}`,
    })),
  };

  return (
    <div className="w-full bg-slate-50 py-12 sm:py-16">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListSchema) }}
      />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Header Banner */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-100 text-blue-900 text-xs font-bold uppercase tracking-wider">
            <Pill className="w-3.5 h-3.5 text-blue-700" />
            <span>Formulation Catalogue</span>
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 tracking-tight">
            Our Pharmaceutical Formulations
          </h1>
          <p className="text-base text-slate-600 font-light">
            Every product is manufactured with high-grade active pharmaceutical ingredients (APIs),
            ensuring consistent bioavailability, rapid onset, and clinical efficacy.
          </p>

          <div className="inline-flex items-center gap-3 pt-2 text-xs font-semibold text-slate-500">
            <span className="flex items-center gap-1">
              <ShieldCheck className="w-4 h-4 text-emerald-600" />
              WHO-GMP Standard
            </span>
            <span>•</span>
            <span className="flex items-center gap-1">
              <HeartHandshake className="w-4 h-4 text-rose-600" />
              Thank You DOCTOR
            </span>
            <span>•</span>
            <span className="text-blue-900 font-bold">
              Stockist: {superStockist.name || 'Sandra Pharma'}
            </span>
          </div>
        </div>

        {/* Client-Side Interactive Filter & Search Grid */}
        <ProductsFilter products={products} whatsappNumber={headOffice.whatsapp} />
      </div>
    </div>
  );
}

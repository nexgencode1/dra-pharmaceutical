import Link from 'next/link';
import { Pill, ShieldCheck } from 'lucide-react';
import ProductsFilter from '../../components/ProductsFilter';
import { getDatabase } from '../../lib/db';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

export const metadata = {
  title: 'Pharmaceutical Products & Medicine Catalog | DRA PHARMACEUTICAL',
  description:
    'Explore WHO-GMP certified medicine catalog by DRA PHARMACEUTICAL. High quality tablets, syrups, protein supplements, and formulations.',
  keywords:
    'DRA Pharmaceutical products, DP PRO DHA, Dranac-Forte TC, Lactaloss-DSF, D-P tablets, WHO GMP medicines',
  alternates: {
    canonical: '/products',
  },
  openGraph: {
    title: 'Pharmaceutical Products & Medicines | DRA PHARMACEUTICAL',
    description:
      'Certified pharmaceutical product catalog manufactured by DRA PHARMACEUTICAL.',
    images: [{ url: 'https://res.cloudinary.com/jgefnsxm/image/upload/v1796051237/dra-pharma/brand/dp-logo.jpg', alt: 'DRA Pharmaceutical Products' }],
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
    <div className="w-full bg-[#FAF9F6] py-14 sm:py-18">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListSchema) }}
      />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Header Banner (Clean Anti-Slop Style) */}
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <span className="text-xs font-semibold text-slate-500 uppercase tracking-widest block">
            Formulation Catalog
          </span>
          <h1 className="text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight">
            Our Pharmaceutical Products
          </h1>
          <p className="text-sm text-slate-600 leading-relaxed font-normal">
            Every product is manufactured with high-grade active pharmaceutical ingredients (APIs),
            ensuring consistent bioavailability, rapid onset, and clinical efficacy.
          </p>

          <div className="inline-flex items-center gap-3 pt-2 text-xs font-medium text-slate-500">
            <span className="flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-slate-700" />
              WHO-GMP Standard
            </span>
            <span>•</span>
            <span>Super Stockist: {superStockist.name || 'Sandra Pharma'}</span>
          </div>
        </div>

        {/* Client-Side Interactive Filter & Search Grid */}
        <ProductsFilter products={products} whatsappNumber={headOffice.whatsapp} />
      </div>
    </div>
  );
}

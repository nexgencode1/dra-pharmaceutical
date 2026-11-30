import Link from 'next/link';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import {
  Pill,
  ShieldCheck,
  CheckCircle2,
  AlertCircle,
  Package,
  Layers,
  Thermometer,
  FileText,
  Phone,
  MessageCircle,
  Building,
  HeartHandshake,
  ArrowRight,
  ChevronRight,
} from 'lucide-react';
import ProductInquiryForm from '../../../components/ProductInquiryForm';
import { getDatabase, getProductBySlug } from '../../../lib/db';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

export async function generateMetadata({ params }) {
  const db = getDatabase();
  const product = getProductBySlug(params.slug);
  const baseUrl = db?.seoSettings?.canonicalUrl || 'https://drapharmaceutical.com';

  if (!product) {
    return {
      title: 'Medicine Not Found | DRA PHARMACEUTICAL',
    };
  }

  const title = product.seoTitle || `${product.name} - ${product.composition} | DRA PHARMACEUTICAL`;
  const description =
    product.seoDescription ||
    `${product.name} by DRA PHARMACEUTICAL. ${product.shortDesc || product.composition}`;

  return {
    title,
    description,
    keywords:
      product.seoKeywords ||
      `${product.name}, ${product.composition}, DRA Pharmaceutical, Starzac Formulation, WHO GMP medicine`,
    alternates: {
      canonical: `/product/${product.slug}`,
    },
    openGraph: {
      title,
      description,
      type: 'article',
      url: `${baseUrl}/product/${product.slug}`,
      images: [
        {
          url: product.image || '/images/dra-logo.svg',
          alt: product.name,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [product.image || '/images/dra-logo.svg'],
    },
  };
}

export default function ProductDetailPage({ params }) {
  const db = getDatabase();
  const product = getProductBySlug(params.slug);

  if (!product) {
    notFound();
  }

  const headOffice = db?.headOffice || {};
  const superStockist = db?.superStockist || {};
  const manufacturing = db?.manufacturingUnit || {};
  const otherProducts = (db?.products || []).filter((p) => p.slug !== product.slug);
  const baseUrl = db?.seoSettings?.canonicalUrl || 'https://drapharmaceutical.com';
  const productUrl = `${baseUrl}/product/${product.slug}`;

  const drugJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Drug',
    name: product.name,
    nonProprietaryName: product.genericName || product.name,
    activeIngredient: product.composition,
    dosageForm: product.dosageForm || 'Tablet',
    prescriptionStatus: product.prescriptionRequired ? 'https://schema.org/PrescriptionOnly' : 'https://schema.org/OTC',
    description: product.shortDesc || product.composition,
    manufacturer: {
      '@type': 'Organization',
      name: 'DRA PHARMACEUTICAL (A Division Starzac Formulation)',
      url: baseUrl,
    },
    url: productUrl,
    image: product.image?.startsWith('http') ? product.image : `${baseUrl}${product.image || '/images/dra-logo.svg'}`,
  };

  const breadcrumbJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Home',
        item: baseUrl,
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'Products',
        item: `${baseUrl}/products`,
      },
      {
        '@type': 'ListItem',
        position: 3,
        name: product.name,
        item: productUrl,
      },
    ],
  };

  return (
    <div className="w-full bg-slate-50 py-10 sm:py-14">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(drugJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Breadcrumb Navigation */}
        <nav className="flex items-center gap-2 text-xs text-slate-500">
          <Link href="/" className="hover:text-emerald-700">Home</Link>
          <ChevronRight className="w-3.5 h-3.5" />
          <Link href="/products" className="hover:text-emerald-700">Products</Link>
          <ChevronRight className="w-3.5 h-3.5" />
          <span className="text-slate-900 font-bold truncate">{product.name}</span>
        </nav>

        {/* Medicine Hero Banner (Clean Anti-Slop Layout with Studio Photo Showcase) */}
        <div className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200/90 shadow-2xs relative overflow-hidden">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
            {/* Left: Authentic Product Image */}
            <div className="md:col-span-5 lg:col-span-4 flex justify-center">
              <div className="relative w-full h-72 sm:h-80 bg-[#FAF9F6] rounded-xl border border-slate-100 flex items-center justify-center p-6 overflow-hidden">
                <Image
                  src={product.image || '/images/dp-logo.jpg'}
                  alt={product.name}
                  fill
                  className="object-contain p-4"
                  priority
                  sizes="(max-width: 768px) 100vw, 350px"
                />
              </div>
            </div>

            {/* Right: Key Specifications & Identity */}
            <div className="md:col-span-7 lg:col-span-8 space-y-4">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-xs font-semibold uppercase tracking-wider text-slate-600 bg-slate-100 px-3 py-1 rounded-md">
                  {product.category}
                </span>
                <span className="text-xs font-medium text-slate-500 bg-slate-50 px-2.5 py-1 rounded-md border border-slate-200/60">
                  {product.dosageForm || 'Formulation'}
                </span>
              </div>

              <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-slate-900 tracking-tight leading-snug">
                {product.name}
              </h1>

              <p className="text-xs font-medium text-slate-500 uppercase tracking-wider">
                DRA PHARMACEUTICAL • (A Division Starzac Formulation)
              </p>

              {/* Composition Box */}
              <div className="p-4 rounded-xl bg-slate-900 text-white space-y-1">
                <span className="text-[10px] font-semibold text-slate-400 uppercase tracking-widest block">
                  Active Salt Composition
                </span>
                <p className="text-sm sm:text-base font-semibold text-white tracking-wide">
                  {product.composition}
                </p>
              </div>

              {/* Presentation & Packaging */}
              <div className="grid grid-cols-2 gap-4 pt-1">
                <div className="p-3 rounded-lg bg-slate-50 border border-slate-200/70">
                  <span className="text-[11px] text-slate-500 block">Packaging</span>
                  <strong className="text-xs sm:text-sm font-semibold text-slate-900">{product.packaging}</strong>
                </div>
                <div className="p-3 rounded-lg bg-slate-50 border border-slate-200/70">
                  <span className="text-[11px] text-slate-500 block">Super Stockist</span>
                  <strong className="text-xs sm:text-sm font-semibold text-slate-900">{superStockist.name || 'Sandra Pharma'}</strong>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Two-Column Grid: Left Details & Right Inquiry Form */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Main Details Column */}
          <div className="lg:col-span-7 space-y-8">
            {/* Overview & Therapeutic Description */}
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/90 shadow-sm space-y-4">
              <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                <FileText className="w-5 h-5 text-emerald-600" />
                <span>Therapeutic Description</span>
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                {product.shortDesc}
              </p>
              {product.mechanism && (
                <div className="p-4 rounded-xl bg-emerald-50/50 border border-emerald-100 text-xs sm:text-sm text-slate-700 leading-relaxed">
                  <strong className="text-emerald-950 block mb-1 font-bold">Mechanism of Action:</strong>
                  {product.mechanism}
                </div>
              )}
            </div>

            {/* Indications & Clinical Uses */}
            {product.indications && product.indications.length > 0 && (
              <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/90 shadow-sm space-y-4">
                <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                  <span>Clinical Indications & Prescribing Applications</span>
                </h3>
                <ul className="space-y-2.5 text-xs sm:text-sm text-slate-700">
                  {product.indications.map((ind, i) => (
                    <li key={i} className="flex items-start gap-2.5">
                      <span className="w-2 h-2 rounded-full bg-emerald-600 mt-1.5 shrink-0"></span>
                      <span>{ind}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Dosage, Administration & Storage Specifications */}
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/90 shadow-sm space-y-6">
              <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                <Package className="w-5 h-5 text-indigo-600" />
                <span>Product Specifications & Handling</span>
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100 space-y-1">
                  <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">
                    Packaging Presentation
                  </span>
                  <p className="text-xs sm:text-sm font-bold text-slate-900">{product.packaging}</p>
                </div>

                <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100 space-y-1">
                  <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">
                    Dosage Form
                  </span>
                  <p className="text-xs sm:text-sm font-bold text-slate-900">{product.dosageForm}</p>
                </div>
              </div>

              {product.dosageGuidance && (
                <div className="space-y-1 text-xs text-slate-600">
                  <span className="font-bold text-slate-800 uppercase tracking-wider text-[11px] block">
                    Dosage & Administration:
                  </span>
                  <p className="leading-relaxed bg-amber-50/60 p-3 rounded-xl border border-amber-200/60 text-amber-900">
                    {product.dosageGuidance}
                  </p>
                </div>
              )}

              {product.storageInstructions && (
                <div className="space-y-1 text-xs text-slate-600">
                  <span className="font-bold text-slate-800 uppercase tracking-wider text-[11px] block">
                    Storage Conditions:
                  </span>
                  <p className="leading-relaxed bg-slate-50 p-3 rounded-xl border border-slate-200">
                    {product.storageInstructions}
                  </p>
                </div>
              )}
            </div>

            {/* Manufacturing & Statutory Note */}
            <div className="p-6 rounded-3xl bg-slate-900 text-slate-300 space-y-2 text-xs">
              <p className="font-bold text-white text-sm">
                Manufactured by DRA PHARMACEUTICAL
              </p>
              <p className="text-slate-400">
                A Division Starzac Formulation • Manufacturing Facility: {manufacturing.address}
              </p>
              <p className="text-slate-400">
                Super Stockist: {superStockist.name} • Head Office: {headOffice.address}
              </p>
            </div>
          </div>

          {/* Right Sticky Inquiry & Contact Column */}
          <div className="lg:col-span-5 space-y-6 lg:sticky lg:top-24">
            {/* Interactive Medicine Lead Form */}
            <ProductInquiryForm
              product={product}
              headOfficePhone={headOffice.phone}
              whatsappNumber={headOffice.whatsapp}
            />

            {/* Quick Direct Helpline Box */}
            <div className="bg-white rounded-3xl p-6 border border-slate-200/90 shadow-sm space-y-4">
              <h4 className="text-sm font-bold text-slate-900 uppercase tracking-wider">
                Direct Telephonic Assistance
              </h4>
              <div className="space-y-2 text-xs">
                <a
                  href={`tel:${headOffice.phone}`}
                  className="flex items-center justify-between p-3 rounded-xl bg-slate-50 hover:bg-slate-100 transition-colors"
                >
                  <span className="text-slate-600">Head Office Helpline</span>
                  <strong className="text-emerald-800">{headOffice.phoneDisplay}</strong>
                </a>

                <a
                  href={`tel:9452576367`}
                  className="flex items-center justify-between p-3 rounded-xl bg-slate-50 hover:bg-slate-100 transition-colors"
                >
                  <span className="text-slate-600">Director (Sharvan Singh)</span>
                  <strong className="text-slate-900">+91 94525 76367</strong>
                </a>

                <a
                  href={`tel:8400204550`}
                  className="flex items-center justify-between p-3 rounded-xl bg-slate-50 hover:bg-slate-100 transition-colors"
                >
                  <span className="text-slate-600">Manager (Kuvar Singh)</span>
                  <strong className="text-slate-900">+91 84002 04550</strong>
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Other Medicines / Formulations Carousel / List */}
        {otherProducts.length > 0 && (
          <div className="pt-10 border-t border-slate-200 space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-xl font-bold text-slate-900">Other Formulations by DRA</h3>
                <p className="text-xs text-slate-500">Explore complementary therapeutic treatments.</p>
              </div>
              <Link
                href="/products"
                className="text-xs font-bold text-emerald-700 hover:text-emerald-900 inline-flex items-center gap-1"
              >
                <span>All Products</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {otherProducts.map((p) => (
                <div
                  key={p.slug}
                  className="bg-white rounded-2xl border border-slate-200/90 shadow-2xs hover:shadow-md hover:border-slate-300 transition-all flex flex-col justify-between overflow-hidden group"
                >
                  <div className="relative w-full h-48 bg-[#FAF9F6] flex items-center justify-center p-4 border-b border-slate-100 overflow-hidden">
                    <Image
                      src={p.image || '/images/dp-logo.jpg'}
                      alt={p.name}
                      fill
                      className="object-contain p-2 group-hover:scale-102 transition-transform duration-300"
                    />
                    <div className="absolute top-2.5 left-2.5">
                      <span className="text-[10px] font-medium text-slate-600 bg-white/95 px-2 py-0.5 rounded border border-slate-200/80">
                        {p.category}
                      </span>
                    </div>
                  </div>
                  <div className="p-5 flex-1 flex flex-col justify-between space-y-3">
                    <div>
                      <h4 className="text-base font-bold text-slate-900 group-hover:text-slate-950 transition-colors">{p.name}</h4>
                      <p className="text-xs text-slate-500 mt-1 line-clamp-2">{p.composition}</p>
                    </div>
                    <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
                      <span className="text-xs text-slate-500 font-medium">{p.packaging}</span>
                      <Link
                        href={`/product/${p.slug}`}
                        className="text-xs font-semibold text-slate-900 hover:text-slate-700 inline-flex items-center gap-1"
                      >
                        <span>Details</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

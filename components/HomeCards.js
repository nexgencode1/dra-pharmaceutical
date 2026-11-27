'use client';

import Link from 'next/link';
import { ArrowRight, Pill, Sparkles, MessageCircle, FileText, CheckCircle2 } from 'lucide-react';

export default function HomeCards({ products, whatsappNumber }) {
  // Ensure we display exactly 3 featured cards on the home page as requested
  const displayProducts = (products || []).slice(0, 3);
  const wa = whatsappNumber || '8858576367';

  return (
    <section id="featured-formulations" className="py-16 sm:py-20 bg-slate-50 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-100 text-blue-800 text-xs font-bold uppercase tracking-wider mb-3">
            <Sparkles className="w-3.5 h-3.5 text-blue-600" />
            <span>Featured Formulations</span>
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 tracking-tight">
            Our Core Flagship Formulations
          </h2>
          <p className="mt-3 text-slate-600 text-sm sm:text-base">
            Manufactured to stringent pharmacopeial standards, formulated for verified bio-availability and trusted clinical efficacy.
          </p>
        </div>

        {/* Exactly 3 High-Impact Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {displayProducts.map((product, idx) => {
            const waText = encodeURIComponent(
              `Hello DRA Pharmaceutical, I would like to inquire about ${product.name} (${product.composition}).`
            );

            return (
              <div
                key={product.id || idx}
                className="bg-white rounded-2xl border border-slate-200/90 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col overflow-hidden group hover:-translate-y-1"
              >
                {/* Card Top Banner with Category & Dosage Form */}
                <div className="p-6 border-b border-slate-100 bg-gradient-to-br from-slate-50 to-white">
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-[11px] font-bold uppercase tracking-wide bg-blue-50 text-blue-700 border border-blue-200/60">
                      <Pill className="w-3 h-3" />
                      {product.dosageForm || 'Tablets'}
                    </span>
                    <span className="text-[11px] font-semibold text-rose-600 bg-rose-50 px-2.5 py-0.5 rounded-full border border-rose-200/60">
                      Rx Only
                    </span>
                  </div>

                  <h3 className="text-xl font-black text-slate-900 group-hover:text-blue-700 transition-colors tracking-tight">
                    {product.name}
                  </h3>

                  <p className="mt-1 text-xs font-semibold text-slate-500 uppercase tracking-wide">
                    {product.category}
                  </p>
                </div>

                {/* Card Body */}
                <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                  {/* Generic Composition Box */}
                  <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200/80">
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1">
                      Active Composition:
                    </span>
                    <p className="text-xs font-medium text-slate-800 leading-snug">
                      {product.composition}
                    </p>
                  </div>

                  {/* Packaging & Brief Indications */}
                  <div className="space-y-2 text-xs text-slate-600">
                    <div className="flex items-center justify-between text-xs py-1 border-b border-slate-100">
                      <span className="text-slate-500">Packaging:</span>
                      <strong className="text-slate-800">{product.packaging}</strong>
                    </div>

                    <p className="text-xs text-slate-600 line-clamp-3 pt-1">
                      {product.shortDesc || product.indications?.[0] || 'High quality therapeutic formulation.'}
                    </p>
                  </div>

                  {/* Actions inside card */}
                  <div className="pt-4 border-t border-slate-100 flex flex-col gap-2">
                    <Link
                      href={`/product/${product.slug}`}
                      className="w-full flex items-center justify-center gap-2 bg-blue-900 hover:bg-blue-800 text-white text-xs font-bold py-2.5 px-4 rounded-xl shadow-sm transition-colors"
                    >
                      <FileText className="w-3.5 h-3.5" />
                      <span>View Medicine Details & SEO Page</span>
                    </Link>

                    <a
                      href={`https://wa.me/91${wa}?text=${waText}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full flex items-center justify-center gap-2 bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border border-emerald-300 text-xs font-bold py-2 px-4 rounded-xl transition-colors"
                    >
                      <MessageCircle className="w-3.5 h-3.5 text-emerald-600" />
                      <span>Inquire via WhatsApp</span>
                    </a>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* The Exact Action Button requested ("home me bht sra cards mat daalna 3 card rahe home me sath me ek btn") */}
        <div className="mt-12 sm:mt-16 text-center">
          <Link
            href="/products"
            className="inline-flex items-center gap-3 bg-gradient-to-r from-blue-700 via-blue-800 to-indigo-900 hover:from-blue-800 hover:to-indigo-950 text-white font-bold text-sm sm:text-base px-8 py-4 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-0.5"
          >
            <span>Explore All Formulations & Dosage Forms</span>
            <ArrowRight className="w-5 h-5 text-blue-200" />
          </Link>
          <p className="mt-3 text-xs text-slate-500">
            Discover our comprehensive range of tablets, syrups, and therapeutic solutions.
          </p>
        </div>
      </div>
    </section>
  );
}

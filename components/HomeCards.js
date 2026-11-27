'use client';

import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, Pill, Sparkles, MessageCircle, FileText, CheckCircle2, ShieldCheck } from 'lucide-react';

export default function HomeCards({ products, whatsappNumber }) {
  // Exactly 3 featured cards on the home page as requested
  const displayProducts = (products || []).slice(0, 3);
  const wa = whatsappNumber || '8858576367';

  return (
    <section id="featured-formulations" className="py-16 sm:py-20 bg-slate-50 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold uppercase tracking-wider mb-3">
            <Sparkles className="w-3.5 h-3.5 text-emerald-600" />
            <span>Featured Products</span>
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 tracking-tight">
            Our Core Flagship Products
          </h2>
          <p className="mt-3 text-slate-600 text-sm sm:text-base">
            Manufactured to stringent pharmacopeial standards, formulated for verified bio-availability and trusted clinical efficacy.
          </p>
        </div>

        {/* Exactly 3 High-Impact Cards (Half Image, Half Information) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {displayProducts.map((product, idx) => {
            const waText = encodeURIComponent(
              `Hello DRA Pharmaceutical, I would like to inquire about ${product.name} (${product.composition}).`
            );

            return (
              <div
                key={product.id || idx}
                className="bg-white rounded-3xl border border-emerald-100 shadow-sm hover:shadow-2xl transition-all duration-300 flex flex-col overflow-hidden group hover:-translate-y-1.5"
              >
                {/* 1. TOP HALF: Medicine Pack Image Showcase (50% of card) */}
                <div className="relative w-full h-60 sm:h-64 bg-gradient-to-b from-slate-900 via-slate-950 to-slate-900 flex items-center justify-center overflow-hidden border-b border-emerald-100/60 p-4">
                  {/* Floating Badges */}
                  <div className="absolute top-3.5 left-3.5 z-10 flex items-center gap-1.5">
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-bold uppercase tracking-wide bg-emerald-600/90 text-white backdrop-blur-md shadow-xs">
                      <Pill className="w-3 h-3" />
                      {product.dosageForm || 'Tablets'}
                    </span>
                  </div>

                  <div className="absolute top-3.5 right-3.5 z-10">
                    <span className="text-[11px] font-bold text-white bg-rose-600/90 backdrop-blur-md px-2.5 py-1 rounded-full shadow-xs">
                      Rx Only
                    </span>
                  </div>

                  {/* Product Pack Illustration / Image */}
                  <div className="relative w-full h-full flex items-center justify-center">
                    <Image
                      src={product.image || '/images/dra-logo.svg'}
                      alt={product.name}
                      fill
                      className="object-contain p-2 group-hover:scale-105 transition-transform duration-500"
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    />
                  </div>

                  {/* Ambient Bottom Gradient Overlay */}
                  <div className="absolute bottom-0 inset-x-0 h-6 bg-gradient-to-t from-black/40 to-transparent pointer-events-none" />
                </div>

                {/* 2. BOTTOM HALF: Product Information & Actions (50% of card) */}
                <div className="p-6 flex-1 flex flex-col justify-between space-y-4 bg-white">
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-1.5">
                      <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-700">
                        {product.category}
                      </span>
                      <span className="text-[10px] text-slate-400 font-semibold">
                        Schedule M
                      </span>
                    </div>

                    <h3 className="text-xl font-black text-slate-900 group-hover:text-emerald-700 transition-colors tracking-tight leading-snug">
                      {product.name}
                    </h3>

                    {/* Active Composition Box */}
                    <div className="mt-3 p-3 rounded-xl bg-emerald-50/60 border border-emerald-200/70">
                      <span className="text-[10px] font-bold text-emerald-800 uppercase tracking-wider block mb-0.5">
                        Active Composition:
                      </span>
                      <p className="text-xs font-semibold text-slate-800 leading-snug">
                        {product.composition}
                      </p>
                    </div>

                    {/* Packaging & Brief Indications */}
                    <div className="mt-3 space-y-1.5 text-xs text-slate-600">
                      <div className="flex items-center justify-between text-xs py-1 border-b border-slate-100">
                        <span className="text-slate-500">Packaging:</span>
                        <strong className="text-slate-900">{product.packaging}</strong>
                      </div>

                      <p className="text-xs text-slate-500 line-clamp-2 pt-1 leading-relaxed">
                        {product.shortDesc || product.indications?.[0] || 'Manufactured in compliance with pharmacopeial standards.'}
                      </p>
                    </div>
                  </div>

                  {/* Actions inside card */}
                  <div className="pt-3 border-t border-slate-100 flex flex-col gap-2">
                    <Link
                      href={`/product/${product.slug}`}
                      className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-emerald-700 to-teal-800 hover:from-emerald-800 hover:to-teal-900 text-white text-xs font-bold py-2.5 px-4 rounded-xl shadow-sm transition-all hover:shadow-md"
                    >
                      <FileText className="w-3.5 h-3.5" />
                      <span>View Product Details</span>
                    </Link>

                    <a
                      href={`https://wa.me/91${wa}?text=${waText}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full flex items-center justify-center gap-2 bg-emerald-50 hover:bg-emerald-100 text-emerald-900 border border-emerald-300 text-xs font-bold py-2 px-4 rounded-xl transition-colors"
                    >
                      <MessageCircle className="w-3.5 h-3.5 text-[#25D366]" />
                      <span>Inquire via WhatsApp</span>
                    </a>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* The Exact Action Button requested */}
        <div className="mt-12 sm:mt-16 text-center">
          <Link
            href="/products"
            className="inline-flex items-center gap-3 bg-gradient-to-r from-emerald-600 via-teal-700 to-emerald-800 hover:from-emerald-700 hover:to-teal-900 text-white font-bold text-sm sm:text-base px-8 py-4 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-0.5"
          >
            <span>Explore All Products</span>
            <ArrowRight className="w-5 h-5 text-emerald-200" />
          </Link>
          <p className="mt-3 text-xs text-slate-500">
            Discover our comprehensive range of tablets, syrups, and therapeutic solutions.
          </p>
        </div>
      </div>
    </section>
  );
}

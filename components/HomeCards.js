'use client';

import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, MessageCircle } from 'lucide-react';

export default function HomeCards({ products, whatsappNumber }) {
  // Exactly 3 featured cards on the home page
  const displayProducts = (products || []).slice(0, 3);
  const wa = whatsappNumber || '8858576367';

  return (
    <section id="featured-products" className="py-20 bg-slate-50/60 border-y border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header (Anti-Slop Clean Typography) */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="text-xs font-semibold text-slate-500 uppercase tracking-widest block mb-2">
            Pharmaceutical Formulations
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
            Our Core Flagship Formulations
          </h2>
          <p className="mt-3 text-slate-600 text-sm leading-relaxed">
            Formulated to strict pharmacopeial standards, verified for bioavailability and trusted clinical efficacy.
          </p>
        </div>

        {/* 3 Clean, Minimalist Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {displayProducts.map((product, idx) => {
            const waText = encodeURIComponent(
              `Hello DRA Pharmaceutical, I would like to inquire about ${product.name} (${product.composition}).`
            );

            return (
              <div
                key={product.id || idx}
                className="bg-white rounded-2xl border border-slate-200/90 shadow-2xs hover:shadow-md hover:border-slate-300 transition-all duration-200 flex flex-col justify-between overflow-hidden group"
              >
                {/* 1. TOP HALF: Medicine Photo Showcase on Clean Studio Neutral */}
                <div className="relative w-full h-64 bg-[#FAF9F6] border-b border-slate-100 flex items-center justify-center p-6 overflow-hidden">
                  <div className="absolute top-3.5 left-3.5 z-10">
                    <span className="text-[11px] font-medium text-slate-600 bg-white/95 px-2.5 py-0.5 rounded-md border border-slate-200/80 shadow-2xs">
                      {product.dosageForm || 'Tablets'}
                    </span>
                  </div>

                  <div className="relative w-full h-full flex items-center justify-center">
                    <Image
                      src={product.image || '/images/dp-logo.jpg'}
                      alt={product.name}
                      fill
                      className="object-contain p-2 group-hover:scale-102 transition-transform duration-300"
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    />
                  </div>
                </div>

                {/* 2. BOTTOM HALF: Clean Information & Actions */}
                <div className="p-6 flex-1 flex flex-col justify-between space-y-4 bg-white">
                  <div className="space-y-2">
                    <span className="text-[11px] font-semibold tracking-wider text-emerald-800 uppercase block">
                      {product.category}
                    </span>

                    <h3 className="text-lg font-bold text-slate-900 group-hover:text-emerald-950 transition-colors tracking-tight leading-snug">
                      {product.name}
                    </h3>

                    <div className="text-xs text-slate-600 leading-relaxed pt-1">
                      <span className="text-slate-400 font-medium">Composition: </span>
                      <span className="text-slate-700 font-normal">{product.composition}</span>
                    </div>

                    <div className="text-xs text-slate-500 flex items-center justify-between pt-2 border-t border-slate-100">
                      <span>Packaging:</span>
                      <span className="font-semibold text-slate-800">{product.packaging}</span>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="pt-3 border-t border-slate-100 flex flex-col gap-2">
                    <Link
                      href={`/product/${product.slug}`}
                      className="w-full flex items-center justify-center gap-2 bg-slate-900 hover:bg-slate-800 text-white text-xs font-medium py-2.5 px-4 rounded-lg transition-colors shadow-2xs"
                    >
                      <span>View Medicine Details</span>
                      <ArrowRight className="w-3.5 h-3.5 text-slate-300" />
                    </Link>

                    <a
                      href={`https://wa.me/91${wa}?text=${waText}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full flex items-center justify-center gap-2 bg-white hover:bg-slate-50 text-slate-700 border border-slate-200 text-xs font-medium py-2 px-4 rounded-lg transition-colors"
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

        {/* Explore All CTA */}
        <div className="mt-14 text-center">
          <Link
            href="/products"
            className="inline-flex items-center gap-2 bg-slate-900 hover:bg-slate-800 text-white font-medium text-sm px-6 py-3 rounded-lg transition-colors shadow-xs"
          >
            <span>Explore All Products</span>
            <ArrowRight className="w-4 h-4 text-slate-300" />
          </Link>
        </div>
      </div>
    </section>
  );
}

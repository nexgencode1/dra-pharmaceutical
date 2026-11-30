'use client';

import { useState, useMemo } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Search, Pill, MessageCircle, ArrowRight } from 'lucide-react';

export default function ProductsFilter({ products, whatsappNumber }) {
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const wa = whatsappNumber || '8858576367';

  const categories = useMemo(() => {
    const set = new Set(['All']);
    (products || []).forEach((p) => {
      if (p.category) set.add(p.category);
    });
    return Array.from(set);
  }, [products]);

  const filtered = useMemo(() => {
    return (products || []).filter((p) => {
      const matchCategory = selectedCategory === 'All' || p.category === selectedCategory;
      const q = search.toLowerCase();
      const matchSearch =
        !q ||
        p.name.toLowerCase().includes(q) ||
        (p.composition && p.composition.toLowerCase().includes(q)) ||
        (p.category && p.category.toLowerCase().includes(q));
      return matchCategory && matchSearch;
    });
  }, [products, search, selectedCategory]);

  return (
    <div className="space-y-8">
      {/* Search & Category Filter Controls (Anti-Slop Clean Style) */}
      <div className="bg-white p-4 sm:p-5 rounded-2xl border border-slate-200/90 shadow-2xs flex flex-col md:flex-row items-center justify-between gap-4">
        {/* Search Input */}
        <div className="relative w-full md:w-96">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search medicine by brand or salt name..."
            className="w-full pl-10 pr-4 py-2 rounded-lg border border-slate-200 text-sm focus:outline-none focus:ring-1 focus:ring-slate-800 focus:border-slate-800 bg-slate-50/50 placeholder:text-slate-400"
          />
        </div>

        {/* Minimal Category Pills */}
        <div className="flex items-center gap-1.5 overflow-x-auto w-full md:w-auto pb-1 sm:pb-0 scrollbar-none">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap transition-colors ${
                selectedCategory === cat
                  ? 'bg-slate-900 text-white'
                  : 'bg-slate-100 hover:bg-slate-200/80 text-slate-700'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Product Cards Grid */}
      {filtered.length === 0 ? (
        <div className="bg-white rounded-2xl p-12 text-center border border-slate-200">
          <Pill className="w-10 h-10 text-slate-300 mx-auto mb-3" />
          <h3 className="text-base font-semibold text-slate-800">No matching formulations found</h3>
          <p className="text-xs text-slate-500 mt-1">
            Try adjusting your search keywords or select &quot;All&quot; categories.
          </p>
          <button
            onClick={() => {
              setSearch('');
              setSelectedCategory('All');
            }}
            className="mt-4 px-4 py-2 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-800 font-medium text-xs transition-colors"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {filtered.map((product) => {
            const waText = encodeURIComponent(
              `Hello DRA Pharmaceutical, I would like to inquire about ${product.name} (${product.composition}).`
            );

            return (
              <div
                key={product.id || product.slug}
                className="bg-white rounded-2xl border border-slate-200/90 shadow-2xs hover:shadow-md hover:border-slate-300 transition-all duration-200 flex flex-col justify-between overflow-hidden group"
              >
                {/* 1. TOP HALF: Medicine Photo Showcase */}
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

                {/* 2. BOTTOM HALF: Product Details & Actions */}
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

                  {/* Actions inside card */}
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
      )}
    </div>
  );
}

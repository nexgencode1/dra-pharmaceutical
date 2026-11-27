'use client';

import { useState, useMemo } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Search, Pill, MessageCircle, FileText, ArrowRight, Sparkles, Filter } from 'lucide-react';

export default function ProductsFilter({ products, whatsappNumber }) {
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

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
      {/* Search & Category Filter Controls */}
      <div className="bg-white p-4 sm:p-6 rounded-2xl border border-slate-200/90 shadow-sm flex flex-col md:flex-row items-center justify-between gap-4">
        {/* Search Bar */}
        <div className="relative w-full md:w-96">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by brand name or salt composition..."
            className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-600 focus:border-transparent bg-slate-50/50"
          />
        </div>

        {/* Category Pills */}
        <div className="flex items-center gap-1.5 overflow-x-auto w-full md:w-auto pb-1 sm:pb-0 scrollbar-none">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${
                selectedCategory === cat
                  ? 'bg-emerald-800 text-white shadow-sm'
                  : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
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
          <Pill className="w-12 h-12 text-slate-300 mx-auto mb-3" />
          <h3 className="text-base font-bold text-slate-800">No matching products found</h3>
          <p className="text-xs text-slate-500 mt-1">
            Try adjusting your search query or select "All" categories.
          </p>
          <button
            onClick={() => {
              setSearch('');
              setSelectedCategory('All');
            }}
            className="mt-4 px-4 py-2 rounded-lg bg-emerald-50 text-emerald-800 font-bold text-xs"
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
                className="bg-white rounded-3xl border border-emerald-100 shadow-sm hover:shadow-2xl transition-all duration-300 flex flex-col justify-between overflow-hidden group hover:-translate-y-1.5"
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
                        {product.shortDesc || 'Manufactured in compliance with pharmacopeial standards.'}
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
                      href={`https://wa.me/91${whatsappNumber}?text=${waText}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full flex items-center justify-center gap-2 bg-emerald-50 hover:bg-emerald-100 text-emerald-900 border border-emerald-300 text-xs font-bold py-2 px-4 rounded-xl transition-colors"
                    >
                      <MessageCircle className="w-3.5 h-3.5 text-[#25D366]" />
                      <span>WhatsApp Order Inquiry</span>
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

import Image from 'next/image';
import Link from 'next/link';
import {
  ShieldCheck,
  Award,
  Truck,
  HeartHandshake,
  CheckCircle2,
  ArrowRight,
  Phone,
  FileCheck,
  Building2,
  Sparkles,
} from 'lucide-react';
import HeroSlider from '../components/HeroSlider';
import HomeCards from '../components/HomeCards';
import FaqSection from '../components/FaqSection';
import { getDatabase } from '../lib/db';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

export default function HomePage() {
  const db = getDatabase();
  const company = db?.company || {};
  const heroSlides = db?.heroSlides || [];
  const products = db?.products || [];
  const faqs = db?.faqs || [];
  const headOffice = db?.headOffice || {};
  const manufacturing = db?.manufacturingUnit || {};
  const superStockist = db?.superStockist || {};
  const director = db?.executives?.director || {};
  const manager = db?.executives?.manager || {};

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: (faqs || []).map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };

  return (
    <div className="w-full bg-slate-50">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      {/* 1. Hero Slider (Clean, multiple slides, not too much text) */}
      <HeroSlider slides={heroSlides} />

      {/* 2. Key Pillars / Trust Indicators */}
      <section className="relative -mt-6 z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="bg-white rounded-2xl p-5 shadow-lg shadow-slate-200/50 border border-slate-100 flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-blue-50 text-blue-700 flex items-center justify-center shrink-0">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-slate-900">WHO-GMP Standard</h4>
              <p className="text-xs text-slate-500">Sterile, certified manufacturing protocols</p>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-5 shadow-lg shadow-slate-200/50 border border-slate-100 flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center shrink-0">
              <Award className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-slate-900">Doctor Approved</h4>
              <p className="text-xs text-slate-500">Therapeutically proven high-potency drugs</p>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-5 shadow-lg shadow-slate-200/50 border border-slate-100 flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-amber-50 text-amber-700 flex items-center justify-center shrink-0">
              <Truck className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-slate-900">Super Stockist</h4>
              <p className="text-xs text-slate-500">Sandra Pharma regional distribution network</p>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-5 shadow-lg shadow-slate-200/50 border border-slate-100 flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-rose-50 text-rose-700 flex items-center justify-center shrink-0">
              <HeartHandshake className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-slate-900">Doctor Partnership</h4>
              <p className="text-xs text-slate-500">Special gratitude: Thank You DOCTOR</p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Exactly 3 High-Impact Cards & Single Action Button */}
      <HomeCards products={products} whatsappNumber={headOffice.whatsapp} />

      {/* 4. Doctor Prescription & Stockist Verification Highlight */}
      <section className="py-16 bg-white border-y border-slate-200 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-br from-slate-900 via-blue-950 to-slate-900 rounded-3xl text-white p-8 sm:p-12 shadow-2xl relative overflow-hidden">
            {/* Background Accent Glows */}
            <div className="absolute top-0 right-0 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl pointer-events-none"></div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-7 space-y-6">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/20 border border-blue-400/30 text-xs font-semibold text-blue-300">
                  <FileCheck className="w-3.5 h-3.5 text-blue-300" />
                  <span>Clinical Prescription Recognition</span>
                </div>

                <h3 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-white leading-tight font-serif">
                  Thank You <span className="text-rose-400 font-sans">DOCTOR</span>
                </h3>

                <p className="text-sm sm:text-base text-slate-300 leading-relaxed font-light">
                  Prescribed by leading physicians and trusted across northern healthcare corridors. Every
                  strip of <strong className="text-white">Dranac-Forte TC</strong>, bottle of{' '}
                  <strong className="text-white">Lactaloss-DSF</strong>, and blister of{' '}
                  <strong className="text-white">D-P</strong> is formulated with analytical rigor at our
                  Zirakpur facility.
                </p>

                <div className="p-4 rounded-2xl bg-white/10 backdrop-blur-md border border-white/10 space-y-2">
                  <div className="flex items-center gap-2 text-amber-300 font-bold text-sm">
                    <Sparkles className="w-4 h-4" />
                    <span>Our Super Stockist: Sandra Pharma</span>
                  </div>
                  <p className="text-xs text-slate-300 leading-normal">
                    Ensuring immediate dispatch, cold-chain integrity where needed, and uninterrupted supply
                    for pharmacies, clinics, and tertiary care hospitals.
                  </p>
                </div>

                <div className="pt-2 flex flex-wrap gap-4">
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-2 bg-rose-600 hover:bg-rose-500 text-white font-bold text-xs sm:text-sm px-5 py-3 rounded-xl transition-all shadow-md shadow-rose-600/30"
                  >
                    <span>Connect with Stockist & Head Office</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                  <a
                    href={`tel:${headOffice.phone}`}
                    className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 text-white border border-white/20 font-semibold text-xs sm:text-sm px-5 py-3 rounded-xl backdrop-blur-md transition-all"
                  >
                    <Phone className="w-4 h-4 text-emerald-400" />
                    <span>Direct Helpline: {headOffice.phoneDisplay}</span>
                  </a>
                </div>
              </div>

              {/* Clinical Prescription Recognition & Super Stockist Showcase */}
              <div className="lg:col-span-5 flex justify-center">
                <div className="w-full max-w-md rounded-3xl bg-white shadow-2xl border border-white/20 p-6 sm:p-7 text-slate-900 relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-rose-500/10 via-blue-500/10 to-transparent rounded-bl-full pointer-events-none" />

                  {/* Header Badge */}
                  <div className="flex items-center justify-between border-b border-slate-100 pb-4 mb-5">
                    <div className="flex items-center gap-2.5">
                      <div className="w-10 h-10 rounded-xl bg-blue-900 flex items-center justify-center p-1.5 shadow-sm">
                        <Image
                          src="/icon.svg"
                          alt="DRA Logo"
                          width={32}
                          height={32}
                          className="object-contain"
                        />
                      </div>
                      <div>
                        <h4 className="text-sm font-black text-slate-900 tracking-tight">DRA PHARMACEUTICAL</h4>
                        <span className="text-[10px] font-bold text-rose-600 block uppercase">
                          A Division Starzac Formulation
                        </span>
                      </div>
                    </div>
                    <span className="text-[10px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200/80 px-2.5 py-1 rounded-full uppercase">
                      WHO-GMP Verified
                    </span>
                  </div>

                  {/* Rx Prescription Protocol */}
                  <div className="mb-4">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs font-bold text-blue-900 uppercase tracking-wider flex items-center gap-1.5">
                        <FileCheck className="w-4 h-4 text-rose-600" />
                        <span>Core Hero Formulations</span>
                      </span>
                      <span className="text-[11px] font-semibold text-slate-400">Schedule M Compliant</span>
                    </div>

                    <div className="space-y-2.5">
                      <div className="p-3 rounded-xl bg-slate-50 border border-slate-200/80 hover:border-blue-300 transition-colors">
                        <div className="flex items-center justify-between">
                          <strong className="text-xs font-extrabold text-blue-950">Dranac-Forte TC Tablets</strong>
                          <span className="text-[10px] bg-blue-100 text-blue-800 font-bold px-2 py-0.5 rounded">Orthopedic Rx</span>
                        </div>
                        <p className="text-[11px] text-slate-500 mt-0.5">
                          Trypsin Chymotrypsin 50000 AU + Paracetamol 325 mg + Aceclofenac 100 mg
                        </p>
                      </div>

                      <div className="p-3 rounded-xl bg-slate-50 border border-slate-200/80 hover:border-emerald-300 transition-colors">
                        <div className="flex items-center justify-between">
                          <strong className="text-xs font-extrabold text-emerald-950">Lactaloss-DSF Syrup</strong>
                          <span className="text-[10px] bg-emerald-100 text-emerald-800 font-bold px-2 py-0.5 rounded">Gastro Care</span>
                        </div>
                        <p className="text-[11px] text-slate-500 mt-0.5">
                          Lactulose 10gm Oral Solution USP (Sugar-Free formulation)
                        </p>
                      </div>

                      <div className="p-3 rounded-xl bg-slate-50 border border-slate-200/80 hover:border-rose-300 transition-colors">
                        <div className="flex items-center justify-between">
                          <strong className="text-xs font-extrabold text-rose-950">D-P Tablets</strong>
                          <span className="text-[10px] bg-rose-100 text-rose-800 font-bold px-2 py-0.5 rounded">Analgesic</span>
                        </div>
                        <p className="text-[11px] text-slate-500 mt-0.5">
                          Diclofenac Sodium 50 mg + Paracetamol 325 mg Blister Strips
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Super Stockist Dispatch Banner */}
                  <div className="p-3.5 rounded-2xl bg-gradient-to-r from-blue-900 to-indigo-950 text-white flex items-center justify-between gap-3">
                    <div>
                      <span className="text-[10px] font-bold text-amber-300 uppercase tracking-widest block">
                        Super Stockist Dispatch
                      </span>
                      <p className="text-xs font-extrabold text-white mt-0.5">
                        Sandra Pharma
                      </p>
                      <p className="text-[10px] text-blue-200">
                        Zirakpur (Punjab) • Kaushambi (U.P.) Express Corridor
                      </p>
                    </div>
                    <div className="w-9 h-9 rounded-xl bg-white/10 flex items-center justify-center shrink-0 border border-white/20">
                      <Sparkles className="w-4 h-4 text-amber-400" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Executive Leadership Preview */}
      <section className="py-16 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-bold text-blue-700 uppercase tracking-widest block mb-2">
              Visionary Governance
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
              Leadership Driving Quality Healthcare
            </h2>
            <p className="mt-2 text-xs sm:text-sm text-slate-600">
              Steered by veteran pharmaceutical leaders dedicated to formulation integrity and rapid distribution.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {/* Director Teaser */}
            <div className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-sm hover:shadow-md transition-all flex flex-col justify-between">
              <div>
                <span className="inline-block px-3 py-1 rounded-full bg-blue-50 text-blue-700 text-xs font-bold mb-3">
                  Company Director
                </span>
                <h3 className="text-xl font-bold text-slate-900">{director.name}</h3>
                <p className="text-xs text-slate-500 font-medium">{director.qualification}</p>
                <p className="mt-3 text-xs text-slate-600 leading-relaxed italic">
                  "{director.quote}"
                </p>
              </div>
              <div className="pt-4 mt-4 border-t border-slate-100 flex items-center justify-between">
                <span className="text-xs font-bold text-blue-900">{director.phoneDisplay}</span>
                <Link
                  href="/about"
                  className="text-xs font-bold text-blue-600 hover:text-blue-800 inline-flex items-center gap-1"
                >
                  <span>Full Profile</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>

            {/* Manager Teaser */}
            <div className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-sm hover:shadow-md transition-all flex flex-col justify-between">
              <div>
                <span className="inline-block px-3 py-1 rounded-full bg-slate-100 text-slate-700 text-xs font-bold mb-3">
                  General Manager
                </span>
                <h3 className="text-xl font-bold text-slate-900">{manager.name}</h3>
                <p className="text-xs text-slate-500 font-medium">{manager.qualification}</p>
                <p className="mt-3 text-xs text-slate-600 leading-relaxed italic">
                  "{manager.quote}"
                </p>
              </div>
              <div className="pt-4 mt-4 border-t border-slate-100 flex items-center justify-between">
                <span className="text-xs font-bold text-slate-800">{manager.phoneDisplay}</span>
                <Link
                  href="/about"
                  className="text-xs font-bold text-blue-600 hover:text-blue-800 inline-flex items-center gap-1"
                >
                  <span>Full Profile</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. FAQ Section */}
      <FaqSection faqs={faqs} whatsappNumber={headOffice.whatsapp} />
    </div>
  );
}

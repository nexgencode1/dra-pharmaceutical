import Image from 'next/image';
import Link from 'next/link';
import {
  ShieldCheck,
  Award,
  Truck,
  HeartHandshake,
  ArrowRight,
  Phone,
  FileText,
  ExternalLink,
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
    <div className="w-full bg-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      {/* 1. Hero Slider */}
      <HeroSlider slides={heroSlides} />

      {/* 2. Key Pillars / Trust Indicators (Anti-Slop Minimalist Monochrome Cards) */}
      <section className="relative -mt-6 z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="bg-white rounded-xl p-5 shadow-xs border border-slate-200/90 flex items-center gap-4">
            <div className="w-10 h-10 rounded-lg bg-slate-100 text-slate-800 flex items-center justify-center shrink-0">
              <ShieldCheck className="w-5 h-5 text-slate-700" />
            </div>
            <div>
              <h4 className="text-sm font-semibold text-slate-900">WHO-GMP Standard</h4>
              <p className="text-xs text-slate-500">Sterile, certified manufacturing</p>
            </div>
          </div>

          <div className="bg-white rounded-xl p-5 shadow-xs border border-slate-200/90 flex items-center gap-4">
            <div className="w-10 h-10 rounded-lg bg-slate-100 text-slate-800 flex items-center justify-center shrink-0">
              <Award className="w-5 h-5 text-slate-700" />
            </div>
            <div>
              <h4 className="text-sm font-semibold text-slate-900">Doctor Trusted</h4>
              <p className="text-xs text-slate-500">Therapeutically proven efficacy</p>
            </div>
          </div>

          <div className="bg-white rounded-xl p-5 shadow-xs border border-slate-200/90 flex items-center gap-4">
            <div className="w-10 h-10 rounded-lg bg-slate-100 text-slate-800 flex items-center justify-center shrink-0">
              <Truck className="w-5 h-5 text-slate-700" />
            </div>
            <div>
              <h4 className="text-sm font-semibold text-slate-900">Super Stockist</h4>
              <p className="text-xs text-slate-500">{superStockist.name || 'Sandra Pharma'} distribution</p>
            </div>
          </div>

          <div className="bg-white rounded-xl p-5 shadow-xs border border-slate-200/90 flex items-center gap-4">
            <div className="w-10 h-10 rounded-lg bg-slate-100 text-slate-800 flex items-center justify-center shrink-0">
              <HeartHandshake className="w-5 h-5 text-slate-700" />
            </div>
            <div>
              <h4 className="text-sm font-semibold text-slate-900">Physician Gratitude</h4>
              <p className="text-xs text-slate-500">Dedicated: Thank You DOCTOR</p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Featured Product Cards (Clean, 50% image, 50% info, No AI-slop colors) */}
      <HomeCards products={products} whatsappNumber={headOffice.whatsapp} />

      {/* 4. Doctor Prescription & Super Stockist Spotlight (Clean Editorial Layout) */}
      <section className="py-20 bg-[#FAF9F6] border-b border-slate-200/80 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left Content */}
            <div className="lg:col-span-6 space-y-6">
              <span className="text-xs font-semibold text-slate-500 uppercase tracking-widest block">
                Clinical Prescription Recognition
              </span>

              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-slate-900 leading-tight">
                Dedicated to Prescribing Physicians: <br />
                <span className="text-slate-800 font-serif italic">Thank You DOCTOR</span>
              </h2>

              <p className="text-sm sm:text-base text-slate-600 leading-relaxed font-normal">
                Prescribed by leading physicians and trusted across northern healthcare corridors. Every
                batch of our certified tablets, oral solutions, and therapeutic powders is manufactured
                with strict analytical rigor conforming to national pharmacopeial benchmarks at our Zirakpur facility.
              </p>

              {/* Super Stockist Partner Note */}
              <div className="p-5 rounded-xl bg-white border border-slate-200 shadow-2xs space-y-1.5">
                <div className="text-xs font-semibold uppercase tracking-wider text-slate-900">
                  Authorised Super Stockist: {superStockist.name || 'Sandra Pharma'}
                </div>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Managing seamless inventory allocation, prompt dispatch, and cold-chain integrity across hospitals, pharmacies, and regional medical distributors.
                </p>
              </div>

              {/* Action Buttons */}
              <div className="pt-2 flex flex-wrap gap-3">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 bg-slate-900 hover:bg-slate-800 text-white font-medium text-xs sm:text-sm px-5 py-2.5 rounded-lg transition-colors shadow-2xs"
                >
                  <span>Connect with Head Office</span>
                  <ArrowRight className="w-4 h-4 text-slate-300" />
                </Link>

                <a
                  href={`tel:${headOffice.phone}`}
                  className="inline-flex items-center gap-2 bg-white hover:bg-slate-50 text-slate-800 border border-slate-200 font-medium text-xs sm:text-sm px-5 py-2.5 rounded-lg transition-colors"
                >
                  <Phone className="w-4 h-4 text-slate-500" />
                  <span>Helpline: {headOffice.phoneDisplay}</span>
                </a>
              </div>
            </div>

            {/* Right: Authentic Doctor Prescription Pad & Product Range Brochure */}
            <div className="lg:col-span-6 flex justify-center">
              <div className="w-full max-w-lg rounded-2xl bg-white shadow-xs border border-slate-200 p-4 sm:p-5 group">
                <div className="relative w-full h-[360px] sm:h-[420px] rounded-xl overflow-hidden bg-slate-50 border border-slate-100 flex items-center justify-center">
                  <Image
                    src="https://res.cloudinary.com/jgefnsxm/image/upload/v1796051240/dra-pharma/brochure/dra-brochure.jpg"
                    alt="DRA Pharmaceutical Official Product Range & Doctor Prescription Pad"
                    fill
                    className="object-contain p-2 group-hover:scale-101 transition-transform duration-300"
                    sizes="(max-width: 1024px) 100vw, 50vw"
                  />
                </div>
                <div className="mt-3 flex items-center justify-between text-xs text-slate-500 px-1">
                  <span className="font-medium text-slate-700">Official Product Range & Prescription Pad</span>
                  <a
                    href="https://res.cloudinary.com/jgefnsxm/image/upload/v1796051240/dra-pharma/brochure/dra-brochure.jpg"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-slate-800 hover:text-slate-950 font-medium"
                  >
                    <span>View Full Size</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Executive Leadership Preview (Minimalist Editorial Cards) */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="text-xs font-semibold text-slate-500 uppercase tracking-widest block mb-2">
              Corporate Governance
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
              Leadership Committed to Patient Well-Being
            </h2>
            <p className="mt-2 text-xs sm:text-sm text-slate-600">
              Steered by veteran pharmaceutical leaders dedicated to formulation integrity and rapid distribution.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {/* Director Card */}
            <div className="bg-[#FAF9F6] rounded-2xl p-6 sm:p-8 border border-slate-200/90 shadow-2xs flex flex-col justify-between">
              <div>
                <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider block mb-2">
                  Company Director
                </span>
                <h3 className="text-xl font-bold text-slate-900">{director.name}</h3>
                <p className="text-xs text-slate-500 font-medium mt-0.5">{director.qualification}</p>
                <p className="mt-4 text-xs text-slate-600 leading-relaxed font-normal">
                  &ldquo;{director.quote}&rdquo;
                </p>
              </div>
              <div className="pt-4 mt-6 border-t border-slate-200/70 flex items-center justify-between">
                <span className="text-xs font-medium text-slate-700">{director.phoneDisplay}</span>
                <Link
                  href="/about"
                  className="text-xs font-semibold text-slate-900 hover:text-slate-700 inline-flex items-center gap-1"
                >
                  <span>Full Profile</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>

            {/* General Manager Card */}
            <div className="bg-[#FAF9F6] rounded-2xl p-6 sm:p-8 border border-slate-200/90 shadow-2xs flex flex-col justify-between">
              <div>
                <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider block mb-2">
                  General Manager
                </span>
                <h3 className="text-xl font-bold text-slate-900">{manager.name}</h3>
                <p className="text-xs text-slate-500 font-medium mt-0.5">{manager.qualification}</p>
                <p className="mt-4 text-xs text-slate-600 leading-relaxed font-normal">
                  &ldquo;{manager.quote}&rdquo;
                </p>
              </div>
              <div className="pt-4 mt-6 border-t border-slate-200/70 flex items-center justify-between">
                <span className="text-xs font-medium text-slate-700">{manager.phoneDisplay}</span>
                <Link
                  href="/about"
                  className="text-xs font-semibold text-slate-900 hover:text-slate-700 inline-flex items-center gap-1"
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

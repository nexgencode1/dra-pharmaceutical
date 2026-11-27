import Image from 'next/image';
import Link from 'next/link';
import {
  Phone,
  MessageCircle,
  Building,
  Award,
  ShieldCheck,
  CheckCircle2,
  Sparkles,
  ArrowRight,
  Factory,
  Mail,
  UserCheck,
} from 'lucide-react';
import { getDatabase } from '../../lib/db';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

export const metadata = {
  title: 'About Us & Leadership | DRA PHARMACEUTICAL',
  description:
    'Learn about DRA PHARMACEUTICAL (A Division Starzac Formulation), Director Sharvan Singh, General Manager Kuvar Singh, Zirakpur manufacturing excellence, and Super Stockist Sandra Pharma.',
  alternates: {
    canonical: '/about',
  },
  openGraph: {
    title: 'About DRA PHARMACEUTICAL & Leadership',
    description:
      'Learn about DRA PHARMACEUTICAL, Director Sharvan Singh, General Manager Kuvar Singh, and WHO-GMP manufacturing.',
    images: [{ url: '/images/dra-logo.svg', alt: 'DRA Pharmaceutical Leadership' }],
  },
};

export default function AboutPage() {
  const db = getDatabase();
  const company = db?.company || {};
  const director = db?.executives?.director || {
    name: 'Sharvan Singh',
    role: 'Director',
    phone: '9452576367',
    phoneDisplay: '+91 94525 76367',
  };
  const manager = db?.executives?.manager || {
    name: 'Kuvar Singh',
    role: 'General Manager',
    phone: '8400204550',
    phoneDisplay: '+91 84002 04550',
  };
  const headOffice = db?.headOffice || {};
  const manufacturing = db?.manufacturingUnit || {};
  const superStockist = db?.superStockist || {};
  const baseUrl = db?.seoSettings?.canonicalUrl || 'https://drapharmaceutical.com';

  const aboutSchema = {
    '@context': 'https://schema.org',
    '@type': 'AboutPage',
    name: 'About DRA PHARMACEUTICAL',
    url: `${baseUrl}/about`,
    mainEntity: {
      '@type': 'Corporation',
      name: 'DRA PHARMACEUTICAL',
      alternateName: 'A Division Starzac Formulation',
      founder: {
        '@type': 'Person',
        name: director.name,
        jobTitle: 'Director',
      },
      employee: {
        '@type': 'Person',
        name: manager.name,
        jobTitle: 'General Manager',
      },
    },
  };

  return (
    <div className="w-full bg-slate-50 py-12 sm:py-16">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(aboutSchema) }}
      />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {/* Page Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-100 text-emerald-950 text-xs font-bold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5 text-emerald-700" />
            <span>Corporate Profile & Governance</span>
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 tracking-tight">
            About DRA PHARMACEUTICAL
          </h1>
          <p className="text-base sm:text-lg text-slate-600 leading-relaxed font-light">
            Operating as a premier division of <strong className="text-slate-900">Starzac Formulation</strong>,
            DRA PHARMACEUTICAL is dedicated to delivering certified, therapeutic pharmaceutical formulations
            grounded in clinical research, doctor trust, and patient well-being.
          </p>
        </div>

        {/* Corporate Overview Card */}
        <div className="bg-white rounded-3xl p-8 sm:p-12 border border-slate-200/90 shadow-sm relative overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8 space-y-4">
              <span className="text-xs font-extrabold text-emerald-700 uppercase tracking-widest block">
                Quality & Pharmacopeial Benchmarks
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-slate-900">
                Pioneering Precision Formulations with Uncompromising Quality
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed">
                Founded on principles of scientific precision and patient safety, DRA PHARMACEUTICAL manufactures
                formulations designed for maximum bioavailability and therapeutic relief. Our product portfolio—including
                the widely prescribed <strong className="text-emerald-900">Dranac-Forte TC</strong>,{' '}
                <strong className="text-emerald-900">Lactaloss-DSF</strong>, and{' '}
                <strong className="text-emerald-900">D-P</strong>—adheres strictly to WHO-GMP standards and schedule M
                guidelines.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 text-xs">
                <div className="flex items-center gap-2 text-slate-700 font-medium">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>WHO-GMP sterile production protocols</span>
                </div>
                <div className="flex items-center gap-2 text-slate-700 font-medium">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>High-performance liquid chromatography (HPLC) tested</span>
                </div>
                <div className="flex items-center gap-2 text-slate-700 font-medium">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>Doctor-trusted across medical institutions</span>
                </div>
                <div className="flex items-center gap-2 text-slate-700 font-medium">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>Streamlined distribution by Super Stockist Sandra Pharma</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-4 bg-slate-50 p-6 rounded-2xl border border-slate-200 space-y-4 text-center">
              <div className="w-16 h-16 mx-auto rounded-full bg-emerald-900 text-white flex items-center justify-center shadow-md">
                <Award className="w-8 h-8 text-amber-400" />
              </div>
              <div>
                <h3 className="text-base font-bold text-slate-900">Super Stockist Partner</h3>
                <p className="text-xs text-rose-600 font-bold uppercase mt-0.5">Sandra Pharma</p>
                <p className="text-xs text-slate-500 mt-2">
                  Facilitating primary stock movement and cold-chain compliance across regional pharmacy networks.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* =========================================================================
            EXECUTIVE PROFILES: FULL-WIDTH OPPOSITE CARDS (DIRECTOR & MANAGER)
            User requirement:
            "about me manager aur dir ka box chahiye image upload kre to dikhe na kre to bhi acha dikhe kharab na lage kuch aisa full width me rahega card dono ka opposite me like agar ek ki photo left me hai 2nd wale ki right me rahegi.."
            ========================================================================= */}
        <div className="space-y-8">
          <div className="text-center max-w-2xl mx-auto">
            <span className="text-xs font-bold text-emerald-700 uppercase tracking-widest block mb-1">
              Executive Board
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
              Meet Our Executive Leadership
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 mt-2">
              Driven by experience, clinical governance, and passion for healthcare accessibility.
            </p>
          </div>

          {/* CARD 1: DIRECTOR (SHARVAN SINGH)
              Layout: Photo/Avatar on LEFT, Details on RIGHT */}
          <div className="w-full bg-white rounded-3xl border border-slate-200/90 shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden">
            <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
              {/* Left Column: Photo OR Sophisticated Monogram Badge Fallback */}
              <div className="lg:col-span-4 bg-gradient-to-br from-slate-950 via-emerald-950 to-slate-900 p-8 sm:p-10 flex flex-col items-center justify-center text-center text-white relative min-h-[300px]">
                {/* Decorative background glow */}
                <div className="absolute inset-0 bg-emerald-600/10 blur-2xl pointer-events-none"></div>

                {director.image ? (
                  /* If image is uploaded: Display crisp image with elegant frame */
                  <div className="relative w-44 h-44 sm:w-48 sm:h-48 rounded-2xl overflow-hidden border-4 border-white/20 shadow-2xl mb-4 group">
                    <Image
                      src={director.image}
                      alt={director.name}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                ) : (
                  /* If NO image uploaded: Gorgeous executive monogram avatar that looks intentional & prestigious */
                  <div className="relative mb-5">
                    <div className="w-36 h-36 sm:w-40 sm:h-40 rounded-full bg-gradient-to-tr from-emerald-700 via-teal-600 to-rose-600 p-1 shadow-2xl flex items-center justify-center">
                      <div className="w-full h-full rounded-full bg-slate-900 flex flex-col items-center justify-center border-2 border-white/30">
                        <span className="text-4xl sm:text-5xl font-black text-white tracking-widest font-serif">
                          SS
                        </span>
                        <span className="text-[10px] uppercase font-bold text-emerald-300 tracking-wider mt-1">
                          Director
                        </span>
                      </div>
                    </div>
                    {/* Verified badge */}
                    <div className="absolute bottom-1 right-2 bg-rose-600 text-white p-2 rounded-full shadow-lg border-2 border-slate-900">
                      <ShieldCheck className="w-4 h-4" />
                    </div>
                  </div>
                )}

                <div className="relative z-10">
                  <span className="inline-block px-3 py-1 rounded-full bg-rose-600/30 border border-rose-500/40 text-rose-300 text-[11px] font-bold uppercase tracking-wider mb-2">
                    Director of Formulations
                  </span>
                  <h3 className="text-xl sm:text-2xl font-black tracking-tight text-white">
                    {director.name}
                  </h3>
                  <p className="text-xs text-slate-300 mt-1 font-medium">{director.qualification}</p>
                </div>
              </div>

              {/* Right Column: Executive Information & Contact */}
              <div className="lg:col-span-8 p-6 sm:p-10 flex flex-col justify-between space-y-6">
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
                    <div>
                      <span className="text-xs font-extrabold text-emerald-700 uppercase tracking-widest block">
                        Executive Profile
                      </span>
                      <h4 className="text-xl sm:text-2xl font-black text-slate-900">
                        {director.name}
                      </h4>
                    </div>
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 text-xs font-bold border border-emerald-200">
                      <UserCheck className="w-3.5 h-3.5" />
                      <span>Authorized Signatory</span>
                    </span>
                  </div>

                  {/* Director Quote */}
                  <blockquote className="p-4 rounded-2xl bg-emerald-50/60 border-l-4 border-emerald-600 text-xs sm:text-sm text-slate-700 italic leading-relaxed">
                    "{director.quote}"
                  </blockquote>

                  {/* Director Full Message */}
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {director.message ||
                      'Leading DRA Pharmaceutical with a steadfast commitment to delivering WHO-GMP certified, high-efficacy pharmaceutical formulations. Under his leadership, DRA Pharmaceutical continues to expand its reach and bring accessible, high-grade therapeutic remedies to healthcare providers and patients across India.'}
                  </p>

                  <div className="flex items-center gap-2 text-xs font-medium text-slate-500">
                    <Award className="w-4 h-4 text-amber-500" />
                    <span>{director.experience}</span>
                  </div>
                </div>

                {/* Direct Action Buttons for Director */}
                <div className="pt-4 border-t border-slate-100 flex flex-wrap items-center gap-3">
                  <a
                    href={`tel:${director.phone}`}
                    className="inline-flex items-center gap-2 bg-emerald-800 hover:bg-emerald-700 text-white text-xs sm:text-sm font-bold px-5 py-2.5 rounded-xl shadow-sm transition-all"
                  >
                    <Phone className="w-4 h-4 text-emerald-300" />
                    <span>Call Director: {director.phoneDisplay}</span>
                  </a>

                  <a
                    href={`https://wa.me/91${director.phone}?text=Hello%20Director%20Sharvan%20Singh,%20I%20am%20reaching%20out%20regarding%20DRA%20Pharmaceutical.`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white text-xs sm:text-sm font-bold px-5 py-2.5 rounded-xl shadow-sm transition-all"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>WhatsApp Director</span>
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* CARD 2: MANAGER (KUVAR SINGH)
              Layout: Details on LEFT, Photo/Avatar on RIGHT (Opposite layout as instructed) */}
          <div className="w-full bg-white rounded-3xl border border-slate-200/90 shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden">
            <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
              {/* Left Column on Desktop: Executive Information & Contact */}
              <div className="lg:col-span-8 order-2 lg:order-1 p-6 sm:p-10 flex flex-col justify-between space-y-6">
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
                    <div>
                      <span className="text-xs font-extrabold text-emerald-700 uppercase tracking-widest block">
                        Operations & Supply Leadership
                      </span>
                      <h4 className="text-xl sm:text-2xl font-black text-slate-900">
                        {manager.name}
                      </h4>
                    </div>
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 text-xs font-bold border border-emerald-200">
                      <Factory className="w-3.5 h-3.5" />
                      <span>Plant & Logistics Head</span>
                    </span>
                  </div>

                  {/* Manager Quote */}
                  <blockquote className="p-4 rounded-2xl bg-slate-50 border-l-4 border-slate-700 text-xs sm:text-sm text-slate-700 italic leading-relaxed">
                    "{manager.quote}"
                  </blockquote>

                  {/* Manager Full Message */}
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {manager.message ||
                      'Spearheading clinical supply chain integrity, quality audits, timely dispatch, and responsive distributor relations. Kuvar Singh ensures seamless end-to-end operations between our Zirakpur manufacturing hub, regional super stockists, and doctors clinics.'}
                  </p>

                  <div className="flex items-center gap-2 text-xs font-medium text-slate-500">
                    <Award className="w-4 h-4 text-blue-500" />
                    <span>{manager.experience}</span>
                  </div>
                </div>

                {/* Direct Action Buttons for Manager */}
                <div className="pt-4 border-t border-slate-100 flex flex-wrap items-center gap-3">
                  <a
                    href={`tel:${manager.phone}`}
                    className="inline-flex items-center gap-2 bg-slate-900 hover:bg-slate-800 text-white text-xs sm:text-sm font-bold px-5 py-2.5 rounded-xl shadow-sm transition-all"
                  >
                    <Phone className="w-4 h-4 text-emerald-400" />
                    <span>Call Manager: {manager.phoneDisplay}</span>
                  </a>

                  <a
                    href={`https://wa.me/91${manager.phone}?text=Hello%20Manager%20Kuvar%20Singh,%20I%20am%20reaching%20out%20regarding%20DRA%20Pharmaceutical%20orders/supply.`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white text-xs sm:text-sm font-bold px-5 py-2.5 rounded-xl shadow-sm transition-all"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>WhatsApp Manager</span>
                  </a>
                </div>
              </div>

              {/* Right Column on Desktop: Photo OR Sophisticated Monogram Badge Fallback */}
              <div className="lg:col-span-4 order-1 lg:order-2 bg-gradient-to-bl from-slate-900 via-slate-950 to-emerald-950 p-8 sm:p-10 flex flex-col items-center justify-center text-center text-white relative min-h-[300px]">
                {/* Decorative background glow */}
                <div className="absolute inset-0 bg-emerald-500/10 blur-2xl pointer-events-none"></div>

                {manager.image ? (
                  /* If image is uploaded: Display crisp image with elegant frame */
                  <div className="relative w-44 h-44 sm:w-48 sm:h-48 rounded-2xl overflow-hidden border-4 border-white/20 shadow-2xl mb-4 group">
                    <Image
                      src={manager.image}
                      alt={manager.name}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                ) : (
                  /* If NO image uploaded: Gorgeous executive monogram avatar that looks intentional & prestigious */
                  <div className="relative mb-5">
                    <div className="w-36 h-36 sm:w-40 sm:h-40 rounded-full bg-gradient-to-tr from-slate-700 via-emerald-600 to-teal-500 p-1 shadow-2xl flex items-center justify-center">
                      <div className="w-full h-full rounded-full bg-slate-900 flex flex-col items-center justify-center border-2 border-white/30">
                        <span className="text-4xl sm:text-5xl font-black text-white tracking-widest font-serif">
                          KS
                        </span>
                        <span className="text-[10px] uppercase font-bold text-slate-300 tracking-wider mt-1">
                          General Manager
                        </span>
                      </div>
                    </div>
                    {/* Operations badge */}
                    <div className="absolute bottom-1 right-2 bg-emerald-600 text-white p-2 rounded-full shadow-lg border-2 border-slate-900">
                      <Factory className="w-4 h-4" />
                    </div>
                  </div>
                )}

                <div className="relative z-10">
                  <span className="inline-block px-3 py-1 rounded-full bg-emerald-600/30 border border-emerald-500/40 text-emerald-300 text-[11px] font-bold uppercase tracking-wider mb-2">
                    Supply Chain & Operations
                  </span>
                  <h3 className="text-xl sm:text-2xl font-black tracking-tight text-white">
                    {manager.name}
                  </h3>
                  <p className="text-xs text-slate-300 mt-1 font-medium">{manager.qualification}</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Manufacturing & Infrastructure Section */}
        <div className="bg-slate-900 rounded-3xl text-white p-8 sm:p-12 relative overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            <div className="space-y-4">
              <span className="text-xs font-bold text-rose-400 uppercase tracking-widest block">
                Zirakpur Manufacturing Hub
              </span>
              <h3 className="text-2xl sm:text-3xl font-extrabold text-white">
                World-Class Analytical Testing & Formulation Facilities
              </h3>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                Located at Wadhawa Nagar, SCF-2 First Floor, Near Hotel Sangam, Dhakoli, Zirakpur, SAS Nagar,
                Punjab - 140603, our production center complies with cGMP norms, equipped with high-efficiency
                blistering lines, liquid filling bays, and microbiological assay labs.
              </p>
              <div className="pt-2 flex items-center gap-3">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 bg-emerald-600 hover:bg-emerald-500 text-white text-xs sm:text-sm font-bold px-5 py-2.5 rounded-xl transition-colors"
                >
                  <span>Inquire Facility & Products</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/10 space-y-4">
              <h4 className="text-base font-bold text-white border-b border-white/10 pb-2">
                Operational Highlights
              </h4>
              <ul className="space-y-3 text-xs text-slate-300">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span>Fully automated Alu-Alu and PVC blister packaging machinery.</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span>Stringent batch stability analysis at ambient and accelerated temperatures.</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span>Super Stockist Sandra Pharma dispatch linkage for next-day replenishment.</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

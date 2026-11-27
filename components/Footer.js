import Link from 'next/link';
import Image from 'next/image';
import { MapPin, Phone, Mail, Award, CheckCircle2, Shield, HeartHandshake, ExternalLink, Lock } from 'lucide-react';

export default function Footer({ initialData }) {
  const company = initialData?.company || {};
  const logoSrc = company.logo || '/images/dra-logo-white.svg';

  const headOffice = initialData?.headOffice || {
    address: 'Ashok Nagar, Manjhanpur, Kaushambi, Uttar Pradesh - 212207',
    landmark: 'In front of Naveen Mandi, Ashok Nagar',
    phone: '8858576367',
    phoneDisplay: '+91 88585 76367',
    email: 'contact@drapharmaceutical.com',
  };

  const manufacturing = initialData?.manufacturingUnit || {
    address: 'Wadhawa Nagar, SCF-2 First Floor, Near Hotel Sangam, Dhakoli, Zirakpur, SAS Nagar, Punjab - 140603',
    phone: '9452576367',
    phoneDisplay: '+91 94525 76367',
    accreditation: 'ISO 9001:2015 & WHO-GMP Certified Unit',
  };

  const director = initialData?.executives?.director || {
    name: 'Sharvan Singh',
    phone: '9452576367',
    phoneDisplay: '+91 94525 76367',
  };

  const manager = initialData?.executives?.manager || {
    name: 'Kuvar Singh',
    phone: '8400204550',
    phoneDisplay: '+91 84002 04550',
  };

  const superStockist = initialData?.superStockist || {
    name: 'Sandra Pharma',
    role: 'Our Super Stockist',
  };

  const products = initialData?.products || [];

  return (
    <footer className="bg-slate-950 text-slate-300 border-t border-slate-800 mt-auto">
      {/* Super Stockist & Doctor Dedication Banner */}
      <div className="bg-gradient-to-r from-emerald-950 via-slate-900 to-rose-950 border-b border-slate-800 py-6 px-4">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4 text-center md:text-left">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-full bg-rose-600/20 border border-rose-500/40 flex items-center justify-center text-rose-400 shrink-0">
              <HeartHandshake className="w-6 h-6" />
            </div>
            <div>
              <p className="text-xl sm:text-2xl font-black tracking-wide text-white font-serif">
                Thank You <span className="text-rose-400 font-sans tracking-normal">DOCTOR 🩺</span>
              </p>
              <p className="text-xs text-slate-300">
                Dedicated to prescribing physicians bringing authentic, high-potency clinical therapeutics to patients.
              </p>
            </div>
          </div>
          <div className="bg-white/10 backdrop-blur-md rounded-2xl p-3.5 sm:px-6 border border-white/15 flex items-center gap-3">
            <Award className="w-6 h-6 text-amber-400 shrink-0" />
            <div className="text-left">
              <span className="text-[10px] uppercase tracking-wider text-slate-300 font-bold block">
                Authorized Prime Partner
              </span>
              <p className="text-sm sm:text-base font-bold text-white">
                Our Super Stockist: <span className="text-amber-300">{superStockist.name}</span>
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer Links & Information Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand Info */}
          <div className="space-y-4">
            <Link href="/" className="flex items-center gap-3 group">
              <div className="w-14 h-14 rounded-2xl overflow-hidden border border-slate-700 bg-white flex items-center justify-center shrink-0 p-1.5 shadow-md">
                <Image
                  src="/icon.svg"
                  alt="DP Monogram Logo"
                  width={52}
                  height={52}
                  className="object-contain group-hover:scale-105 transition-transform"
                />
              </div>
              <div>
                <h3 className="text-base sm:text-lg font-black text-white tracking-tight">DRA PHARMACEUTICAL</h3>
                <span className="text-[11px] font-bold text-rose-400 block uppercase tracking-wider">
                  (A Division Starzac Formulation)
                </span>
              </div>
            </Link>
            <p className="text-xs text-slate-400 leading-relaxed">
              Committed to manufacturing superior pharmaceutical formulations adhering to strict WHO-GMP
              and international quality benchmarks.
            </p>
            <div className="pt-1 space-y-1.5">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-900 border border-slate-800 text-[11px] text-emerald-400 font-medium">
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>WHO-GMP Compliant & Quality Verified</span>
              </div>
              <div className="text-[11px] text-slate-500 block">
                Geo-Presence: Kaushambi (U.P.) & Zirakpur (Punjab)
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-3">
            <h4 className="text-sm font-bold uppercase tracking-wider text-white border-b border-slate-800 pb-2">
              Navigation
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <Link href="/" className="hover:text-emerald-400 transition-colors">Home Page</Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-emerald-400 transition-colors">About Company & Executive Leadership</Link>
              </li>
              <li>
                <Link href="/products" className="hover:text-emerald-400 transition-colors">All Pharmaceutical Products</Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-emerald-400 transition-colors">Contact Us & Head Office</Link>
              </li>
              <li className="pt-2">
                <Link
                  href="/admin"
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 hover:border-emerald-500 hover:bg-emerald-950/40 text-emerald-400 hover:text-white transition-all text-xs font-bold shadow-xs"
                >
                  <Lock className="w-3.5 h-3.5 text-emerald-400" />
                  <span>Admin Control Portal</span>
                  <ExternalLink className="w-3 h-3 text-slate-500 ml-1" />
                </Link>
              </li>
            </ul>
          </div>

          {/* Head Office Address */}
          <div className="space-y-3">
            <h4 className="text-sm font-bold uppercase tracking-wider text-white border-b border-slate-800 pb-2">
              Head Office (Kaushambi)
            </h4>
            <div className="space-y-2.5 text-xs text-slate-300">
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
                <span>{headOffice.address}</span>
              </div>
              <div className="text-[11px] bg-slate-900 p-2.5 rounded-xl border border-slate-800 text-slate-300">
                <strong className="text-amber-400 block mb-0.5">Prime Landmark:</strong>
                {headOffice.landmark}
              </div>
              <div className="flex items-center gap-2 pt-1">
                <Phone className="w-4 h-4 text-emerald-400 shrink-0" />
                <a href={`tel:${headOffice.phone}`} className="hover:text-emerald-400 transition-colors font-semibold">
                  {headOffice.phoneDisplay} (Inquiry / WhatsApp)
                </a>
              </div>
            </div>
          </div>

          {/* Manufacturing & Leadership */}
          <div className="space-y-3">
            <h4 className="text-sm font-bold uppercase tracking-wider text-white border-b border-slate-800 pb-2">
              Manufacturing & Contacts
            </h4>
            <div className="space-y-2.5 text-xs text-slate-300">
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" />
                <div>
                  <strong className="text-white block">Manufacturing Facility (Zirakpur):</strong>
                  <span>{manufacturing.address}</span>
                </div>
              </div>
              <div className="border-t border-slate-800/80 pt-2 space-y-1.5 text-[11px]">
                <div className="flex items-center justify-between">
                  <span className="text-slate-400">Director: <strong className="text-white">{director.name}</strong></span>
                  <a href={`tel:${director.phone}`} className="text-blue-400 hover:underline">{director.phoneDisplay}</a>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-slate-400">General Manager: <strong className="text-white">{manager.name}</strong></span>
                  <a href={`tel:${manager.phone}`} className="text-blue-400 hover:underline">{manager.phoneDisplay}</a>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Regulatory Disclaimer */}
        <div className="mt-10 pt-6 border-t border-slate-900 text-[11px] text-slate-500 leading-relaxed">
          <p>
            * Regulatory Notice: Formulations listed herein (Dranac-Forte TC, Lactaloss-DSF, D-P) are pharmaceutical products manufactured under Drug License and Schedule M guidelines. They are intended for prescription by registered medical practitioners and distribution through authorized stockists and licensed pharmacies.
          </p>
        </div>

        {/* Bottom Bar with Developer Credit & Regulatory Info */}
        <div className="mt-6 pt-6 border-t border-slate-800/80 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <p>
            © {new Date().getFullYear()} <strong className="text-slate-200">DRA PHARMACEUTICAL</strong> (A Division Starzac Formulation). All rights reserved.
          </p>

          <div className="flex items-center gap-1.5 text-slate-400 text-xs">
            <span>Developed by</span>
            <a
              href="https://nexgencode.in/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-emerald-400 hover:text-emerald-300 font-bold underline decoration-emerald-500/50 hover:decoration-emerald-400 transition-colors inline-flex items-center gap-1"
            >
              <span>NexGenCode</span>
              <ExternalLink className="w-3 h-3" />
            </a>
          </div>

          <div className="flex items-center gap-3 text-[11px] flex-wrap justify-center text-slate-400">
            <span>Super Stockist: <strong className="text-slate-200">{superStockist.name}</strong></span>
            <span>•</span>
            <span>Kaushambi (U.P.)</span>
            <span>•</span>
            <span>Zirakpur (Punjab)</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

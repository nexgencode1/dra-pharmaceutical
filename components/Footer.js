import Link from 'next/link';
import Image from 'next/image';
import { MapPin, Phone, Award, HeartHandshake, ExternalLink, Lock } from 'lucide-react';

export default function Footer({ initialData }) {
  const company = initialData?.company || {};
  const logoSrc = company.logo || 'https://res.cloudinary.com/jgefnsxm/image/upload/v1796051237/dra-pharma/brand/dp-logo.jpg';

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

  return (
    <footer className="bg-slate-950 text-slate-300 border-t border-slate-800 mt-auto">
      {/* Super Stockist & Doctor Dedication Banner (Clean Monochromatic Corporate Slate) */}
      <div className="bg-slate-900 border-b border-slate-800 py-6 px-4">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4 text-center md:text-left">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-slate-800 border border-slate-700 flex items-center justify-center text-slate-300 shrink-0">
              <HeartHandshake className="w-5 h-5 text-slate-300" />
            </div>
            <div>
              <p className="text-base sm:text-lg font-bold tracking-tight text-white font-serif">
                Thank You <span className="text-slate-200 font-sans tracking-normal">DOCTOR</span>
              </p>
              <p className="text-xs text-slate-400">
                Dedicated to prescribing physicians bringing authentic, high-potency clinical therapeutics to patients.
              </p>
            </div>
          </div>
          <div className="bg-slate-800/80 rounded-xl p-3 sm:px-5 border border-slate-700/80 flex items-center gap-3">
            <Award className="w-5 h-5 text-slate-300 shrink-0" />
            <div className="text-left">
              <span className="text-[10px] uppercase tracking-wider text-slate-400 font-semibold block">
                Authorized Super Stockist
              </span>
              <p className="text-sm font-semibold text-white">
                {superStockist.name}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer Links & Information Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
          {/* Brand Info with Large 500x500 Logo Showcase */}
          <div className="lg:col-span-4 space-y-4">
            <Link href="/" className="block group">
              <div className="w-48 h-48 sm:w-60 sm:h-60 rounded-3xl overflow-hidden border border-slate-700 bg-white flex items-center justify-center p-3 shadow-2xl group-hover:border-slate-500 transition-all mb-4">
                <Image
                  src={logoSrc}
                  alt="DRA Pharmaceutical DP Logo"
                  width={500}
                  height={500}
                  className="w-full h-full object-contain scale-115"
                  priority
                />
              </div>
              <div>
                <h3 className="text-lg sm:text-xl font-bold text-white tracking-tight">DRA PHARMACEUTICAL</h3>
                <span className="text-xs font-semibold text-slate-400 block uppercase tracking-wider mt-1">
                  (A Division Starzac Formulation)
                </span>
              </div>
            </Link>
            <p className="text-xs text-slate-400 leading-relaxed font-normal max-w-sm">
              Committed to manufacturing superior pharmaceutical formulations adhering to strict WHO-GMP
              and international quality benchmarks.
            </p>
            <div className="pt-1 text-[11px] text-slate-400">
              WHO-GMP Compliant • Kaushambi (U.P.) & Zirakpur (Punjab)
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-200 border-b border-slate-800 pb-2">
              Navigation
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <Link href="/" className="hover:text-white transition-colors">Home Page</Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-white transition-colors">About Us & Governance</Link>
              </li>
              <li>
                <Link href="/products" className="hover:text-white transition-colors">Pharmaceutical Products</Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-white transition-colors">Contact & Facilities</Link>
              </li>
              <li className="pt-2">
                <Link
                  href="/admin"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-800 hover:border-slate-700 text-slate-400 hover:text-white transition-colors text-xs font-medium"
                >
                  <Lock className="w-3 h-3 text-slate-400" />
                  <span>Admin Portal</span>
                </Link>
              </li>
            </ul>
          </div>

          {/* Head Office Address */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-200 border-b border-slate-800 pb-2">
              Head Office (Kaushambi)
            </h4>
            <div className="space-y-2.5 text-xs text-slate-400">
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" />
                <span>{headOffice.address}</span>
              </div>
              <div className="text-[11px] bg-slate-900 p-2.5 rounded-lg border border-slate-800 text-slate-400">
                <strong className="text-slate-300 block mb-0.5 font-medium">Prime Landmark:</strong>
                {headOffice.landmark}
              </div>
              <div className="flex items-center gap-2 pt-1">
                <Phone className="w-4 h-4 text-slate-400 shrink-0" />
                <a href={`tel:${headOffice.phone}`} className="hover:text-white transition-colors">
                  {headOffice.phoneDisplay}
                </a>
              </div>
            </div>
          </div>

          {/* Manufacturing & Leadership */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-200 border-b border-slate-800 pb-2">
              Manufacturing & Contacts
            </h4>
            <div className="space-y-2.5 text-xs text-slate-400">
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" />
                <div>
                  <strong className="text-slate-300 block font-medium">Facility (Zirakpur):</strong>
                  <span>{manufacturing.address}</span>
                </div>
              </div>
              <div className="border-t border-slate-800/80 pt-2 space-y-1 text-[11px]">
                <div className="flex items-center justify-between">
                  <span className="text-slate-400">Director: <span className="text-slate-200">{director.name}</span></span>
                  <a href={`tel:${director.phone}`} className="text-slate-400 hover:text-white">{director.phoneDisplay}</a>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-slate-400">GM: <span className="text-slate-200">{manager.name}</span></span>
                  <a href={`tel:${manager.phone}`} className="text-slate-400 hover:text-white">{manager.phoneDisplay}</a>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Regulatory Disclaimer */}
        <div className="mt-10 pt-6 border-t border-slate-900 text-[11px] text-slate-500 leading-relaxed font-normal">
          <p>
            * Regulatory Notice: Formulations listed herein are pharmaceutical products manufactured under Drug License and Schedule M guidelines. They are intended for prescription by registered medical practitioners and distribution through authorized stockists and licensed pharmacies.
          </p>
        </div>

        {/* Bottom Bar with Developer Credit */}
        <div className="mt-6 pt-6 border-t border-slate-800/80 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>
            © {new Date().getFullYear()} <span className="text-slate-300 font-medium">DRA PHARMACEUTICAL</span> (A Division Starzac Formulation). All rights reserved.
          </p>

          <div className="flex items-center gap-1.5 text-slate-400 text-xs">
            <span>Developed by</span>
            <a
              href="https://nexgencode.in/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-slate-300 hover:text-white font-medium underline decoration-slate-600 transition-colors inline-flex items-center gap-1"
            >
              <span>NexGenCode</span>
              <ExternalLink className="w-3 h-3" />
            </a>
          </div>

          <div className="flex items-center gap-3 text-[11px] text-slate-500">
            <span>Super Stockist: {superStockist.name}</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

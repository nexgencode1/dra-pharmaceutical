'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { Phone, Menu, X } from 'lucide-react';
import InquiryModal from './InquiryModal';

export default function Navbar({ initialData }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [inquiryModalOpen, setInquiryModalOpen] = useState(false);
  const pathname = usePathname();

  const phone = initialData?.headOffice?.phone || '8858576367';
  const whatsapp = initialData?.headOffice?.whatsapp || '8858576367';
  const phoneDisplay = initialData?.headOffice?.phoneDisplay || '+91 88585 76367';
  const superStockist = initialData?.superStockist?.name || 'Sandra Pharma';

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '/' },
    { name: 'About Us', href: '/about' },
    { name: 'Products', href: '/products' },
    { name: 'Contact Us', href: '/contact' },
  ];

  return (
    <header className="sticky top-0 z-50 w-full transition-all duration-300">
      {/* Top Running Marquee Ribbon (Clean Anti-Slop Monochromatic Bar) */}
      <div className="bg-slate-900 text-slate-300 text-xs py-2 px-4 border-b border-slate-800 overflow-hidden relative select-none">
        <div className="flex items-center justify-between gap-4 max-w-7xl mx-auto">
          {/* Scrolling Marquee Container */}
          <div className="overflow-hidden whitespace-nowrap flex-1 relative">
            <div className="animate-marquee flex items-center space-x-8 text-xs font-normal">
              <span className="text-slate-200 font-medium">WHO-GMP Compliant Formulations</span>
              <span className="text-slate-600">•</span>
              <span>Authorised Super Stockist: <strong className="text-white font-medium">{superStockist}</strong></span>
              <span className="text-slate-600">•</span>
              <span>Dedicated to Prescribing Physicians: <strong className="text-white font-medium">Thank You DOCTOR</strong></span>
              <span className="text-slate-600">•</span>
              <span>Corporate Head Office: Ashok Nagar, Manjhanpur, Kaushambi (U.P.)</span>
              <span className="text-slate-600">•</span>
              <span>Manufacturing Facility: Dhakoli, Zirakpur, Punjab (ISO 9001:2015)</span>
              <span className="text-slate-600">•</span>
              <span>Helpline: <strong className="text-white font-medium">{phoneDisplay}</strong></span>
              <span className="text-slate-600">•</span>

              {/* Duplicate stream for continuous seamless loop */}
              <span className="text-slate-200 font-medium">WHO-GMP Compliant Formulations</span>
              <span className="text-slate-600">•</span>
              <span>Authorised Super Stockist: <strong className="text-white font-medium">{superStockist}</strong></span>
              <span className="text-slate-600">•</span>
              <span>Dedicated to Prescribing Physicians: <strong className="text-white font-medium">Thank You DOCTOR</strong></span>
              <span className="text-slate-600">•</span>
              <span>Corporate Head Office: Ashok Nagar, Manjhanpur, Kaushambi (U.P.)</span>
              <span className="text-slate-600">•</span>
              <span>Manufacturing Facility: Dhakoli, Zirakpur, Punjab (ISO 9001:2015)</span>
              <span className="text-slate-600">•</span>
              <span>Helpline: <strong className="text-white font-medium">{phoneDisplay}</strong></span>
            </div>
          </div>

          {/* Direct Helpline on right side */}
          <div className="hidden md:flex items-center gap-2 shrink-0 border-l border-slate-800 pl-3">
            <a
              href={`tel:${phone}`}
              className="inline-flex items-center gap-1.5 text-slate-300 hover:text-white transition-colors"
            >
              <Phone className="w-3.5 h-3.5 text-slate-400" />
              <span className="font-medium text-xs whitespace-nowrap">{phoneDisplay}</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Clean Sticky Navigation */}
      <nav
        className={`w-full transition-all duration-300 ${
          scrolled
            ? 'bg-white/95 backdrop-blur-md shadow-xs py-2.5 border-b border-slate-200'
            : 'bg-white py-3 border-b border-slate-200/80'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Highly Visible Clean Logo & Brand Identity (Zoomed and Prominent) */}
            <Link href="/" className="flex items-center gap-3 sm:gap-4 group py-1">
              <div className="relative h-14 w-14 sm:h-16 sm:w-16 rounded-2xl bg-white flex items-center justify-center shrink-0 border border-slate-200/90 overflow-hidden shadow-xs group-hover:border-slate-400 transition-colors">
                <Image
                  src="https://res.cloudinary.com/jgefnsxm/image/upload/v1796051237/dra-pharma/brand/dp-logo.jpg"
                  alt="DRA Pharmaceutical DP Logo"
                  width={160}
                  height={160}
                  className="w-full h-full object-cover scale-125 transform group-hover:scale-130 transition-transform duration-300"
                  priority
                />
              </div>
              <div className="text-left flex flex-col justify-center">
                <span className="text-lg sm:text-2xl font-bold tracking-tight text-slate-900 block leading-tight">
                  DRA <span className="text-slate-800 font-extrabold">PHARMACEUTICAL</span>
                </span>
                <span className="text-[11px] sm:text-xs font-semibold text-slate-500 tracking-wider block uppercase leading-none mt-1">
                  (A Division Starzac Formulation)
                </span>
              </div>
            </Link>

            {/* Desktop Navigation Links */}
            <div className="hidden md:flex items-center space-x-1">
              {navLinks.map((link) => {
                const isActive = pathname === link.href;
                return (
                  <Link
                    key={link.name}
                    href={link.href}
                    className={`px-3.5 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                      isActive
                        ? 'text-slate-950 bg-slate-100 font-semibold'
                        : 'text-slate-600 hover:text-slate-950 hover:bg-slate-50'
                    }`}
                  >
                    {link.name}
                  </Link>
                );
              })}
            </div>

            {/* Right Action: Clean Corporate Inquiry Button */}
            <div className="hidden lg:flex items-center gap-3">
              <button
                type="button"
                onClick={() => setInquiryModalOpen(true)}
                className="inline-flex items-center gap-2 bg-slate-900 hover:bg-slate-800 text-white text-xs font-medium px-4 py-2 rounded-lg transition-colors shadow-2xs cursor-pointer"
              >
                <span>Make an Inquiry</span>
              </button>
            </div>

            {/* Mobile Menu Button */}
            <div className="flex md:hidden items-center gap-2">
              <button
                type="button"
                onClick={() => setInquiryModalOpen(true)}
                className="px-3 py-1.5 rounded-lg bg-slate-900 text-white font-medium text-xs"
              >
                Inquiry
              </button>
              <button
                type="button"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="p-2 rounded-lg text-slate-700 hover:text-slate-950 hover:bg-slate-100 focus:outline-none"
                aria-label="Toggle menu"
              >
                {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-slate-200 bg-white px-4 pt-3 pb-6 space-y-2">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.name}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`block px-4 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                    isActive
                      ? 'text-slate-950 bg-slate-100 font-semibold'
                      : 'text-slate-700 hover:text-slate-950 hover:bg-slate-50'
                  }`}
                >
                  {link.name}
                </Link>
              );
            })}

            <div className="pt-3 border-t border-slate-100 space-y-2">
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  setInquiryModalOpen(true);
                }}
                className="w-full flex items-center justify-center gap-2 bg-slate-900 hover:bg-slate-800 text-white text-xs font-medium py-2.5 px-4 rounded-lg"
              >
                <span>Submit Inquiry</span>
              </button>

              <a
                href={`tel:${phone}`}
                className="w-full flex items-center justify-center gap-2 bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-medium py-2 px-4 rounded-lg transition-colors"
              >
                <Phone className="w-3.5 h-3.5 text-slate-500" />
                <span>Call Helpline: {phoneDisplay}</span>
              </a>
            </div>
          </div>
        )}
      </nav>

      {/* Inquiry Form Modal */}
      <InquiryModal
        isOpen={inquiryModalOpen}
        onClose={() => setInquiryModalOpen(false)}
        whatsappNumber={whatsapp}
      />
    </header>
  );
}

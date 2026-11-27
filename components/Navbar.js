'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { Phone, MessageCircle, Menu, X, ChevronRight } from 'lucide-react';

export default function Navbar({ initialData }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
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
    { name: 'Formulations', href: '/products' },
    { name: 'Contact & Locations', href: '/contact' },
  ];

  return (
    <header className="sticky top-0 z-50 w-full transition-all duration-300">
      {/* Top Running Marquee Ribbon (Right to Left continuous marquee) */}
      <div className="bg-slate-950 text-slate-200 text-xs py-2 px-4 border-b border-slate-800/80 overflow-hidden relative select-none">
        <div className="flex items-center justify-between gap-4 max-w-7xl mx-auto">
          {/* Scrolling Marquee Container */}
          <div className="overflow-hidden whitespace-nowrap flex-1 relative">
            <div className="animate-marquee flex items-center space-x-8 text-xs font-medium">
              <span className="inline-flex items-center gap-1.5 font-bold text-emerald-400">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
                WHO-GMP Compliant Formulations
              </span>
              <span className="text-slate-600">•</span>
              <span className="text-slate-200">
                Authorised Super Stockist: <strong className="text-amber-300">{superStockist}</strong>
              </span>
              <span className="text-slate-600">•</span>
              <span className="text-rose-400 font-bold tracking-wide">
                Dedicated to Prescribing Physicians: <strong className="text-white font-serif">Thank You DOCTOR 🩺</strong>
              </span>
              <span className="text-slate-600">•</span>
              <span className="text-slate-300">
                Corporate Head Office: Ashok Nagar, Manjhanpur, Kaushambi (U.P.)
              </span>
              <span className="text-slate-600">•</span>
              <span className="text-slate-300">
                Manufacturing Unit: Dhakoli, Zirakpur, Punjab (ISO 9001:2015 Certified)
              </span>
              <span className="text-slate-600">•</span>
              <span className="inline-flex items-center gap-1 text-blue-300 font-bold">
                Helpline: {phoneDisplay}
              </span>
              <span className="text-slate-600">•</span>

              {/* Duplicate stream for continuous seamless loop */}
              <span className="inline-flex items-center gap-1.5 font-bold text-emerald-400">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
                WHO-GMP Compliant Formulations
              </span>
              <span className="text-slate-600">•</span>
              <span className="text-slate-200">
                Authorised Super Stockist: <strong className="text-amber-300">{superStockist}</strong>
              </span>
              <span className="text-slate-600">•</span>
              <span className="text-rose-400 font-bold tracking-wide">
                Dedicated to Prescribing Physicians: <strong className="text-white font-serif">Thank You DOCTOR 🩺</strong>
              </span>
              <span className="text-slate-600">•</span>
              <span className="text-slate-300">
                Corporate Head Office: Ashok Nagar, Manjhanpur, Kaushambi (U.P.)
              </span>
              <span className="text-slate-600">•</span>
              <span className="text-slate-300">
                Manufacturing Unit: Dhakoli, Zirakpur, Punjab (ISO 9001:2015 Certified)
              </span>
              <span className="text-slate-600">•</span>
              <span className="inline-flex items-center gap-1 text-blue-300 font-bold">
                Helpline: {phoneDisplay}
              </span>
            </div>
          </div>

          {/* Quick Direct Helpline on right side (Fixed, no admin button here) */}
          <div className="hidden md:flex items-center gap-2 shrink-0 border-l border-slate-800 pl-3">
            <a
              href={`tel:${phone}`}
              className="inline-flex items-center gap-1.5 text-slate-300 hover:text-white transition-colors"
            >
              <Phone className="w-3.5 h-3.5 text-blue-400" />
              <span className="font-semibold text-[11px] whitespace-nowrap">{phoneDisplay}</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Sticky Navigation */}
      <nav
        className={`w-full transition-all duration-300 ${
          scrolled
            ? 'bg-white/95 backdrop-blur-md shadow-md py-2.5 border-b border-slate-200'
            : 'bg-white shadow-xs py-3 border-b border-slate-100'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Highly Visible Logo & Brand Identity */}
            <Link href="/" className="flex items-center gap-3 sm:gap-3.5 group py-0.5">
              <div className="relative h-12 w-12 sm:h-14 sm:w-14 rounded-2xl bg-white flex items-center justify-center shrink-0 shadow-xs border border-slate-200 group-hover:shadow-md transition-all p-1">
                <Image
                  src="/icon.svg"
                  alt="DRA Pharmaceutical DP Logo"
                  width={56}
                  height={56}
                  className="object-contain"
                  priority
                />
              </div>
              <div className="text-left flex flex-col justify-center">
                <span className="text-lg sm:text-2xl font-black tracking-tight text-slate-900 block leading-tight group-hover:text-blue-700 transition-colors">
                  DRA <span className="text-blue-700">PHARMACEUTICAL</span>
                </span>
                <span className="text-[11px] sm:text-xs font-extrabold text-red-600 tracking-wider block uppercase leading-none mt-1">
                  (A Division Starzac Formulation)
                </span>
              </div>
            </Link>

            {/* Desktop Navigation Links */}
            <div className="hidden md:flex items-center space-x-1 lg:space-x-2">
              {navLinks.map((link) => {
                const isActive = pathname === link.href;
                return (
                  <Link
                    key={link.name}
                    href={link.href}
                    className={`px-3.5 py-2 rounded-lg text-sm font-semibold transition-all duration-200 ${
                      isActive
                        ? 'text-blue-700 bg-blue-50/90 font-bold shadow-xs'
                        : 'text-slate-700 hover:text-blue-700 hover:bg-slate-50'
                    }`}
                  >
                    {link.name}
                  </Link>
                );
              })}
            </div>

            {/* Right Action Buttons */}
            <div className="hidden lg:flex items-center gap-3">
              <a
                href={`https://wa.me/91${whatsapp}?text=Hello%20DRA%20Pharmaceutical,%20I%20would%20like%20to%20inquire%20about%20your%20products%20and%20distribution.`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold px-4 py-2 rounded-lg shadow-sm transition-all hover:shadow"
              >
                <MessageCircle className="w-4 h-4" />
                <span>WhatsApp Inquiry</span>
              </a>

              <Link
                href="/contact"
                className="inline-flex items-center gap-1.5 bg-gradient-to-r from-blue-900 to-slate-900 hover:from-blue-800 hover:to-slate-800 text-white text-xs font-bold px-4 py-2 rounded-lg shadow-sm transition-all hover:shadow"
              >
                <span>Franchise & Stockist</span>
                <ChevronRight className="w-3.5 h-3.5 text-blue-300" />
              </Link>
            </div>

            {/* Mobile Menu Button */}
            <div className="flex md:hidden items-center gap-2">
              <a
                href={`tel:${phone}`}
                className="p-2 rounded-lg bg-blue-50 text-blue-700 hover:bg-blue-100"
                aria-label="Call Head Office"
              >
                <Phone className="w-5 h-5" />
              </a>
              <button
                type="button"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="p-2 rounded-lg text-slate-700 hover:text-blue-700 hover:bg-slate-100 focus:outline-none"
                aria-label="Toggle menu"
              >
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-slate-200 bg-white px-4 pt-3 pb-6 space-y-2 animate-in slide-in-from-top-2 duration-200">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.name}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`block px-4 py-2.5 rounded-lg text-base font-semibold transition-colors ${
                    isActive
                      ? 'text-blue-700 bg-blue-50 font-bold'
                      : 'text-slate-700 hover:text-blue-700 hover:bg-slate-50'
                  }`}
                >
                  {link.name}
                </Link>
              );
            })}

            <div className="pt-4 border-t border-slate-100 space-y-2">
              <a
                href={`https://wa.me/91${whatsapp}?text=Hello%20DRA%20Pharmaceutical,%20I%20would%20like%20to%20inquire%20about%20your%20products.`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-bold py-2.5 px-4 rounded-lg shadow-sm"
              >
                <MessageCircle className="w-4 h-4" />
                <span>WhatsApp Inquiry</span>
              </a>

              <Link
                href="/contact"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full flex items-center justify-center gap-2 bg-slate-900 hover:bg-slate-800 text-white text-sm font-bold py-2.5 px-4 rounded-lg shadow-sm"
              >
                <span>Contact Head Office & Units</span>
              </Link>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}

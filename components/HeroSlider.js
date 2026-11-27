'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ChevronLeft, ChevronRight, ShieldCheck, ArrowRight, Sparkles } from 'lucide-react';

export default function HeroSlider({ slides }) {
  const [current, setCurrent] = useState(0);

  const defaultSlides = [
    {
      id: 'slide-1',
      badge: 'Certified WHO-GMP Formulation Facility',
      title: 'Precision Pharmaceuticals for Superior Clinical Care',
      subtitle: 'Committed to advancing patient recovery through scientifically formulated pharmaceutical products at our Zirakpur facility.',
      primaryBtnText: 'Explore Products',
      primaryBtnLink: '#featured-formulations',
      secondaryBtnText: 'Contact Head Office',
      secondaryBtnLink: '/contact',
      image: '/images/manufacturing/cleanroom-facility.svg',
      overlay: 'from-slate-950/90 via-slate-900/80 to-blue-950/70',
    },
    {
      id: 'slide-2',
      badge: 'Analytical QC Chemistry Laboratory',
      title: 'Targeted Therapies for Pain & Gastrointestinal Care',
      subtitle: 'Proven therapeutic efficacy across orthopedics, general surgery, dental care, and chronic hepatic management with 100% HPLC batch assay testing.',
      primaryBtnText: 'Explore Medicines',
      primaryBtnLink: '/products',
      secondaryBtnText: 'Super Stockist Sandra Pharma',
      secondaryBtnLink: '/about',
      image: '/images/manufacturing/quality-lab.svg',
      overlay: 'from-blue-950/95 via-slate-950/85 to-slate-900/80',
    },
    {
      id: 'slide-3',
      badge: 'Climate-Controlled Supply Network',
      title: 'Seamless Supply from Zirakpur to Kaushambi & Beyond',
      subtitle: 'Reliable stock availability backed by our strategic supply network, cold-chain integrity, and dedicated customer support.',
      primaryBtnText: 'Franchise Inquiries',
      primaryBtnLink: '/contact',
      secondaryBtnText: 'About Leadership',
      secondaryBtnLink: '/about',
      image: '/images/manufacturing/warehouse-logistics.svg',
      overlay: 'from-slate-950/90 via-indigo-950/80 to-slate-900/80',
    },
  ];

  const activeSlides = slides && slides.length > 0 ? slides : defaultSlides;

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % activeSlides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [activeSlides.length]);

  const prevSlide = () => {
    setCurrent((prev) => (prev - 1 + activeSlides.length) % activeSlides.length);
  };

  const nextSlide = () => {
    setCurrent((prev) => (prev + 1) % activeSlides.length);
  };

  return (
    <div className="relative w-full h-[540px] sm:h-[580px] lg:h-[620px] bg-slate-950 overflow-hidden text-white select-none">
      {/* Background Slides */}
      {activeSlides.map((slide, index) => (
        <div
          key={slide.id || index}
          className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
            index === current ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'
          }`}
        >
          {/* Real Manufacturing Background Image with High Visual Clarity */}
          <div className="absolute inset-0">
            <Image
              src={slide.image || '/images/manufacturing/cleanroom-facility.svg'}
              alt={slide.title || 'Pharmaceutical Manufacturing Unit'}
              fill
              className="object-cover object-center scale-100"
              priority={index === 0}
            />
            {/* Elegant Gradient Mask: Left side solid dark for high contrast text readability, right side transparent so real manufacturing machines and cleanroom are clearly visible! */}
            <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/85 to-transparent md:to-slate-950/20" />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-slate-950/40" />
          </div>

          {/* Slide Content (Clean and focused, not overcrowded with text) */}
          <div className="relative max-w-7xl mx-auto h-full px-4 sm:px-6 lg:px-8 flex flex-col justify-center">
            <div className="max-w-3xl space-y-5">
              {/* Pill Badge */}
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-xs font-semibold text-emerald-300">
                <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                <span>{slide.badge || 'DRA PHARMACEUTICAL'}</span>
              </div>

              {/* Title */}
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight leading-tight text-white drop-shadow-sm font-sans">
                {slide.title}
              </h1>

              {/* Subtitle */}
              <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl font-normal">
                {slide.subtitle}
              </p>

              {/* Action Buttons */}
              <div className="pt-2 flex flex-wrap items-center gap-4">
                <Link
                  href={slide.primaryBtnLink || '/products'}
                  className="inline-flex items-center gap-2 bg-gradient-to-r from-emerald-600 to-teal-700 hover:from-emerald-700 hover:to-teal-800 text-white font-semibold text-sm sm:text-base px-6 py-3 rounded-xl shadow-lg shadow-emerald-700/30 transition-all hover:-translate-y-0.5"
                >
                  <span>{slide.primaryBtnText || 'Explore Products'}</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>

                <Link
                  href={slide.secondaryBtnLink || '/contact'}
                  className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 text-white border border-white/20 font-semibold text-sm sm:text-base px-6 py-3 rounded-xl backdrop-blur-md transition-all"
                >
                  <span>{slide.secondaryBtnText || 'Contact Us'}</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      ))}

      {/* Navigation Arrows */}
      <button
        onClick={prevSlide}
        className="absolute left-4 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/20 text-white flex items-center justify-center transition-all hover:scale-105 active:scale-95"
        aria-label="Previous Slide"
      >
        <ChevronLeft className="w-6 h-6" />
      </button>

      <button
        onClick={nextSlide}
        className="absolute right-4 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/20 text-white flex items-center justify-center transition-all hover:scale-105 active:scale-95"
        aria-label="Next Slide"
      >
        <ChevronRight className="w-6 h-6" />
      </button>

      {/* Bottom Slider Dots */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 flex items-center gap-2">
        {activeSlides.map((_, idx) => (
          <button
            key={idx}
            onClick={() => setCurrent(idx)}
            className={`transition-all duration-300 rounded-full ${
              idx === current ? 'w-8 h-2.5 bg-emerald-400' : 'w-2.5 h-2.5 bg-white/40 hover:bg-white/70'
            }`}
            aria-label={`Go to slide ${idx + 1}`}
          />
        ))}
      </div>
    </div>
  );
}

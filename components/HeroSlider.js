'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ChevronLeft, ChevronRight, ArrowRight } from 'lucide-react';

export default function HeroSlider({ slides }) {
  const [current, setCurrent] = useState(0);

  const defaultSlides = [
    {
      id: 'slide-1',
      badge: 'Certified WHO-GMP Facility',
      title: 'Precision Pharmaceuticals for Superior Clinical Outcomes',
      subtitle: 'Committed to advancing patient recovery through scientifically formulated pharmaceutical products manufactured at our Zirakpur facility.',
      primaryBtnText: 'Explore Formulations',
      primaryBtnLink: '#featured-products',
      secondaryBtnText: 'Contact Head Office',
      secondaryBtnLink: '/contact',
      image: '/images/manufacturing/cleanroom-facility.svg',
    },
    {
      id: 'slide-2',
      badge: 'Analytical QC Chemistry Laboratory',
      title: 'Targeted Therapies for Pain & Gastrointestinal Care',
      subtitle: 'Proven therapeutic efficacy across orthopedics, general surgery, and chronic hepatic management with strict pharmacopeial batch assay testing.',
      primaryBtnText: 'View Product Catalog',
      primaryBtnLink: '/products',
      secondaryBtnText: 'Super Stockist Sandra Pharma',
      secondaryBtnLink: '/about',
      image: '/images/manufacturing/quality-lab.svg',
    },
    {
      id: 'slide-3',
      badge: 'Climate-Controlled Supply Network',
      title: 'Seamless Distribution from Zirakpur to Healthcare Hubs',
      subtitle: 'Reliable medicine availability backed by Sandra Pharma distribution, cold-chain integrity, and dedicated doctor-distributor assistance.',
      primaryBtnText: 'Partner With Us',
      primaryBtnLink: '/contact',
      secondaryBtnText: 'About Leadership',
      secondaryBtnLink: '/about',
      image: '/images/manufacturing/warehouse-logistics.svg',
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
    <div className="relative w-full h-[520px] sm:h-[560px] lg:h-[600px] bg-slate-950 overflow-hidden text-white select-none">
      {/* Background Slides */}
      {activeSlides.map((slide, index) => (
        <div
          key={slide.id || index}
          className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
            index === current ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'
          }`}
        >
          {/* Background Manufacturing Image */}
          <div className="absolute inset-0">
            <Image
              src={slide.image || '/images/manufacturing/cleanroom-facility.svg'}
              alt={slide.title || 'Pharmaceutical Manufacturing Unit'}
              fill
              className="object-cover object-center"
              priority={index === 0}
            />
            {/* Minimal Dark Mask for clean readability */}
            <div className="absolute inset-0 bg-slate-950/80 md:bg-gradient-to-r md:from-slate-950 md:via-slate-950/85 md:to-slate-950/40" />
          </div>

          {/* Slide Content */}
          <div className="relative max-w-7xl mx-auto h-full px-4 sm:px-6 lg:px-8 flex flex-col justify-center">
            <div className="max-w-2xl space-y-5">
              {/* Clean Subtle Pill Badge */}
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 backdrop-blur-xs border border-white/15 text-xs font-medium text-slate-200">
                <span>{slide.badge || 'DRA PHARMACEUTICAL'}</span>
              </div>

              {/* Title */}
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight leading-tight text-white font-sans">
                {slide.title}
              </h1>

              {/* Subtitle */}
              <p className="text-sm sm:text-base text-slate-300 leading-relaxed font-normal">
                {slide.subtitle}
              </p>

              {/* Action Buttons */}
              <div className="pt-2 flex flex-wrap items-center gap-3">
                <Link
                  href={slide.primaryBtnLink || '/products'}
                  className="inline-flex items-center gap-2 bg-white hover:bg-slate-100 text-slate-900 font-medium text-xs sm:text-sm px-5 py-2.5 rounded-lg transition-colors shadow-xs"
                >
                  <span>{slide.primaryBtnText || 'Explore Products'}</span>
                  <ArrowRight className="w-4 h-4 text-slate-700" />
                </Link>

                <Link
                  href={slide.secondaryBtnLink || '/contact'}
                  className="inline-flex items-center gap-2 bg-transparent hover:bg-white/10 text-white border border-white/25 font-medium text-xs sm:text-sm px-5 py-2.5 rounded-lg transition-colors"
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
        className="absolute left-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-slate-900/60 hover:bg-slate-900/90 border border-white/10 text-white flex items-center justify-center transition-colors"
        aria-label="Previous Slide"
      >
        <ChevronLeft className="w-5 h-5" />
      </button>

      <button
        onClick={nextSlide}
        className="absolute right-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-slate-900/60 hover:bg-slate-900/90 border border-white/10 text-white flex items-center justify-center transition-colors"
        aria-label="Next Slide"
      >
        <ChevronRight className="w-5 h-5" />
      </button>

      {/* Bottom Slider Dots */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 flex items-center gap-2">
        {activeSlides.map((_, idx) => (
          <button
            key={idx}
            onClick={() => setCurrent(idx)}
            className={`transition-all duration-300 rounded-full ${
              idx === current ? 'w-6 h-2 bg-white' : 'w-2 h-2 bg-white/40 hover:bg-white/70'
            }`}
            aria-label={`Go to slide ${idx + 1}`}
          />
        ))}
      </div>
    </div>
  );
}

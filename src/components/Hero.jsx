import React, { useState, useEffect } from 'react';
import Reveal from './Reveal';
import {
  FileSpreadsheet,
  ArrowRight,
  Package,
  Layers,
  FlaskConical,
  Factory,
  Stethoscope,
  PhoneCall,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';

export default function Hero({ onOpenRfqModal }) {
  const slides = [
    {
      image: '/images/lab-manufacturing.jpg',
      badge: 'State-of-the-Art Cleanroom Manufacturing',
      headline: 'Certified WHO-GMP Sterile Formulations & Critical Therapeutics',
      subtext: 'High-speed automated tablet compression, lyophilized injection filling, and complete eCTD Modules 1-5 documentation ready for instant tender submission.'
    },
    {
      image: '/images/portfolio-showcase.jpg',
      badge: 'Hospital & Healthcare Disposables',
      headline: 'Medical Grade Nitrile Gloves, Safety IV Cannulas & Syringes',
      subtext: 'Full CE MDR 2017/745 Class I & IIa compliance, EN 455, ASTM D6319 certified. Supplying institutional hospital chains and humanitarian relief programs.'
    },
    {
      image: '/images/logistics-export.jpg',
      badge: 'Global Export & Cold-Chain Logistics',
      headline: 'Direct Air & Ocean Freight to 45+ Countries Worldwide',
      subtext: 'USDMF and CEP certified active substances and finished formulations shipped under validated temperature control with complete COA & export documentation.'
    }
  ];

  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [slides.length]);

  return (
    <section className="relative overflow-hidden pt-6 pb-16 lg:pt-10 lg:pb-24 bg-gradient-to-b from-sky-50/60 via-white to-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Header Text */}
        <div className="text-center max-w-4xl mx-auto mb-8">
          <div className="inline-flex items-center gap-2 px-3 sm:px-4 py-1.5 rounded-full bg-sky-50 border border-sky-200 shadow-xs text-[11px] sm:text-xs font-bold text-sky-900 mb-4">
            <span className="flex h-2 w-2 rounded-full bg-emerald-500 animate-pulse flex-shrink-0"></span>
            <span>Accredited Global Pharma Partner</span>
            <span className="text-slate-300 hidden sm:inline">|</span>
            <span className="text-slate-600 hidden sm:inline">WHO-GMP &amp; EU MDR Certified Consignments</span>
          </div>

          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black text-slate-900 tracking-tight leading-[1.12]">
            Global Pharmaceutical Export & Hospital Supplies.{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00a8cc] via-teal-600 to-sky-800">
              Direct. Certified. Reliable.
            </span>
          </h1>

          <p className="mt-4 text-base sm:text-lg text-slate-600 leading-relaxed max-w-3xl mx-auto font-normal">
            PharmaBridge Global is an accredited international supplier of WHO-GMP finished formulations, bulk APIs, and CE-certified medical disposables for hospital groups, ministries of health, and pharmaceutical distributors worldwide.
          </p>

          {/* Action CTAs */}
          <div className="mt-7 flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4">
            <button
              onClick={onOpenRfqModal}
              className="w-full sm:w-auto flex items-center justify-center gap-2.5 bg-[#00a8cc] hover:bg-[#0092b3] text-white px-8 py-3.5 rounded-full font-extrabold text-sm shadow-lg shadow-[#00a8cc]/25 transition-all hover:scale-105 active:scale-95"
            >
              <FileSpreadsheet className="w-4 h-4" />
              <span>Request Commercial Quotation</span>
              <ArrowRight className="w-4 h-4 ml-1" />
            </button>

            <a
              href="#products"
              className="w-full sm:w-auto flex items-center justify-center gap-2 bg-white hover:bg-slate-50 text-slate-800 border border-slate-300 px-6 py-3.5 rounded-full font-bold text-sm shadow-xs transition-all hover:border-slate-400"
            >
              <Package className="w-4 h-4 text-[#00a8cc]" />
              <span>Browse Products & APIs</span>
            </a>

            <button
              onClick={onOpenRfqModal}
              className="w-full sm:w-auto flex items-center justify-center gap-2 bg-slate-900 hover:bg-slate-800 text-white px-6 py-3.5 rounded-full font-bold text-sm shadow-md transition-all hover:scale-105"
            >
              <PhoneCall className="w-4 h-4 text-emerald-400" />
              <span>Contact Export Desk</span>
            </button>
          </div>
        </div>

        {/* Dynamic Image Hero Showcase */}
        <div className="relative rounded-3xl overflow-hidden shadow-2xl border border-slate-200 mt-6 bg-slate-900">
          <div className="relative h-[420px] sm:h-[420px] lg:h-[480px] w-full">
            <img
              src={slides[currentSlide].image}
              alt={slides[currentSlide].headline}
              className="w-full h-full object-cover transition-opacity duration-700"
            />
            {/* Multi-layer gradient for readable text and dramatic aesthetic */}
            <div className="absolute inset-0 bg-gradient-to-r from-slate-950/95 via-slate-950/80 to-slate-950/40 sm:via-slate-900/60 sm:to-transparent flex items-center">
              <div className="p-5 pb-16 sm:p-12 lg:p-16 max-w-2xl text-white">
                <span className="text-[11px] font-black uppercase tracking-widest text-teal-300 bg-teal-950/80 backdrop-blur-md px-3.5 py-1 rounded-full border border-teal-500/40 inline-block mb-3">
                  {slides[currentSlide].badge}
                </span>

                <h2 className="text-2xl sm:text-4xl font-black leading-tight text-white drop-shadow-sm">
                  {slides[currentSlide].headline}
                </h2>

                <p className="text-xs sm:text-sm text-slate-200 mt-3 leading-relaxed drop-shadow-sm max-w-xl">
                  {slides[currentSlide].subtext}
                </p>

                <div className="mt-6 flex flex-wrap items-center gap-4 text-xs font-bold">
                  <button
                    onClick={onOpenRfqModal}
                    className="bg-[#00a8cc] hover:bg-[#0092b3] text-white px-5 py-2.5 rounded-full transition-all font-black flex items-center gap-1.5 shadow-md"
                  >
                    <span>Get Fast Pricing</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>

                  <a
                    href="#incoterms"
                    className="text-white hover:text-sky-300 underline underline-offset-4 font-semibold"
                  >
                    Review Incoterms & Shipping
                  </a>
                </div>
              </div>
            </div>

            {/* Slider Controls */}
            <div className="absolute bottom-4 right-4 sm:bottom-6 sm:right-6 flex items-center gap-2">
              <button
                onClick={() => setCurrentSlide((prev) => (prev === 0 ? slides.length - 1 : prev - 1))}
                className="w-9 h-9 rounded-full bg-slate-900/70 hover:bg-slate-900 text-white flex items-center justify-center backdrop-blur-md border border-white/20 transition-colors"
                aria-label="Previous Slide"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>

              <div className="flex items-center gap-1.5 px-2">
                {slides.map((_, idx) => (
                  <button
                    key={idx}
                    onClick={() => setCurrentSlide(idx)}
                    className={`h-2 rounded-full transition-all ${
                      currentSlide === idx ? 'w-6 bg-sky-400' : 'w-2 bg-white/50'
                    }`}
                    aria-label={`Go to slide ${idx + 1}`}
                  />
                ))}
              </div>

              <button
                onClick={() => setCurrentSlide((prev) => (prev + 1) % slides.length)}
                className="w-9 h-9 rounded-full bg-slate-900/70 hover:bg-slate-900 text-white flex items-center justify-center backdrop-blur-md border border-white/20 transition-colors"
                aria-label="Next Slide"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>

        {/* 4 Core Divisions Grid (Clean Minimal MedsPrimeHub Style — No Heavy Photos) */}
        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          <Reveal delay={0}>
            <a href="#products" className="block h-full bg-white rounded-2xl p-5 border border-slate-200 shadow-xs hover:shadow-lg hover:border-[#00a8cc]/50 hover:-translate-y-1 transition-all duration-300 group">
              <div className="w-11 h-11 rounded-xl bg-sky-50 text-[#00a8cc] flex items-center justify-center mb-4 group-hover:bg-[#00a8cc] group-hover:text-white transition-colors">
                <Package className="w-5 h-5" />
              </div>
              <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#00a8cc]">
                Solid Orals &amp; Lyophilized Vials
              </span>
              <h3 className="text-base font-bold text-slate-900 mt-1">Finished Formulations</h3>
              <p className="text-xs text-slate-500 mt-1.5 leading-relaxed">
                Tablets, capsules, vials, oncology, and antibiotics with CTD Modules 1-5 dossiers.
              </p>
              <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-[11px] font-bold text-[#00a8cc]">
                <span>Bioequivalent batches</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </div>
            </a>
          </Reveal>

          <Reveal delay={80}>
            <a href="#products" className="block h-full bg-white rounded-2xl p-5 border border-slate-200 shadow-xs hover:shadow-lg hover:border-teal-500/50 hover:-translate-y-1 transition-all duration-300 group">
              <div className="w-11 h-11 rounded-xl bg-teal-50 text-teal-600 flex items-center justify-center mb-4 group-hover:bg-teal-600 group-hover:text-white transition-colors">
                <Stethoscope className="w-5 h-5" />
              </div>
              <span className="text-[10px] font-extrabold uppercase tracking-wider text-teal-600">
                Hospital Disposables
              </span>
              <h3 className="text-base font-bold text-slate-900 mt-1">Medical Disposables</h3>
              <p className="text-xs text-slate-500 mt-1.5 leading-relaxed">
                Nitrile gloves, safety IV cannulas, 3-part syringes, and infusion sets (CE Class I &amp; IIa).
              </p>
              <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-[11px] font-bold text-teal-600">
                <span>ISO 13485 QMS</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </div>
            </a>
          </Reveal>

          <Reveal delay={160}>
            <a href="#products" className="block h-full bg-white rounded-2xl p-5 border border-slate-200 shadow-xs hover:shadow-lg hover:border-indigo-500/50 hover:-translate-y-1 transition-all duration-300 group">
              <div className="w-11 h-11 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center mb-4 group-hover:bg-indigo-600 group-hover:text-white transition-colors">
                <FlaskConical className="w-5 h-5" />
              </div>
              <span className="text-[10px] font-extrabold uppercase tracking-wider text-indigo-600">
                Active Substances &amp; Chemicals
              </span>
              <h3 className="text-base font-bold text-slate-900 mt-1">APIs &amp; Intermediates</h3>
              <p className="text-xs text-slate-500 mt-1.5 leading-relaxed">
                Cisplatin, Metformin, Amoxicillin, Atorvastatin with USDMF, CEP, and low-impurity profile.
              </p>
              <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-[11px] font-bold text-indigo-600">
                <span>CEP &amp; USDMF Grades</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </div>
            </a>
          </Reveal>

          <Reveal delay={240}>
            <a href="#services" className="block h-full bg-white rounded-2xl p-5 border border-slate-200 shadow-xs hover:shadow-lg hover:border-emerald-500/50 hover:-translate-y-1 transition-all duration-300 group">
              <div className="w-11 h-11 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center mb-4 group-hover:bg-emerald-600 group-hover:text-white transition-colors">
                <Factory className="w-5 h-5" />
              </div>
              <span className="text-[10px] font-extrabold uppercase tracking-wider text-emerald-600">
                Private Label &amp; Toll Mfg
              </span>
              <h3 className="text-base font-bold text-slate-900 mt-1">Contract Manufacturing</h3>
              <p className="text-xs text-slate-500 mt-1.5 leading-relaxed">
                Custom formulations, localized blister packaging (Alu-Alu, Bottles), and multilingual leaflets.
              </p>
              <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-[11px] font-bold text-emerald-600">
                <span>Turnkey Brand Launch</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </div>
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

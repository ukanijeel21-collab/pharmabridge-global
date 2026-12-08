import React, { useState } from 'react';
import { incoterms, shippingModes, documentationPack } from '../data/incoterms';
import {
  Globe2,
  Ship,
  Plane,
  Zap,
  CheckCircle2,
  FileCheck,
  ShieldCheck,
  ArrowRight,
  Info
} from 'lucide-react';

export default function IncotermsExplorer({ onOpenRfqModal }) {
  const [selectedIncoterm, setSelectedIncoterm] = useState(incoterms[0]);

  const modeIcons = {
    Ship: Ship,
    Plane: Plane,
    Zap: Zap
  };

  return (
    <section id="incoterms" className="py-16 lg:py-24 bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-teal-50 border border-teal-200 text-teal-800 text-xs font-bold uppercase tracking-wider mb-3">
            <Globe2 className="w-3.5 h-3.5 text-teal-600" />
            <span>International Trade Logistics & Commerce</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Transparent Incoterms & Global Freight
          </h2>
          <p className="mt-4 text-slate-600 text-sm sm:text-base leading-relaxed">
            We operate across ICC Incoterms® 2020 rules. Choose your preferred delivery term and review exact cost boundaries, risk transfers, and transit schedules.
          </p>
        </div>

        {/* Incoterms Selector Tabs */}
        <div className="mt-12 flex items-center justify-center gap-2 flex-wrap">
          {incoterms.map((term) => (
            <button
              key={term.code}
              onClick={() => setSelectedIncoterm(term)}
              className={`px-4 sm:px-6 py-2.5 rounded-xl text-xs sm:text-sm font-extrabold transition-all ${
                selectedIncoterm.code === term.code
                  ? 'bg-sky-600 text-white shadow-md shadow-sky-600/25 scale-105'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              {term.code}
            </button>
          ))}
        </div>

        {/* Selected Incoterm Detail Card */}
        <div className="mt-8 bg-slate-50 rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-sm">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-6 border-b border-slate-200">
            <div>
              <div className="flex items-center gap-3">
                <span className="text-2xl sm:text-3xl font-black text-sky-700">
                  {selectedIncoterm.code}
                </span>
                <span className="text-sm font-semibold text-slate-600">
                  — {selectedIncoterm.name}
                </span>
              </div>
              <p className="text-xs text-slate-500 mt-1">
                Recommended For: <strong className="text-slate-700">{selectedIncoterm.recommendedFor}</strong>
              </p>
            </div>

            <div className="flex items-center gap-2">
              <span className="text-xs font-bold text-teal-700 bg-teal-100/80 px-3 py-1 rounded-full border border-teal-200">
                {selectedIncoterm.tag}
              </span>
            </div>
          </div>

          {/* Division of Responsibilities: Seller vs Buyer */}
          <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Seller Covers */}
            <div className="bg-white rounded-2xl p-5 border border-slate-200">
              <div className="flex items-center gap-2 text-xs font-bold text-sky-700 uppercase tracking-wider mb-2">
                <CheckCircle2 className="w-4 h-4 text-sky-600" />
                <span>What PharmaBridge Covers</span>
              </div>
              <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                {selectedIncoterm.sellerCovers}
              </p>
            </div>

            {/* Buyer Covers */}
            <div className="bg-white rounded-2xl p-5 border border-slate-200">
              <div className="flex items-center gap-2 text-xs font-bold text-slate-600 uppercase tracking-wider mb-2">
                <Info className="w-4 h-4 text-slate-500" />
                <span>What You (The Buyer) Handle</span>
              </div>
              <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                {selectedIncoterm.buyerCovers}
              </p>
            </div>
          </div>

          {/* Transit Estimates */}
          <div className="mt-6 pt-6 border-t border-slate-200 flex flex-wrap items-center justify-between gap-4 text-xs">
            <div className="flex items-center gap-4 text-slate-600">
              <span>
                Sea Freight Transit: <strong className="text-slate-900">{selectedIncoterm.transitSea}</strong>
              </span>
              <span>•</span>
              <span>
                Air Freight Transit: <strong className="text-slate-900">{selectedIncoterm.transitAir}</strong>
              </span>
            </div>

            <button
              onClick={onOpenRfqModal}
              className="inline-flex items-center gap-1.5 text-xs font-bold text-sky-600 hover:text-sky-800"
            >
              <span>Include {selectedIncoterm.code} in RFQ</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Shipping Modes 3-Column */}
        <div className="mt-14">
          <h3 className="text-xl font-bold text-slate-900 text-center mb-6">
            Multi-Modal Cold-Chain & Global Logistics
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {shippingModes.map((mode, idx) => {
              const Icon = modeIcons[mode.icon] || Ship;
              return (
                <div
                  key={idx}
                  className="bg-slate-50 rounded-2xl p-6 border border-slate-200 hover:border-slate-300 transition-colors"
                >
                  <div className="w-10 h-10 rounded-xl bg-sky-100 flex items-center justify-center text-sky-700 mb-4">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h4 className="text-sm font-bold text-slate-900">{mode.title}</h4>
                  <p className="text-xs text-slate-600 mt-2 leading-relaxed">
                    {mode.description}
                  </p>
                  <div className="mt-4 pt-3 border-t border-slate-200 flex items-center justify-between text-xs">
                    <span className="text-slate-400">Transit:</span>
                    <span className="font-bold text-sky-700">{mode.transit}</span>
                  </div>
                  <div className="mt-2 text-[11px] text-slate-500">
                    <strong>Best for:</strong> {mode.idealFor}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Complete Documentation Pack Checklist */}
        <div className="mt-14 bg-gradient-to-r from-slate-900 to-sky-950 text-white rounded-3xl p-6 sm:p-10 shadow-xl">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="max-w-2xl">
              <span className="text-xs font-bold uppercase tracking-wider text-teal-400">
                Customs Clearance Assurance
              </span>
              <h3 className="text-xl sm:text-3xl font-extrabold mt-1 text-white">
                Every Document Required for Port Clearance
              </h3>
              <p className="text-xs sm:text-sm text-slate-300 mt-2 leading-relaxed">
                We prepare complete legalized documentation packs compliant with Ministry of Health customs authorities worldwide.
              </p>
            </div>

            <button
              onClick={onOpenRfqModal}
              className="bg-emerald-500 hover:bg-emerald-600 text-slate-950 px-6 py-3 rounded-xl text-xs font-bold shadow-lg transition-all flex items-center gap-2 whitespace-nowrap self-start lg:self-center"
            >
              <FileCheck className="w-4 h-4" />
              <span>Request Documentation Pack</span>
            </button>
          </div>

          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 pt-6 border-t border-slate-800">
            {documentationPack.map((doc, idx) => (
              <div key={idx} className="bg-slate-800/60 p-4 rounded-xl border border-slate-700/60">
                <div className="flex items-center gap-2 text-xs font-bold text-sky-300">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 flex-shrink-0" />
                  <span>{doc.name}</span>
                </div>
                <p className="text-[11px] text-slate-400 mt-1.5 leading-relaxed">
                  {doc.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

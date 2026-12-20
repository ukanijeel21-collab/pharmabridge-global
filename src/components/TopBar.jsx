import React from 'react';
import { ShieldCheck, Globe2, Award, Clock } from 'lucide-react';

export default function TopBar({ onOpenRfqModal }) {
  return (
    <div className="bg-slate-900 text-slate-200 text-xs py-1.5 sm:py-2 px-3 sm:px-8 border-b border-slate-800 select-none">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-2 sm:gap-3">
        {/* Left Side: Commercial & Regulatory Credentials (No Personal Email Displayed) */}
        <div className="flex items-center flex-wrap gap-3 sm:gap-4 text-[10.5px] sm:text-xs min-w-0">
          <div className="flex items-center gap-1.5 text-emerald-400 font-bold truncate">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse flex-shrink-0"></span>
            <span className="truncate">Indian B2B Medical Supplies Exporter</span>
          </div>

          <span className="text-slate-600 hidden sm:inline">|</span>

          <span className="hidden md:flex items-center gap-1.5 text-slate-300">
            <Clock className="w-3.5 h-3.5 text-sky-400" />
            <span>24/7 International Tender & Commercial Desk</span>
          </span>

          <span className="text-slate-600 hidden lg:inline">|</span>

          <span className="hidden lg:flex items-center gap-1 text-slate-300">
            <Globe2 className="w-3.5 h-3.5 text-teal-400" />
            <span>Direct Exporting to 45+ Countries Worldwide</span>
          </span>
        </div>

        {/* Right Side: Fast Quote Trigger */}
        <div className="flex items-center gap-3 ml-auto">
          <span className="hidden sm:inline-block text-[11px] text-slate-400">
            Institutional Hospital Supply Partner
          </span>
          <button
            onClick={onOpenRfqModal}
            className="text-[10.5px] sm:text-[11px] font-bold bg-[#00a8cc] hover:bg-[#0092b3] text-white px-2.5 sm:px-3.5 py-1 rounded-full transition-all shadow-sm whitespace-nowrap flex-shrink-0"
          >
            <span className="sm:hidden">Get Quote</span>
            <span className="hidden sm:inline">Get Commercial Quotation</span>
          </button>
        </div>
      </div>
    </div>
  );
}

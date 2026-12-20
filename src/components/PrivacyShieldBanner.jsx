import React from 'react';
import { ShieldCheck, Lock, EyeOff, Info } from 'lucide-react';

export default function PrivacyShieldBanner({ onOpenPrivacyModal }) {
  return (
    <div className="bg-slate-900 text-slate-200 border-b border-slate-800 text-xs py-2 px-3 sm:px-6 select-none transition-all">
      <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
        {/* Left side: Privacy status pills */}
        <div className="flex items-center flex-wrap gap-2 sm:gap-4">
          <div className="flex items-center gap-1.5 text-emerald-400 font-semibold bg-emerald-950/60 border border-emerald-800/80 px-2 py-0.5 rounded-full">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
            <span>Privacy-First Architecture</span>
          </div>

          <div className="hidden md:flex items-center gap-3 text-slate-400">
            <span className="flex items-center gap-1">
              <EyeOff className="w-3 h-3 text-emerald-400" />
              <span>0 Third-Party Trackers</span>
            </span>
            <span className="text-slate-600">•</span>
            <span className="flex items-center gap-1">
              <Lock className="w-3 h-3 text-sky-400" />
              <span>Client-Side Encrypted RFQ</span>
            </span>
            <span className="text-slate-600">•</span>
            <span className="text-slate-300">
              Indian B2B Merchant Exporter • Partner-Certified Supply
            </span>
          </div>
        </div>

        {/* Right side: Inspection trigger */}
        <div className="flex items-center gap-3 ml-auto">
          <span className="hidden sm:inline-block text-[11px] text-slate-400">
            Buyer Confidentiality Guaranteed
          </span>
          <button
            onClick={onOpenPrivacyModal}
            className="flex items-center gap-1 text-[11px] font-medium text-sky-400 hover:text-sky-300 bg-sky-950/50 hover:bg-sky-900/60 border border-sky-800 px-2.5 py-0.5 rounded transition-colors"
          >
            <Info className="w-3 h-3" />
            <span>Verify Privacy Specs</span>
          </button>
        </div>
      </div>
    </div>
  );
}

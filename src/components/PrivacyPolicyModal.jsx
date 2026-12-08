import React, { useState } from 'react';
import { privacyFeatures, publicPgpKeySample } from '../data/privacyFeatures';
import {
  ShieldCheck,
  Lock,
  EyeOff,
  Key,
  FileCheck2,
  DatabaseZap,
  Copy,
  Check,
  CheckCircle2
} from 'lucide-react';

export default function PrivacyPolicyModal({ isOpen, onClose }) {
  if (!isOpen) return null;

  const [copiedPgp, setCopiedPgp] = useState(false);

  const iconMap = {
    ShieldOff: EyeOff,
    Lock: Lock,
    EyeOff: EyeOff,
    Key: Key,
    FileCheck2: FileCheck2,
    DatabaseZap: DatabaseZap
  };

  const copyPgpKey = () => {
    navigator.clipboard.writeText(publicPgpKeySample);
    setCopiedPgp(true);
    setTimeout(() => setCopiedPgp(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6 overflow-y-auto">
      <div className="bg-white rounded-3xl max-w-3xl w-full p-6 sm:p-8 shadow-2xl border border-slate-200 relative my-8 animate-in fade-in zoom-in-95">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 text-slate-400 hover:text-slate-600 p-1.5 rounded-full hover:bg-slate-100 font-bold text-lg"
        >
          ✕
        </button>

        {/* Header */}
        <div className="pr-8">
          <div className="flex items-center gap-2 text-xs font-bold text-emerald-700 uppercase tracking-wider">
            <ShieldCheck className="w-4 h-4 text-emerald-600" />
            <span>Sovereign Privacy Architecture</span>
          </div>
          <h3 className="text-xl sm:text-2xl font-extrabold text-slate-900 mt-1">
            Privacy-First Pharmaceutical Commerce
          </h3>
          <p className="text-xs text-slate-500 mt-1 leading-relaxed">
            In international medical trade, pricing and tender volumes are sensitive commercial secrets. Here is how PharmaBridge guarantees complete confidentiality.
          </p>
        </div>

        {/* 6 Privacy Pillars Grid */}
        <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
          {privacyFeatures.map((feat, idx) => {
            const Icon = iconMap[feat.icon] || ShieldCheck;
            return (
              <div
                key={idx}
                className="bg-slate-50 rounded-2xl p-4 border border-slate-200 hover:border-emerald-300 transition-colors"
              >
                <div className="flex items-center justify-between mb-2">
                  <div className="w-8 h-8 rounded-lg bg-emerald-100 flex items-center justify-center text-emerald-700">
                    <Icon className="w-4 h-4" />
                  </div>
                  <span className="text-[10px] font-bold text-emerald-800 bg-emerald-100/70 px-2 py-0.5 rounded-full border border-emerald-200">
                    {feat.badge}
                  </span>
                </div>
                <h4 className="text-xs font-bold text-slate-900">{feat.title}</h4>
                <p className="text-[11px] text-slate-600 mt-1 leading-relaxed">
                  {feat.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* PGP Public Key Section */}
        <div className="mt-6 p-4 bg-slate-900 text-slate-100 rounded-2xl">
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-2 text-xs font-bold text-sky-400">
              <Key className="w-4 h-4" />
              <span>PharmaBridge Sovereign PGP Public Key</span>
            </div>
            <button
              onClick={copyPgpKey}
              className="flex items-center gap-1 text-[11px] text-slate-300 hover:text-white bg-slate-800 hover:bg-slate-700 px-2.5 py-1 rounded-lg transition-colors"
            >
              {copiedPgp ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-400" />
                  <span>Key Copied</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" />
                  <span>Copy PGP Key</span>
                </>
              )}
            </button>
          </div>
          <pre className="font-mono text-[10px] text-slate-400 overflow-x-auto p-2 bg-slate-950 rounded-lg">
            {publicPgpKeySample}
          </pre>
          <p className="text-[10px] text-slate-400 mt-2">
            Use this public key to encrypt multi-million dollar tender manifests or confidential RFP documents prior to transmitting them to our export team.
          </p>
        </div>

        {/* Bottom Button */}
        <div className="mt-6 pt-4 border-t border-slate-200 flex justify-end">
          <button
            onClick={onClose}
            className="px-6 py-2.5 bg-slate-900 hover:bg-slate-800 text-white rounded-xl text-xs font-bold shadow-sm"
          >
            I Understand & Close
          </button>
        </div>
      </div>
    </div>
  );
}

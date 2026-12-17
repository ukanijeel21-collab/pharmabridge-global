import React, { useState } from 'react';
import { certifications, ctdModules } from '../data/certifications';
import {
  Award,
  CheckCircle2,
  FileText,
  ShieldCheck,
  Building2,
  DownloadCloud,
  FileCheck2
} from 'lucide-react';

export default function ComplianceSection({ onOpenRfqModal }) {
  const [activeTab, setActiveTab] = useState('certifications');

  return (
    <section id="compliance" className="py-16 lg:py-24 bg-slate-50 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-sky-50 border border-sky-200 text-sky-800 text-xs font-bold uppercase tracking-wider mb-3">
            <Award className="w-3.5 h-3.5 text-sky-600" />
            <span>Audited & Certified Standards</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Certifications & Regulatory Compliance
          </h2>
          <p className="mt-4 text-slate-600 text-sm sm:text-base leading-relaxed">
            Every shipment exported by PharmaBridge is backed by accredited statutory registrations and rigorous international quality seals, ensuring friction-free customs entry and patient safety.
          </p>

          {/* Toggle Tabs */}
          <div className="mt-8 inline-flex items-center bg-white p-1.5 rounded-2xl border border-slate-200 shadow-sm">
            <button
              onClick={() => setActiveTab('certifications')}
              className={`px-5 py-2 rounded-xl text-xs font-bold transition-all ${
                activeTab === 'certifications'
                  ? 'bg-sky-600 text-white shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Statutory Certifications (6)
            </button>
            <button
              onClick={() => setActiveTab('dossiers')}
              className={`px-5 py-2 rounded-xl text-xs font-bold transition-all ${
                activeTab === 'dossiers'
                  ? 'bg-sky-600 text-white shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              ISO / CE Technical Documentation
            </button>
          </div>
        </div>

        {/* Tab 1: Certifications Grid */}
        {activeTab === 'certifications' && (
          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {certifications.map((cert) => (
              <div
                key={cert.id}
                className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="text-[10px] font-bold text-sky-700 bg-sky-50 border border-sky-100 px-2.5 py-0.5 rounded-full">
                      {cert.badge}
                    </span>
                    <ShieldCheck className="w-4 h-4 text-emerald-500" />
                  </div>

                  <h3 className="text-base font-bold text-slate-900 leading-snug">
                    {cert.title}
                  </h3>

                  <p className="text-xs text-slate-600 mt-2.5 leading-relaxed">
                    {cert.description}
                  </p>
                </div>

                <div className="mt-5 pt-4 border-t border-slate-100 space-y-1.5 text-[11px] text-slate-500">
                  <div>
                    <strong className="text-slate-700">Auditing Body:</strong> {cert.authority}
                  </div>
                  <div>
                    <strong className="text-slate-700">Applicable Scope:</strong> {cert.scope}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Tab 2: CTD Dossiers List */}
        {activeTab === 'dossiers' && (
          <div className="mt-12 max-w-4xl mx-auto space-y-4">
            {ctdModules.map((m, idx) => (
              <div
                key={idx}
                className="bg-white rounded-2xl p-5 border border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-sm"
              >
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-extrabold text-sky-700 bg-sky-100 px-2 py-0.5 rounded">
                      {m.module}
                    </span>
                    <h4 className="text-sm font-bold text-slate-900">{m.name}</h4>
                  </div>
                  <p className="text-xs text-slate-600 mt-1.5 leading-relaxed max-w-2xl">
                    {m.desc}
                  </p>
                </div>

                <div className="flex items-center gap-2 self-start sm:self-center">
                  <span className="text-[11px] font-bold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-200 flex items-center gap-1">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                    <span>{m.status}</span>
                  </span>
                </div>
              </div>
            ))}

            <div className="mt-8 p-6 bg-sky-50 rounded-2xl border border-sky-200 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div>
                <h4 className="text-sm font-bold text-sky-950">
                  Need Fast-Track Dossier Packs for National Tenders?
                </h4>
                <p className="text-xs text-sky-800 mt-1">
                  We prepare customized CE / ISO 13485, Free Sale Certificate, and COA packages within 24 to 48 hours for customs and tender submissions.
                </p>
              </div>
              <button
                onClick={onOpenRfqModal}
                className="bg-sky-600 hover:bg-sky-700 text-white px-5 py-2.5 rounded-xl text-xs font-bold whitespace-nowrap shadow-sm"
              >
                Request Registration Pack
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

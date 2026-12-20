import React from 'react';
import { exporterRegistrations, partnerStandards } from '../data/certifications';
import { Award, ShieldCheck, Building2, Factory, Info, ArrowRight } from 'lucide-react';

export default function ComplianceSection({ onOpenRfqModal }) {
  return (
    <section id="compliance" className="py-16 lg:py-24 bg-slate-50 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-sky-50 border border-sky-200 text-sky-800 text-xs font-bold uppercase tracking-wider mb-3">
            <Award className="w-3.5 h-3.5 text-sky-600" />
            <span>Merchant Exporter &amp; Partner Compliance</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Certifications &amp; Regulatory Compliance
          </h2>
          <p className="mt-4 text-slate-600 text-sm sm:text-base leading-relaxed">
            PharmaBridge Global operates as an authorized Indian B2B Merchant Exporter, partnering exclusively with audited, licensed Indian manufacturers to deliver compliant medical supplies worldwide.
          </p>
        </div>

        {/* Subsection A: Exporter Registrations & Compliance */}
        <div className="mt-12">
          <div className="flex items-center gap-2.5 mb-2">
            <div className="w-8 h-8 rounded-xl bg-sky-100 text-[#00a8cc] flex items-center justify-center flex-shrink-0">
              <Building2 className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-lg sm:text-xl font-extrabold text-slate-900">
                Exporter Registrations &amp; Compliance
              </h3>
              <p className="text-xs text-slate-500">
                Company-level statutory registrations as an authorized Indian B2B Merchant Exporter.
              </p>
            </div>
          </div>

          <div className="mt-5 grid grid-cols-1 md:grid-cols-3 gap-6">
            {exporterRegistrations.map((item) => (
              <div
                key={item.id}
                className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="text-[10px] font-bold text-sky-700 bg-sky-50 border border-sky-100 px-2.5 py-0.5 rounded-full">
                      {item.badge}
                    </span>
                    <ShieldCheck className="w-4 h-4 text-emerald-500 flex-shrink-0" />
                  </div>

                  <h4 className="text-base font-bold text-slate-900 leading-snug">
                    {item.title}
                  </h4>
                  <p className="text-xs font-semibold text-[#00a8cc] mt-1">
                    {item.subtitle}
                  </p>
                  <p className="text-xs text-slate-600 mt-2.5 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Subsection B: Product & Manufacturing Partner Standards */}
        <div className="mt-12">
          <div className="flex items-center gap-2.5 mb-2">
            <div className="w-8 h-8 rounded-xl bg-teal-100 text-teal-700 flex items-center justify-center flex-shrink-0">
              <Factory className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-lg sm:text-xl font-extrabold text-slate-900">
                Product &amp; Manufacturing Partner Standards
              </h3>
              <p className="text-xs text-slate-500">
                All medical devices and hospital textiles are sourced exclusively from audited, licensed Indian manufacturing partners.
              </p>
            </div>
          </div>

          <div className="mt-5 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {partnerStandards.map((std) => (
              <div
                key={std.id}
                className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="text-[10px] font-bold text-teal-700 bg-teal-50 border border-teal-100 px-2.5 py-0.5 rounded-full">
                      {std.badge}
                    </span>
                    <ShieldCheck className="w-4 h-4 text-emerald-500 flex-shrink-0" />
                  </div>

                  <h4 className="text-base font-bold text-slate-900 leading-snug">
                    {std.title}
                  </h4>
                  <p className="text-xs font-semibold text-[#00a8cc] mt-1">
                    {std.subtitle}
                  </p>
                  <p className="text-xs text-slate-600 mt-2.5 leading-relaxed">
                    {std.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Clean Verification Note */}
        <div className="mt-10 p-5 sm:p-6 bg-white rounded-2xl border border-slate-200 shadow-sm flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-start gap-3">
            <Info className="w-5 h-5 text-[#00a8cc] flex-shrink-0 mt-0.5" />
            <p className="text-xs sm:text-sm text-slate-700 leading-relaxed font-medium">
              Official exporter compliance documents and manufacturer certificates (ISO 13485, CE, FSC, COA) are shared directly upon verified B2B inquiry.
            </p>
          </div>
          {onOpenRfqModal && (
            <button
              type="button"
              onClick={onOpenRfqModal}
              className="inline-flex items-center gap-1.5 bg-[#00a8cc] hover:bg-[#0092b3] text-white px-5 py-2.5 rounded-full text-xs font-bold whitespace-nowrap shadow-sm transition-colors flex-shrink-0"
            >
              <span>Request Compliance Pack</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>
    </section>
  );
}

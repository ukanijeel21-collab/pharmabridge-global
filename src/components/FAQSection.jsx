import React, { useState } from 'react';
import { HelpCircle, ChevronDown, ChevronUp, ArrowRight } from 'lucide-react';

const FAQS = [
  {
    q: 'What are your standard Minimum Order Quantities (MOQs) and can we mix products in one container?',
    a: 'MOQs vary by dosage form and category (e.g., 500 g – 1 kg for high-potency oncology APIs, 10,000–25,000 vials for sterile injectables, and 100,000+ units for disposable syringes or gloves). Yes, we consolidate multiple SKUs into a single 20ft/40ft FCL or LCL air/sea consignment to optimize landed freight costs.'
  },
  {
    q: 'Do you provide Certificate of Analysis (COA), Free Sale Certificate (FSC), and eCTD Dossiers?',
    a: 'Yes. Every export batch ships with a validated Batch COA, Packing List, Certificate of Origin, and Stability Data (Zone IVb). Full CTD / eCTD Modules 1–5, COPP, and FSC documentation are provided for ministry of health registrations and institutional tenders.'
  },
  {
    q: 'What payment terms do you accept for international B2B orders?',
    a: 'We support standard international trade instruments including Confirmed Irrevocable Letter of Credit (L/C at sight), Telegraphic Transfer (T/T), and milestone-based contract manufacturing schedules for repeat institutional buyers.'
  },
  {
    q: 'How do you handle cold-chain (2°C – 8°C) and temperature-sensitive shipments?',
    a: 'Temperature-sensitive APIs, lyophilized vials, and biologics are packed in validated insulated thermal shippers with phase-change gel packs and calibrated USB temperature dataloggers, dispatched via priority air cargo corridors.'
  },
  {
    q: 'Can we order under our own brand name (Private Label / OEM Manufacturing)?',
    a: 'Yes. We provide complete turnkey third-party manufacturing with customized artwork, multilingual patient information leaflets, Alu-Alu / blister / HDPE packaging, and GS1 2D serialization barcoding.'
  },
  {
    q: 'How quickly will we receive a commercial quotation after submitting an RFQ?',
    a: 'Our export desk reviews all specifications and responds within 24–48 business hours with proforma pricing (FOB/CIF/CIP/DAP), lead times, and regulatory dossier readiness.'
  }
];

export default function FAQSection({ onOpenRfqModal }) {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section id="faq" className="py-16 lg:py-20 bg-slate-50 border-t border-slate-200">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-sky-50 border border-sky-200 text-[#00a8cc] text-xs font-bold uppercase tracking-wider mb-3">
            <HelpCircle className="w-3.5 h-3.5" />
            <span>Buyer Information &amp; Trade Desk</span>
          </span>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Frequently Asked Export Questions
          </h2>
          <p className="mt-3 text-slate-600 text-sm sm:text-base">
            Key commercial, regulatory, and logistics answers for hospital procurement teams and international importers.
          </p>
        </div>

        <div className="space-y-3">
          {FAQS.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={idx}
                className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs transition-all"
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                  className="w-full flex items-center justify-between gap-4 px-5 py-4 text-left hover:bg-slate-50 transition-colors"
                >
                  <span className="text-sm font-bold text-slate-900">{item.q}</span>
                  {isOpen ? (
                    <ChevronUp className="w-4 h-4 text-[#00a8cc] flex-shrink-0" />
                  ) : (
                    <ChevronDown className="w-4 h-4 text-slate-400 flex-shrink-0" />
                  )}
                </button>
                {isOpen && (
                  <div className="px-5 pb-4 pt-1 text-xs sm:text-sm text-slate-600 leading-relaxed border-t border-slate-100">
                    {item.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <div className="mt-8 text-center">
          <button
            type="button"
            onClick={onOpenRfqModal}
            className="inline-flex items-center gap-2 bg-slate-900 hover:bg-slate-800 text-white px-6 py-3 rounded-full text-xs font-bold shadow-md transition-all"
          >
            <span>Have a Specific Tender Requirement? Request Quotation</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </section>
  );
}

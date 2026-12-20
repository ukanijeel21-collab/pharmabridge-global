import React, { useState } from 'react';
import { HelpCircle, ChevronDown, ChevronUp, ArrowRight } from 'lucide-react';

const FAQS = [
  {
    q: 'What are your standard Minimum Order Quantities (MOQs) and can we mix products in one shipment?',
    a: 'MOQs are flexible by product line (e.g., 100–300 pcs per size for orthopedic supports and hospital uniforms, 25,000–50,000 pcs for syringes or gloves, and 50–100 units for pulse oximeters or BP monitors). Yes, you can consolidate multiple SKUs across all 4 categories into a single LCL or 20ft/40ft FCL sea container shipment.'
  },
  {
    q: 'What quality and export documents do you provide with each order?',
    a: 'Every export consignment ships with ISO 13485 / CE / EN / ASTM quality certificates (where applicable), Batch Inspection Reports, Commercial Invoice, Packing List, Certificate of Origin, and Free Sale Certificate (FSC) for smooth customs clearance.'
  },
  {
    q: 'What payment terms do you accept for international B2B orders?',
    a: 'We support standard international trade instruments including Telegraphic Transfer (T/T: 30% advance, 70% against Bill of Lading / dispatch copy) and Confirmed Irrevocable Letter of Credit (L/C at sight) for large institutional orders.'
  },
  {
    q: 'Do your orthopedic supports, hospital linen, and disposables require cold-chain shipping?',
    a: 'No! All our orthopedic soft goods (HSN 9021), hospital uniforms & linen (HSN 6211/6302), surgical disposables, and pocket diagnostics ship safely at ambient temperature via LCL sea freight or 20ft/40ft FCL containers without expensive cold-chain logistics.'
  },
  {
    q: 'Can we order under our own brand name (OEM / Private Label)?',
    a: 'Yes. We offer OEM branding and private-label packaging with your company logo, custom retail boxes, woven uniform labels, multilingual user manuals, and GS1 barcode stickers.'
  },
  {
    q: 'Can we order a paid sample / trial carton or arrange pre-shipment inspection before booking a full container?',
    a: 'Yes! First-time buyers can order a consolidated trial/sample carton or arrange live video inspection and third-party pre-shipment inspection (SGS / Bureau Veritas / Intertek) at our warehouse prior to 20ft/40ft FCL or LCL container sealing.'
  },
  {
    q: 'How quickly will we receive a commercial quotation after submitting an RFQ?',
    a: 'Our export desk reviews your product list and responds within 24–48 business hours with proforma pricing (FOB / CIF), carton dimensions, and sea container dispatch lead times.'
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

import React from 'react';
import Reveal from './Reveal';
import {
  Activity,
  Syringe,
  Shirt,
  HeartPulse,
  Boxes,
  Search,
  CheckCircle2,
  ArrowRight,
  ShieldCheck
} from 'lucide-react';

export default function ServicesSection({ onOpenRfqModal }) {
  const services = [
    {
      id: 'orthopedic-export',
      icon: Activity,
      image: './images/orthopedic-supports.jpg',
      title: 'Orthopedic Soft Goods & Supports',
      subtitle: 'Lightweight, Flat-Pack Rehabilitation & Bracing (HSN 9021)',
      description: 'High-margin, zero-expiry orthopedic supports and splints engineered with breathable neoprene and elastic compression fabrics for pharmacies, physio clinics, and medical distributors.',
      features: [
        'Elastic Knee Caps, Hinged Braces & LS Belts',
        'Soft Cervical Collars, Clavicle Braces & Arm Slings',
        'Wrist Splints, Thumb Spica & Ankle Binders',
        'Flat-pack retail & hospital boxes with zero expiry risk'
      ],
      badge: 'HSN 9021 Ã¢â‚¬Â¢ Zero Expiry'
    },
    {
      id: 'medical-disposables',
      icon: Syringe,
      image: './images/surgical-consumables.jpg',
      title: 'Compact Surgical Consumables',
      subtitle: 'High-Volume Repeat Disposables (HSN 9018 / 3005 / 4015)',
      description: 'Compact, high-turnover sterile and non-sterile clinical consumables for hospitals, surgical centers, and regional medical wholesalers.',
      features: [
        'Nitrile & Latex Gloves (EN 455, ASTM D6319)',
        'Disposable Syringes (2Ã¢â‚¬â€œ10ml), IV Cannulas & Infusion Sets',
        '3-Ply & N95 Masks, Gauze Swabs, Crepe Bandages & Paper Tape',
        'Foley Catheters, Urine Bags & Surgical Blades'
      ],
      badge: 'CE Marked / ISO 13485'
    },
    {
      id: 'hospital-linen',
      icon: Shirt,
      image: './images/hospital-uniforms.jpg',
      title: 'Hospital Uniforms & Flat-Pack Linen',
      subtitle: 'Foldable Clinical Apparel & OT Textiles (HSN 6211 / 6302)',
      description: 'Easy-to-ship, foldable cotton and poly-cotton medical uniforms and reusable OT drapes with zero complex drug registration barriers.',
      features: [
        'Hospital OT Scrub Suits & Nursing Tunics',
        'Doctor Lab Coats / Aprons (Half & Full Sleeve)',
        'Tie-Back Patient Gowns in breathable hospital fabrics',
        'Reusable OT Green/Blue Surgical Drapes & Towels'
      ],
      badge: 'HSN 6211 / 6302'
    },
    {
      id: 'pocket-diagnostics',
      icon: HeartPulse,
      image: './images/pocket-diagnostics.jpg',
      title: 'Pocket Diagnostics & Rapid Kits',
      subtitle: 'High Value-Per-Carton Devices & IVD Kits (HSN 9018 / 3822)',
      description: 'Compact diagnostic monitors, rapid lateral flow test kits, and vacutainer blood collection tubes calibrated for clinics, labs, and retail pharmacies.',
      features: [
        'Fingertip Pulse Oximeters & Upper-Arm Digital BP Monitors',
        'Digital & Non-Contact IR Forehead Thermometers',
        'Rapid Test Kits (UPT Pregnancy, Malaria, Dengue, Typhoid)',
        'Vacuum Blood Collection Tubes (EDTA, SST, Plain, Citrate)'
      ],
      badge: 'Compact High-Value'
    },
    {
      id: 'private-label',
      icon: Boxes,
      image: './images/surgical-consumables.jpg',
      title: 'OEM & Private Label Packaging',
      subtitle: 'Custom Branding, Buyer Artwork & Retail Barcoding',
      description: 'Launch your own medical supplies and orthopedic brand in your home market. We provide turnkey OEM manufacturing with customized box artwork, woven labels, and multilingual inserts.',
      features: [
        'Buyer-specified branding, color themes & logo printing',
        'Retail blister, polybag, and master export carton packing',
        'GS1 barcode / EAN labeling & custom HS code marking',
        'Free Sale Certificates (FSC) & CE / ISO documentation'
      ],
      badge: 'Turnkey OEM Branding'
    },
    {
      id: 'custom-sourcing',
      icon: Search,
      image: './images/sea-freight-export.jpg',
      title: 'Mixed-SKU Consolidated Sourcing',
      subtitle: 'LCL & Full-Container Sea Freight Export Dispatch',
      description: 'Combine orthopedic braces, surgical disposables, hospital linen, and pocket diagnostics in a single consolidated shipment to optimize freight and customs clearance.',
      features: [
        'Rapid proforma quotation within 24 to 48 business hours',
        'Direct factory inspection and pre-dispatch quality checks',
        'LCL consolidated sea cargo and 20ft/40ft FCL container loading',
        'Dedicated international export desk & tender support'
      ],
      badge: '24-48h Quote Desk'
    }
  ];

  return (
    <section id="services" className="py-16 lg:py-24 bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-sky-50 border border-sky-200 text-sky-800 text-xs font-bold uppercase tracking-wider mb-3">
            <ShieldCheck className="w-3.5 h-3.5 text-sky-600" />
            <span>Comprehensive B2B Supply Solutions</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Our Services for Hospitals, Clinics & Global Importers
          </h2>
          <p className="mt-4 text-slate-600 text-sm sm:text-base leading-relaxed">
            From trial courier cartons to full-container institutional orders, PharmaBridge provides ISO 13485 & CE-certified orthopedic supports, surgical disposables, hospital linen, and pocket diagnostics with direct export desk support.
          </p>
        </div>

        {/* 6 Services Grid (Clean MedsPrimeHub Style Ã¢â‚¬â€ Minimal Icons & Scroll Animation) */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <Reveal key={service.id} delay={(index % 3) * 90}>
                <div className="h-full bg-slate-50/70 hover:bg-white rounded-2xl p-6 border border-slate-200 hover:border-[#00a8cc]/50 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between group">
                  <div>
                    {/* Clean Top Icon + Badge Row */}
                    <div className="flex items-center justify-between mb-5">
                      <div className="w-12 h-12 rounded-2xl bg-sky-50 text-[#00a8cc] border border-sky-100 flex items-center justify-center group-hover:bg-[#00a8cc] group-hover:text-white transition-colors duration-300">
                        <Icon className="w-6 h-6" />
                      </div>

                      <span className="text-[10px] font-extrabold text-[#00a8cc] bg-sky-50 px-3 py-1 rounded-full border border-sky-200/70">
                        {service.badge}
                      </span>
                    </div>

                    {/* Service Text Details */}
                    <h3 className="text-lg font-bold text-slate-900 group-hover:text-[#00a8cc] transition-colors">
                      {service.title}
                    </h3>
                    <h4 className="text-xs font-semibold text-slate-500 mt-0.5">
                      {service.subtitle}
                    </h4>

                    <p className="text-xs text-slate-600 mt-3 leading-relaxed">
                      {service.description}
                    </p>

                    {/* Bullet Points */}
                    <div className="mt-4 space-y-1.5 pt-3 border-t border-slate-200/70">
                      {service.features.map((feat, idx) => (
                        <div key={idx} className="flex items-start gap-2 text-xs text-slate-700">
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 mt-0.5 flex-shrink-0" />
                          <span>{feat}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Bottom Action */}
                  <div className="pt-5 mt-5 border-t border-slate-200/70 flex items-center justify-between">
                    <button
                      onClick={onOpenRfqModal}
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-[#00a8cc] hover:text-sky-800 transition-colors"
                    >
                      <span>Request Quotation</span>
                      <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                    </button>
                    <span className="text-[11px] font-medium text-slate-400">
                      Export Ready
                    </span>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

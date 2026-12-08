import React from 'react';
import Reveal from './Reveal';
import {
  Pill,
  Syringe,
  FlaskConical,
  Factory,
  Boxes,
  Search,
  CheckCircle2,
  ArrowRight,
  ShieldCheck,
  FileCheck
} from 'lucide-react';

export default function ServicesSection({ onOpenRfqModal }) {
  const services = [
    {
      id: 'pharma-export',
      icon: Pill,
      image: 'https://images.unsplash.com/photo-1471864190281-a93a3070b6de?auto=format&fit=crop&w=600&q=80',
      title: 'Pharmaceutical Export',
      subtitle: 'Finished Dosage Forms & Sterile Hospital Therapeutics',
      description: 'Comprehensive supply of finished generic and branded formulations produced in WHO-GMP certified facilities. We handle everything from regulatory dossiers to temperature-controlled air/sea dispatch.',
      features: [
        'Solid Orals (Tablets, Capsules, Pellets)',
        'Sterile Lyophilized Vials & Liquid Injectables',
        'Hospital Critical Care, Antibiotics & Oncology',
        'Full CTD / ACTD Modules 1 to 5 dossiers'
      ],
      badge: 'WHO-GMP Formulations'
    },
    {
      id: 'medical-disposables',
      icon: Syringe,
      image: 'https://images.unsplash.com/photo-1584744982491-665216d95f8b?auto=format&fit=crop&w=600&q=80',
      title: 'Medical Disposable Supply',
      subtitle: 'Hospital Consumables, PPE & Surgical Essentials',
      description: 'High-volume production and export of certified clinical consumables for hospital groups, humanitarian NGOs, and national medical procurement agencies.',
      features: [
        'Nitrile & Latex Gloves (EN 455, ASTM D6319, Chemo-rated)',
        'Safety IV Cannulas, Infusion Sets & 3-Part Syringes',
        'Surgical Drapes, Packs, Gauze & Wound Care',
        'CE MDR 2017/745 Class I & IIa Certified'
      ],
      badge: 'CE Marked / ISO 13485'
    },
    {
      id: 'api-supply',
      icon: FlaskConical,
      image: 'https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?auto=format&fit=crop&w=600&q=80',
      title: 'API & Intermediate Supply',
      subtitle: 'High-Purity Active Substances & Fine Chemicals',
      description: 'Direct procurement of Active Pharmaceutical Ingredients and advanced intermediates from leading audited synthesis plants with complete analytical validation.',
      features: [
        'Oncology APIs (Cisplatin, Carboplatin, Paclitaxel)',
        'Cardiovascular, Antidiabetic & Antibacterial actives',
        'USDMF, CEP and Written Confirmation (WC)',
        'Nitrosamine risk assessment & low-impurity profile'
      ],
      badge: 'CEP / DMF Grades'
    },
    {
      id: 'contract-mfg',
      icon: Factory,
      image: 'https://images.unsplash.com/photo-1587854692152-cbe660dbde88?auto=format&fit=crop&w=600&q=80',
      title: 'Contract Manufacturing',
      subtitle: 'Turnkey Formulations via Audited cGMP Facilities',
      description: 'State-of-the-art toll manufacturing solutions tailored to institutional buyers, offering optimized batch economics, scalable capacities, and stringent in-process controls.',
      features: [
        'Dedicated sterile and non-sterile production blocks',
        'Automated high-speed blister packing & carton packaging',
        'Full analytical method validation & stability testing',
        'Zone IVb (40°C / 75% RH) accelerated stability'
      ],
      badge: 'Scalable Batch Capacities'
    },
    {
      id: 'private-label',
      icon: Boxes,
      image: 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&w=600&q=80',
      title: 'Third-Party & Private Label Manufacturing',
      subtitle: 'Custom Packaging, Localized Branding & Market Access',
      description: 'Launch your own pharmaceutical brand in your home market. We provide complete turnkey private label solutions including packaging artwork design, leaflet translation, and barcoding.',
      features: [
        'Buyer-specified branding, color themes & multilingual leaflets',
        'Alu-Alu, Blister, HDPE bottle, and ampoule packaging',
        'Batch serialization, GS1 DataMatrix & 2D verification',
        'Free Sale Certificates (FSC) & legalizations'
      ],
      badge: 'Turnkey Brand Launch'
    },
    {
      id: 'custom-sourcing',
      icon: Search,
      image: 'https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&w=600&q=80',
      title: 'Custom Product Sourcing',
      subtitle: 'Global Tender Procurement & Rare Molecule Sourcing',
      description: 'Specialized procurement desk for hard-to-find orphan drugs, hospital tender requirements, custom diagnostic reagents, and specialized institutional medical hardware.',
      features: [
        'Rapid response within 24 to 48 hours for tender RFPs',
        'Direct supplier verification and pre-audit inspection',
        'Multimodal consolidated shipping to cut landed cost',
        'Dedicated international trade manager & tender support'
      ],
      badge: '24-48h Tender Response'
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
            From single container loads to multi-year national ministry healthcare tenders, PharmaBridge provides accredited pharmaceutical sourcing with guaranteed compliance, strict cold-chain integrity, and direct desk contact.
          </p>
        </div>

        {/* 6 Services Grid (Clean MedsPrimeHub Style — Minimal Icons & Scroll Animation) */}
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
                      Dossier Ready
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

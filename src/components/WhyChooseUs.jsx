import React, { useState } from 'react';
import Reveal from './Reveal';
import {
  Package,
  Award,
  Globe2,
  Search,
  Factory,
  Ship,
  CheckCircle2,
  ArrowRight
} from 'lucide-react';

const TABS = [
  {
    id: 'portfolio',
    label: 'Wide Product Portfolio',
    icon: Package,
    image: './images/orthopedic-supports.jpg',
    heading: 'Orthopedic, Surgical, Apparel & Diagnostic Supplies',
    subtitle: 'Access 4 high-demand, space-saving medical export categories through one trusted partner.',
    points: [
      'Orthopedic Soft Goods & Supports (HSN 9021 Ã¢â‚¬â€ Zero Expiry)',
      'Compact Surgical Consumables & Disposables (HSN 9018 / 3005 / 4015)',
      'Hospital OT Scrubs, Lab Coats & Flat-Pack Linen (HSN 6211 / 6302)',
      'Pocket Diagnostics & Rapid Test Kits (HSN 9018 / 3822)'
    ]
  },
  {
    id: 'partners',
    label: 'Qualified Partners',
    icon: Award,
    image: './images/surgical-consumables.jpg',
    heading: 'Rigorous Quality & Compliance Standards',
    subtitle: 'We work strictly with ISO 13485 & CE-certified manufacturers to safeguard your supply chain.',
    points: [
      'ISO 13485, CE MDR & EO/Gamma sterile certified facilities',
      'Comprehensive batch testing and Certificates of Analysis (COA)',
      'Stringent pre-dispatch inspection for every carton',
      'Zero-expiry flat-pack & non-regulated apparel options available'
    ]
  },
  {
    id: 'supply',
    label: 'Global B2B Supply',
    icon: Globe2,
    image: './images/sea-freight-export.jpg',
    heading: 'Trusted Partner for International Importers',
    subtitle: 'Built for compact air-courier, LCL, and full-container export efficiency.',
    points: [
      'Flat-pack & compact carton sizing to slash freight costs',
      'Scalable order fulfillment from sample boxes to FCL loads',
      'Consistent supply continuity for monthly repeat consumables',
      'Reliable lead-time management across 45+ countries'
    ]
  },
  {
    id: 'sourcing',
    label: 'Custom Sourcing',
    icon: Search,
    image: './images/pocket-diagnostics.jpg',
    heading: 'Tailored Sourcing for Specific Market Needs',
    subtitle: "Can't find the exact size, gauge, or kit? We source it for you.",
    points: [
      'Custom needle gauges (16GÃ¢â‚¬â€œ26G), glove grades & brace sizing',
      'Direct coordination with licensed Indian medical manufacturers',
      'Flexible Minimum Order Quantities (MOQs) for mixed cartons',
      'Rapid feasibility analysis and competitive quotation turnarounds'
    ]
  },
  {
    id: 'contract',
    label: 'Private Label OEM',
    icon: Factory,
    image: './images/hospital-uniforms.jpg',
    heading: 'Private-Label & Custom Branding Solutions',
    subtitle: 'Build your own hospital supply brand via our audited Indian OEM manufacturing partners.',
    points: [
      'Custom hospital logo embroidery on OT scrubs & lab coats',
      'Private-label retail boxes for orthopedic braces & diagnostics',
      'Strict confidentiality and brand artwork protection',
      'End-to-end production timeline tracking'
    ]
  },
  {
    id: 'logistics',
    label: 'Export Coordination',
    icon: Ship,
    image: './images/sea-freight-export.jpg',
    heading: 'Hassle-Free Global Logistics & Documentation',
    subtitle: 'We streamline complex export procedures from our desk to your port.',
    points: [
      'Accurate HSN classification (9021, 9018, 3005, 4015, 6211, 3822)',
      'Compact moisture-barrier export-grade master cartons',
      'Seamless coordination with air courier & sea freight forwarders',
      'End-to-end milestone tracking from order to delivery'
    ]
  }
];

export default function WhyChooseUs({ onOpenRfqModal }) {
  const [activeTabId, setActiveTabId] = useState('portfolio');
  const activeTab = TABS.find((t) => t.id === activeTabId) || TABS[0];
  const ActiveIcon = activeTab.icon;

  return (
    <section id="why-choose-us" className="py-16 lg:py-24 bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Global Export Stats Strip (MedsPrimeHub Style) */}
        <Reveal>
          <div className="text-center max-w-3xl mx-auto mb-10">
            <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
              Trusted Global Export Partner
            </h2>
            <p className="mt-2.5 text-slate-600 text-sm sm:text-base">
              Supplying orthopedic supports, surgical consumables, hospital linen, and pocket diagnostics from licensed Indian manufacturers.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 sm:gap-0 bg-[#F4F7FA] rounded-3xl p-6 sm:py-8 border border-slate-200/70 mb-16">
            {[
              { value: '45', label: 'COUNTRIES SERVED' },
              { value: '12', label: 'YEARS OF EXPERIENCE' },
              { value: '500', label: 'BUSINESS CLIENTS' },
              { value: '29', label: 'CORE EXPORT SKUs' },
              { value: '100', label: 'ZERO EXPIRY LINES' }
            ].map((stat, idx) => (
              <div
                key={stat.label}
                className={`text-center px-3 ${
                  idx < 4 ? 'lg:border-r lg:border-slate-300/70' : 'col-span-2 sm:col-span-1'
                }`}
              >
                <div className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
                  {stat.value}
                  <span className="text-[#00a8cc]">+</span>
                </div>
                <div className="text-[10px] sm:text-[11px] font-bold tracking-widest text-slate-500 uppercase mt-1">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </Reveal>

        {/* Why Choose Us Heading */}
        <Reveal>
          <div className="text-center max-w-3xl mx-auto">
            <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
              Why Choose Us
            </h2>
            <p className="mt-3 text-slate-600 text-sm sm:text-base">
              Reliable sourcing. Qualified partners. Seamless international supply chains tailored to your market compliance needs.
            </p>
          </div>
        </Reveal>

        {/* Horizontal Pill Tab Bar */}
        <Reveal delay={80}>
          <div className="mt-8 bg-[#F4F7FA] p-2 rounded-2xl border border-slate-200/80 flex items-center gap-1.5 overflow-x-auto scrollbar-none">
            {TABS.map((tab) => {
              const Icon = tab.icon;
              const isActive = tab.id === activeTabId;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTabId(tab.id)}
                  className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold whitespace-nowrap transition-all flex-shrink-0 ${
                    isActive
                      ? 'bg-slate-900 text-white shadow-sm'
                      : 'text-slate-600 hover:bg-white hover:text-slate-900'
                  }`}
                >
                  <Icon className={`w-4 h-4 ${isActive ? 'text-[#00c2e8]' : 'text-slate-400'}`} />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>
        </Reveal>

        {/* 2-Column Split Panel (Left Image Card + Right 2x2 Checklist Card) */}
        <Reveal delay={140}>
          <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            {/* Left Image Card */}
            <div className="lg:col-span-5 bg-[#F4F7FA] rounded-3xl overflow-hidden border border-slate-200/80 min-h-[260px] sm:min-h-[340px] relative">
              <img
                src={activeTab.image}
                alt={activeTab.label}
                className="w-full h-full object-cover transition-all duration-500"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-slate-900/20 to-transparent flex items-end p-6">
                <div className="text-white">
                  <span className="text-[10px] font-extrabold uppercase tracking-widest text-[#00c2e8] bg-slate-950/70 px-3 py-1 rounded-full border border-white/15">
                    PharmaBridge Advantage
                  </span>
                  <div className="text-lg font-extrabold mt-2">{activeTab.label}</div>
                </div>
              </div>
            </div>

            {/* Right Checklist Card */}
            <div className="lg:col-span-7 bg-[#F4F7FA] rounded-3xl p-6 sm:p-8 border border-slate-200/80 flex flex-col justify-between">
              <div>
                <div className="inline-flex items-center gap-2 text-xs font-bold text-[#00a8cc] mb-2">
                  <ActiveIcon className="w-4 h-4" />
                  <span>{activeTab.label}</span>
                </div>

                <h3 className="text-xl sm:text-2xl font-extrabold text-slate-900 leading-snug">
                  {activeTab.heading}
                </h3>

                <p className="text-xs sm:text-sm text-slate-600 mt-2">
                  {activeTab.subtitle}
                </p>

                {/* 2x2 Checklist Grid */}
                <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {activeTab.points.map((pt, idx) => (
                    <div
                      key={idx}
                      className="bg-white rounded-2xl p-4 border border-slate-200/80 flex items-start gap-2.5 shadow-2xs"
                    >
                      <CheckCircle2 className="w-4 h-4 text-[#00a8cc] flex-shrink-0 mt-0.5" />
                      <span className="text-xs font-semibold text-slate-700 leading-relaxed">{pt}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Bottom CTAs */}
              <div className="mt-6 pt-5 border-t border-slate-200/80 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={onOpenRfqModal}
                  className="inline-flex items-center gap-2 bg-[#00a8cc] hover:bg-[#0092b3] text-white px-6 py-2.5 rounded-full text-xs font-bold shadow-md shadow-[#00a8cc]/20 transition-all"
                >
                  <span>Contact Us</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
                <a
                  href="#products"
                  className="inline-flex items-center gap-2 bg-white hover:bg-slate-100 text-slate-800 border border-slate-300 px-6 py-2.5 rounded-full text-xs font-bold transition-all"
                >
                  <span>Explore Products</span>
                </a>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

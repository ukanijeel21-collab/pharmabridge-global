import React from 'react';
import {
  Globe2,
  Navigation,
  MapPin,
  CheckCircle2,
  Anchor,
  PlaneTakeoff,
  ShieldCheck
} from 'lucide-react';

export default function GlobalPresence() {
  const regions = [
    {
      name: 'Europe & United Kingdom',
      hubs: 'Rotterdam, Hamburg, Felixstowe, Frankfurt Cargo City',
      status: 'Active CE MDR & GDP Supply',
      focus: 'Medical Disposables, Oncology APIs, EU Written Confirmation batches',
      countries: 'Germany, Netherlands, France, Italy, UK, Poland'
    },
    {
      name: 'Middle East & GCC',
      hubs: 'Jebel Ali (Dubai), Jeddah, Dammam, Doha',
      status: 'Fast-Track Sea / Air Corridors',
      focus: 'Hospital IV Cannulas, Antibiotics, Finished Formulations',
      countries: 'UAE, Saudi Arabia, Oman, Qatar, Kuwait, Jordan'
    },
    {
      name: 'Latin America (LATAM)',
      hubs: 'Santos, Callao, Manzanillo, Colon Free Trade Zone',
      status: 'Cold-Chain Container Routes',
      focus: 'Oncology therapeutics, Essential Medicines, Private Label Disposables',
      countries: 'Brazil, Mexico, Colombia, Peru, Chile, Panama'
    },
    {
      name: 'Africa (Sub-Saharan & North)',
      hubs: 'Durban, Mombasa, Lagos, Alexandria, Casablanca',
      status: 'Institutional & Ministry Supply',
      focus: 'WHO-Prequalified essential generics, Antimalarials, Gloves & Syringes',
      countries: 'South Africa, Kenya, Nigeria, Egypt, Ghana, Tanzania'
    },
    {
      name: 'Asia-Pacific & ASEAN',
      hubs: 'Singapore, Port Klang, Bangkok, Manila',
      status: 'High-Frequency Express Shipments',
      focus: 'Active Ingredients, Bulk Paracetamol DC, Hospital Consumables',
      countries: 'Vietnam, Philippines, Malaysia, Indonesia, Thailand'
    },
    {
      name: 'Central Asia & CIS',
      hubs: 'Tashkent, Almaty, Baku, Tbilisi',
      status: 'Direct Air & Multimodal Cargo',
      focus: 'Finished formulations with localized Russian/regional packaging',
      countries: 'Uzbekistan, Kazakhstan, Azerbaijan, Georgia'
    }
  ];

  return (
    <section id="global" className="py-16 lg:py-24 bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-50 border border-indigo-200 text-indigo-800 text-xs font-bold uppercase tracking-wider mb-3">
            <Globe2 className="w-3.5 h-3.5 text-indigo-600" />
            <span>Worldwide Pharmaceutical Corridors</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Global Presence & Logistics Corridors
          </h2>
          <p className="mt-4 text-slate-600 text-sm sm:text-base leading-relaxed">
            Consistently delivering pharmaceuticals and medical disposables to over 45 destination countries across 6 continents with temperature-monitored cold chains and accredited trade lines.
          </p>
        </div>

        {/* Departure Hubs Bar */}
        <div className="mt-10 bg-slate-50 p-5 rounded-2xl border border-slate-200 flex flex-wrap items-center justify-between gap-4 text-xs">
          <div className="flex items-center gap-2 font-bold text-slate-800">
            <Anchor className="w-4 h-4 text-sky-600" />
            <span>Major Sea Ports of Loading (India):</span>
            <span className="font-medium text-slate-600">Nhava Sheva (JNPT) • Mundra Port • Chennai Port</span>
          </div>
          <div className="flex items-center gap-2 font-bold text-slate-800">
            <PlaneTakeoff className="w-4 h-4 text-teal-600" />
            <span>Air Cargo Terminals:</span>
            <span className="font-medium text-slate-600">Mumbai (BOM) • Delhi (DEL) • Hyderabad (HYD)</span>
          </div>
        </div>

        {/* 6 Global Regions Grid */}
        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {regions.map((reg, idx) => (
            <div
              key={idx}
              className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm hover:shadow-md transition-all flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-base font-bold text-slate-900">{reg.name}</h3>
                  <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                    {reg.status}
                  </span>
                </div>

                <div className="space-y-2 text-xs text-slate-600 mt-3">
                  <div>
                    <strong className="text-slate-800">Primary Discharge Ports:</strong>
                    <p className="text-slate-500 mt-0.5">{reg.hubs}</p>
                  </div>
                  <div>
                    <strong className="text-slate-800">Dominant Products:</strong>
                    <p className="text-slate-500 mt-0.5">{reg.focus}</p>
                  </div>
                  <div>
                    <strong className="text-slate-800">Active Destinations:</strong>
                    <p className="text-slate-500 mt-0.5">{reg.countries}</p>
                  </div>
                </div>
              </div>

              <div className="mt-5 pt-3 border-t border-slate-100 flex items-center gap-1.5 text-[11px] font-semibold text-sky-600">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
                <span>Validated In-Country Clearance Support</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

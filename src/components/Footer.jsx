import React from 'react';
import Logo from './Logo';
import {
  ShieldCheck,
  Mail,
  MapPin,
  Globe2,
  FileCheck2,
  Phone,
  ArrowUpRight
} from 'lucide-react';

export default function Footer({ onOpenRfqModal }) {
  const officialEmail = 'ukanijeel21@gmail.com';

  return (
    <footer className="bg-slate-900 text-slate-300 pt-16 pb-24 sm:pb-12 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-slate-800">
          {/* Col 1 & 2: Brand & Positioning */}
          <div className="lg:col-span-2 space-y-4">
            <Logo size="large" variant="light" showTagline={true} />

            <p className="text-xs text-slate-400 leading-relaxed max-w-sm mt-3">
              PharmaBridge Global is an accredited international pharmaceutical exporter and contract manufacturing partner. We supply institutional healthcare networks, ministries of health, and overseas distributors with certified WHO-GMP formulations, high-purity APIs, and CE-marked medical disposables.
            </p>

            {/* Export Accreditations */}
            <div className="pt-2 flex flex-wrap gap-2 text-xs">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-800 border border-slate-700 text-emerald-400 font-semibold text-[11px]">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
                WHO-GMP Certified Consignments
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-800 border border-slate-700 text-sky-400 font-semibold text-[11px]">
                <Globe2 className="w-3 h-3 text-sky-400" />
                Exporting to 45+ Countries
              </span>
            </div>

            {/* Export Registrations */}
            <div className="text-[11px] text-slate-500 pt-1">
              <strong className="text-slate-400">Accreditations & Regulatory:</strong> DGFT (IEC Validated) • CBIC Customs Registered • PHARMEXCIL Registered Exporter
            </div>
          </div>

          {/* Col 3: Export Services */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white">
              Export Portfolios
            </h4>
            <ul className="space-y-2 text-xs text-slate-400">
              <li>
                <a href="#services" className="hover:text-white transition-colors">
                  Orthopedic Soft Goods (HSN 9021)
                </a>
              </li>
              <li>
                <a href="#products" className="hover:text-white transition-colors">
                  Surgical Consumables &amp; Disposables
                </a>
              </li>
              <li>
                <a href="#products" className="hover:text-white transition-colors">
                  Hospital Uniforms &amp; Linen
                </a>
              </li>
              <li>
                <a href="#products" className="hover:text-white transition-colors">
                  Pocket Diagnostics &amp; Rapid Kits
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-white transition-colors">
                  OEM &amp; Private Label Packaging
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-white transition-colors">
                  Custom Tender Sourcing
                </a>
              </li>
            </ul>
          </div>

          {/* Col 4: Trade Logistics & Compliance */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white">
              Trade &amp; Compliance
            </h4>
            <ul className="space-y-2 text-xs text-slate-400">
              <li>
                <a href="#incoterms" className="hover:text-white transition-colors">
                  Incoterms® 2020 Rules (FOB, CIF, DAP)
                </a>
              </li>
              <li>
                <a href="#incoterms" className="hover:text-white transition-colors">
                  Ambient Air &amp; Sea Freight Consolidation
                </a>
              </li>
              <li>
                <a href="#compliance" className="hover:text-white transition-colors">
                  ISO 13485 &amp; CE MDR Certification
                </a>
              </li>
              <li>
                <a href="#compliance" className="hover:text-white transition-colors">
                  Free Sale &amp; Quality Certificates
                </a>
              </li>
              <li>
                <a href="#global" className="hover:text-white transition-colors">
                  Port Departure Terminals
                </a>
              </li>
              <li>
                <button
                  onClick={onOpenRfqModal}
                  className="hover:text-[#00a8cc] transition-colors text-left flex items-center gap-1 text-[#00a8cc] font-semibold"
                >
                  <span>Instant Commercial Quote</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              </li>
            </ul>
          </div>

          {/* Col 5: Commercial Contact Desk */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white">
              Direct Export Desk
            </h4>
            <div className="space-y-2.5 text-xs text-slate-400">
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-sky-400 flex-shrink-0 mt-0.5" />
                <span>
                  International Trade Tower, Bandra Kurla Complex (BKC), Mumbai 400051, India
                </span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-teal-400 flex-shrink-0" />
                <a
                  href={`mailto:${officialEmail}?subject=Pharmaceutical%20Supply%20Inquiry`}
                  className="font-mono text-[#00c2e8] font-bold hover:underline"
                >
                  {officialEmail}
                </a>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-sky-400 flex-shrink-0" />
                <a href="tel:+919213620741" className="hover:text-white transition-colors font-medium">
                  +91 9213620741 (Call / WhatsApp)
                </a>
              </div>
            </div>

            <div className="pt-2 flex flex-col gap-2">
              <a
                href="https://wa.me/919213620741?text=Hello%20PharmaBridge%20Global%2C%20I%20would%20like%20to%20inquire%20about%20a%20pharmaceutical%20%2F%20medical%20supply%20quotation."
                target="_blank"
                rel="noopener noreferrer"
                className="w-full bg-emerald-600 hover:bg-emerald-500 text-white font-bold py-2.5 rounded-xl text-xs transition-colors flex items-center justify-center gap-1.5 shadow-sm"
              >
                <span>WhatsApp Export Desk</span>
              </a>
              <button
                onClick={onOpenRfqModal}
                className="w-full bg-[#00a8cc] hover:bg-[#0092b3] text-white font-bold py-2.5 rounded-xl text-xs transition-colors flex items-center justify-center gap-1.5 shadow-sm"
              >
                <Mail className="w-3.5 h-3.5" />
                <span>Send Formal Tender Inquiry</span>
              </button>
            </div>
          </div>
        </div>

        {/* Legal Regulatory Disclaimer */}
        <div className="py-6 border-b border-slate-800 text-[11px] text-slate-500 leading-relaxed">
          <p>
            <strong className="text-slate-400">Regulatory &amp; Trade Disclaimer:</strong> Product availability is subject to change based on target destination country registrations, regulatory clearances, and patent landscape. Listing of any molecule or medical consumable on this portal does not constitute an offer for sale in jurisdictions where such distribution would infringe third-party patents or statutory local restrictions. Buyers are responsible for verifying in-country marketing authorization and import permits. All quotations and commercial exchanges are executed under strict trade compliance and institutional confidentiality.
          </p>
        </div>

        {/* Bottom Bar */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <div>
            © {new Date().getFullYear()} PharmaBridge Global Ltd. All rights reserved.
          </div>
          <div className="flex items-center gap-4 text-xs">
            <span className="text-slate-400">Institutional B2B Pharmaceutical Export Portal</span>
            <span>•</span>
            <span className="text-emerald-400 font-semibold flex items-center gap-1">
              <ShieldCheck className="w-3.5 h-3.5" />
              Enterprise SSL 256-Bit Encrypted
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}

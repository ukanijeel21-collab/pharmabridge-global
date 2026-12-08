import React, { useState } from 'react';
import Logo from './Logo';
import {
  Menu,
  X,
  Send,
  ChevronDown,
  ArrowRight,
  ArrowUpRight,
  FlaskConical,
  Bandage,
  Stethoscope,
  Syringe,
  Scissors,
  Pill,
  Factory
} from 'lucide-react';

const PRODUCT_DROPDOWN_ITEMS = [
  {
    id: 'apis',
    title: 'API Solutions',
    desc: 'USDMF & CEP certified active pharmaceutical ingredients and intermediates.',
    count: '6 Active APIs',
    icon: FlaskConical
  },
  {
    id: 'wound_care',
    title: 'Wound-Care Products',
    desc: 'Sterile surgical gauze swabs, hydrocolloid dressings, and medical tapes.',
    count: '3 Product Lines',
    icon: Bandage
  },
  {
    id: 'disposables',
    title: 'Hospital Disposable Products',
    desc: 'Chemo-rated nitrile gloves, surgical latex gloves, N95 masks & SMS gowns.',
    count: '4 Product Lines',
    icon: Stethoscope
  },
  {
    id: 'syringes',
    title: 'Syringes & Injection Consumables',
    desc: '3-part Luer Lock syringes, zero-dead-space insulin syringes & IV sets.',
    count: '4 Product Lines',
    icon: Syringe
  },
  {
    id: 'devices',
    title: 'Surgical Instruments & Medical Devices',
    desc: 'Safety IV cannulas, CVC triple-lumen kits, endotracheal tubes & urine bags.',
    count: '4 Device Lines',
    icon: Scissors
  },
  {
    id: 'formulations',
    title: 'Finished Formulations',
    desc: 'WHO-GMP sterile injectables, cephalosporins, carbapenems & tablets.',
    count: '5 Formulations',
    icon: Pill
  },
  {
    id: 'contract_mfg',
    title: 'Contract & Private Label Mfg',
    desc: 'Turnkey OEM manufacturing, localized artwork, and Zone IVb dossiers.',
    count: '2 OEM Services',
    icon: Factory
  }
];

const RESOURCE_DROPDOWN_ITEMS = [
  { label: 'Why Choose Us', href: '#why-choose-us' },
  { label: 'Certifications & Compliance', href: '#compliance' },
  { label: 'Incoterms & Freight', href: '#incoterms' },
  { label: 'Export FAQs', href: '#faq' }
];

export default function Header({ rfqItemsCount = 0, onOpenRfqModal, onSelectCategory }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileProductsOpen, setMobileProductsOpen] = useState(false);
  const [productsMenuOpen, setProductsMenuOpen] = useState(false);
  const [resourcesMenuOpen, setResourcesMenuOpen] = useState(false);
  const [hoveredProduct, setHoveredProduct] = useState(PRODUCT_DROPDOWN_ITEMS[0]);

  const handleCategoryPick = (catId) => {
    if (onSelectCategory) {
      onSelectCategory(catId);
    }
    setProductsMenuOpen(false);
    setMobileMenuOpen(false);
    const el = document.getElementById('products');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-white/95 backdrop-blur-md border-b border-slate-100 shadow-xs transition-all">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20 gap-2">
          {/* Logo on Left */}
          <a href="#" className="min-w-0 flex-shrink group">
            <Logo size="default" />
          </a>

          {/* MedsPrimeHub-Style Center Rounded Floating Nav Pill with Hover Dropdowns */}
          <nav className="hidden lg:flex items-center gap-1 bg-slate-100/90 py-1.5 px-3 rounded-full border border-slate-200/70 shadow-xs relative">
            <a
              href="#"
              className="px-3.5 py-1.5 text-xs font-semibold text-[#00a8cc] bg-white rounded-full shadow-2xs transition-all"
            >
              Home
            </a>

            <a
              href="#services"
              className="px-3.5 py-1.5 text-xs font-semibold text-slate-700 hover:text-[#00a8cc] hover:bg-white rounded-full transition-all"
            >
              About Us
            </a>

            {/* Products Hover Dropdown (2-Column MedsPrimeHub Style) */}
            <div
              className="relative"
              onMouseEnter={() => setProductsMenuOpen(true)}
              onMouseLeave={() => setProductsMenuOpen(false)}
            >
              <button
                type="button"
                onClick={() => handleCategoryPick('all')}
                className={`flex items-center gap-1 px-3.5 py-1.5 text-xs font-semibold rounded-full transition-all ${
                  productsMenuOpen
                    ? 'text-[#00a8cc] bg-white shadow-2xs'
                    : 'text-slate-700 hover:text-[#00a8cc] hover:bg-white'
                }`}
              >
                <span>Products</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform duration-200 ${
                    productsMenuOpen ? 'rotate-180 text-[#00a8cc]' : ''
                  }`}
                />
              </button>

              {productsMenuOpen && (
                <div className="absolute left-1/2 -translate-x-1/2 top-full pt-2.5 w-[640px] z-50">
                  <div className="bg-white rounded-2xl shadow-2xl border border-slate-200 overflow-hidden grid grid-cols-12">
                    {/* Left Column: Category List */}
                    <div className="col-span-7 divide-y divide-slate-100 p-2">
                      {PRODUCT_DROPDOWN_ITEMS.map((item) => {
                        const isHovered = hoveredProduct.id === item.id;
                        return (
                          <button
                            key={item.id}
                            type="button"
                            onMouseEnter={() => setHoveredProduct(item)}
                            onClick={() => handleCategoryPick(item.id)}
                            className={`w-full text-left px-3.5 py-2.5 rounded-xl text-xs font-semibold flex items-center justify-between transition-colors ${
                              isHovered
                                ? 'bg-sky-50 text-[#00a8cc]'
                                : 'text-slate-700 hover:bg-slate-50'
                            }`}
                          >
                            <span>{item.title}</span>
                            <ArrowRight
                              className={`w-3.5 h-3.5 transition-opacity ${
                                isHovered ? 'opacity-100 text-[#00a8cc]' : 'opacity-0'
                              }`}
                            />
                          </button>
                        );
                      })}
                    </div>

                    {/* Right Column: Live Hovered Category Preview Card */}
                    <div className="col-span-5 bg-[#F4F7FA] p-5 border-l border-slate-100 flex flex-col justify-between">
                      <div>
                        <div className="w-12 h-12 rounded-2xl bg-white border border-slate-200 text-[#00a8cc] flex items-center justify-center shadow-xs mb-3">
                          {React.createElement(hoveredProduct.icon, { className: 'w-6 h-6' })}
                        </div>
                        <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#00a8cc]">
                          {hoveredProduct.count}
                        </span>
                        <h4 className="text-sm font-extrabold text-slate-900 mt-1">
                          {hoveredProduct.title}
                        </h4>
                        <p className="text-xs text-slate-600 mt-1.5 leading-relaxed">
                          {hoveredProduct.desc}
                        </p>
                      </div>

                      <button
                        type="button"
                        onClick={() => handleCategoryPick(hoveredProduct.id)}
                        className="mt-4 w-full flex items-center justify-between px-3.5 py-2 bg-white hover:bg-[#00a8cc] text-slate-800 hover:text-white rounded-xl border border-slate-200 text-xs font-bold transition-colors"
                      >
                        <span>Browse Category</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>

            <a
              href="#global"
              className="px-3.5 py-1.5 text-xs font-semibold text-slate-700 hover:text-[#00a8cc] hover:bg-white rounded-full transition-all"
            >
              Global Presence
            </a>

            {/* Resources Hover Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setResourcesMenuOpen(true)}
              onMouseLeave={() => setResourcesMenuOpen(false)}
            >
              <button
                type="button"
                className={`flex items-center gap-1 px-3.5 py-1.5 text-xs font-semibold rounded-full transition-all ${
                  resourcesMenuOpen
                    ? 'text-[#00a8cc] bg-white shadow-2xs'
                    : 'text-slate-700 hover:text-[#00a8cc] hover:bg-white'
                }`}
              >
                <span>Resources</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform duration-200 ${
                    resourcesMenuOpen ? 'rotate-180 text-[#00a8cc]' : ''
                  }`}
                />
              </button>

              {resourcesMenuOpen && (
                <div className="absolute left-0 top-full pt-2.5 w-60 z-50">
                  <div className="bg-white rounded-2xl shadow-xl border border-slate-200 divide-y divide-slate-100 p-1.5">
                    {RESOURCE_DROPDOWN_ITEMS.map((item) => (
                      <a
                        key={item.label}
                        href={item.href}
                        onClick={() => setResourcesMenuOpen(false)}
                        className="flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-semibold text-slate-700 hover:text-[#00a8cc] hover:bg-sky-50 transition-colors"
                      >
                        <span>{item.label}</span>
                        <ArrowUpRight className="w-3.5 h-3.5 text-slate-400" />
                      </a>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <a
              href="#contact"
              className="px-3.5 py-1.5 text-xs font-semibold text-slate-700 hover:text-[#00a8cc] hover:bg-white rounded-full transition-all"
            >
              Contact Desk
            </a>
          </nav>

          {/* Right Action Bar: Exact Vibrant Cyan Pill CTA Button */}
          <div className="hidden sm:flex items-center gap-3">
            <button
              onClick={onOpenRfqModal}
              className="relative flex items-center gap-2 bg-[#00a8cc] hover:bg-[#0092b3] text-white px-6 py-2.5 rounded-full text-xs font-bold shadow-md shadow-[#00a8cc]/20 transition-all hover:scale-105 active:scale-95"
            >
              <span>Contact Now</span>
              {rfqItemsCount > 0 && (
                <span className="flex items-center justify-center w-5 h-5 text-[10px] font-black text-[#00a8cc] bg-white rounded-full ml-1">
                  {rfqItemsCount}
                </span>
              )}
            </button>
          </div>

          {/* Mobile Menu & Quote Button */}
          <div className="flex items-center gap-1.5 sm:gap-2 lg:hidden flex-shrink-0">
            <button
              onClick={onOpenRfqModal}
              className="relative p-2 bg-[#00a8cc] text-white rounded-full shadow-sm"
              aria-label="Open Quote"
            >
              <Send className="w-4 h-4" />
              {rfqItemsCount > 0 && (
                <span className="absolute -top-1 -right-1 flex items-center justify-center w-5 h-5 text-[10px] font-black text-white bg-emerald-500 rounded-full border-2 border-white">
                  {rfqItemsCount}
                </span>
              )}
            </button>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-slate-700 hover:text-slate-900 hover:bg-slate-100 rounded-xl transition-colors"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer with Expandable Products Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-slate-200 bg-white px-4 pt-3 pb-6 shadow-xl max-h-[82vh] overflow-y-auto">
          <div className="space-y-1">
            <a
              href="#"
              onClick={() => setMobileMenuOpen(false)}
              className="block px-3.5 py-2.5 rounded-xl text-sm font-bold text-slate-700 hover:bg-sky-50 hover:text-[#00a8cc]"
            >
              Home
            </a>
            <a
              href="#services"
              onClick={() => setMobileMenuOpen(false)}
              className="block px-3.5 py-2.5 rounded-xl text-sm font-bold text-slate-700 hover:bg-sky-50 hover:text-[#00a8cc]"
            >
              About Us
            </a>

            {/* Mobile Products Accordion */}
            <div>
              <button
                type="button"
                onClick={() => setMobileProductsOpen(!mobileProductsOpen)}
                className="w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-bold text-slate-700 hover:bg-sky-50 hover:text-[#00a8cc]"
              >
                <span>Products</span>
                <ChevronDown
                  className={`w-4 h-4 transition-transform ${mobileProductsOpen ? 'rotate-180 text-[#00a8cc]' : ''}`}
                />
              </button>
              {mobileProductsOpen && (
                <div className="pl-4 pr-2 py-1 space-y-1 border-l-2 border-[#00a8cc]/30 ml-4">
                  {PRODUCT_DROPDOWN_ITEMS.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => handleCategoryPick(item.id)}
                      className="w-full text-left px-3 py-2 rounded-lg text-xs font-semibold text-slate-600 hover:text-[#00a8cc] hover:bg-sky-50 flex items-center gap-2"
                    >
                      <ArrowRight className="w-3 h-3 text-[#00a8cc]" />
                      <span>{item.title}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>

            <a
              href="#why-choose-us"
              onClick={() => setMobileMenuOpen(false)}
              className="block px-3.5 py-2.5 rounded-xl text-sm font-bold text-slate-700 hover:bg-sky-50 hover:text-[#00a8cc]"
            >
              Why Choose Us
            </a>
            <a
              href="#global"
              onClick={() => setMobileMenuOpen(false)}
              className="block px-3.5 py-2.5 rounded-xl text-sm font-bold text-slate-700 hover:bg-sky-50 hover:text-[#00a8cc]"
            >
              Global Presence
            </a>
            <a
              href="#compliance"
              onClick={() => setMobileMenuOpen(false)}
              className="block px-3.5 py-2.5 rounded-xl text-sm font-bold text-slate-700 hover:bg-sky-50 hover:text-[#00a8cc]"
            >
              Certifications
            </a>
            <a
              href="#contact"
              onClick={() => setMobileMenuOpen(false)}
              className="block px-3.5 py-2.5 rounded-xl text-sm font-bold text-slate-700 hover:bg-sky-50 hover:text-[#00a8cc]"
            >
              Contact Desk
            </a>
          </div>

          <div className="mt-4 pt-4 border-t border-slate-200">
            <button
              onClick={() => {
                onOpenRfqModal();
                setMobileMenuOpen(false);
              }}
              className="w-full flex items-center justify-center gap-2 py-3 rounded-full text-xs font-extrabold bg-[#00a8cc] text-white shadow-md"
            >
              <span>Contact Now ({rfqItemsCount} items)</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
}

import React, { useState, useMemo, useEffect } from 'react';
import { RFQ_INCOTERMS, RFQ_PRODUCT_CATEGORIES } from '../data/rfqOptions';
import DestinationPortInput from './DestinationPortInput';
import { products, categories } from '../data/products';
import Reveal from './Reveal';
import {
  Search,
  Plus,
  Check,
  Package,
  Pill,
  ArrowRight,
  Download,
  User,
  Mail,
  Phone,
  Globe2,
  Building2,
  ChevronDown,
  ChevronUp,
  ChevronLeft,
  ChevronRight,
  CheckCircle2,
  Trash2
} from 'lucide-react';

const COUNTRIES = [
  'India',
  'United Arab Emirates',
  'United States',
  'United Kingdom',
  'Germany',
  'Saudi Arabia',
  'Singapore',
  'Nigeria',
  'Kenya',
  'South Africa',
  'Brazil',
  'Mexico',
  'Philippines',
  'Vietnam',
  'Indonesia',
  'Australia',
  'Canada',
  'Other'
];

const DIAL_CODES = ['+91', '+971', '+1', '+44', '+49', '+966', '+65', '+234', '+254', '+27', '+55', '+61'];
const ITEMS_PER_PAGE = 9;

export default function ProductCatalog({
  rfqItems,
  onToggleRfqItem,
  onRemoveRfqItem,
  onOpenRfqModal,
  selectedCategory,
  onSelectCategory
}) {
  const [selectedLetter, setSelectedLetter] = useState('ALL');
  const [searchQuery, setSearchQuery] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [activeProductModal, setActiveProductModal] = useState(null);

  // Embedded Left Sidebar RFQ Form State (MedsPrimeHub /products/api-solutions style)
  const [reqExpanded, setReqExpanded] = useState(true);
  const [devExpanded, setDevExpanded] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [emailSent, setEmailSent] = useState(false);
  const [generatedPdf, setGeneratedPdf] = useState(null);
  const [validationError, setValidationError] = useState('');
  const lastSubmittedAtRef = React.useRef(0);
  const [formData, setFormData] = useState({
    fullName: '',
    workEmail: '',
    dialCode: '+91',
    phone: '',
    country: '',
    companyName: '',
    productCategory: '',
    incoterm: 'FOB',
    estimatedQuantity: '',
    notes: '',
    developmentTimeline: '',
    websiteHoneypot: ''
  });

  useEffect(() => {
    setCurrentPage(1);
  }, [selectedCategory, selectedLetter, searchQuery]);

  const handleDownloadCatalog = async () => {
    const { generateCatalogPdf } = await import('../utils/pdfGenerator');
    generateCatalogPdf(products);
  };

  const activeCategoryObj = categories.find((c) => c.id === selectedCategory) || categories[0];

  const filteredProducts = useMemo(() => {
    return products.filter((p) => {
      const matchesCategory = selectedCategory === 'all' || p.category === selectedCategory;
      const matchesLetter =
        selectedLetter === 'ALL' || p.name.toUpperCase().startsWith(selectedLetter);
      const q = searchQuery.toLowerCase();
      const matchesSearch =
        !searchQuery ||
        p.name.toLowerCase().includes(q) ||
        p.subtitle?.toLowerCase().includes(q) ||
        p.hsnCode?.toLowerCase().includes(q) ||
        p.tags?.some((t) => t.toLowerCase().includes(q));

      return matchesCategory && matchesLetter && matchesSearch;
    });
  }, [selectedCategory, selectedLetter, searchQuery]);

  const totalPages = Math.max(1, Math.ceil(filteredProducts.length / ITEMS_PER_PAGE));
  const paginatedProducts = filteredProducts.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  );

  const sanitize = (str) => String(str || '').replace(/[<>]/g, '').trim();

  const handleSidebarSubmit = async (e) => {
    e.preventDefault();
    if (formData.websiteHoneypot) return;

    const { validateInquiryInputs, submitInquiry, SUBMISSION_COOLDOWN_MS } = await import('../utils/inquirySubmit');
    if (Date.now() - lastSubmittedAtRef.current < SUBMISSION_COOLDOWN_MS) {
      setValidationError('Please wait a few seconds before submitting again.');
      return;
    }

    const err = validateInquiryInputs({
      fullName: formData.fullName,
      email: formData.workEmail,
      phone: formData.phone,
      companyName: formData.companyName,
      notes: formData.notes
    });
    if (err) {
      setValidationError(err);
      return;
    }

    setValidationError('');
    setIsSubmitting(true);
    const ref = 'PBG-' + Date.now().toString(36).toUpperCase();

    const { generateRFQPdf } = await import('../utils/pdfGenerator');
    const pdfObj = generateRFQPdf({
      referenceId: ref,
      formData,
      rfqItems,
      itemQuantities: {}
    });
    const pdfBase64 = pdfObj.doc.output('datauristring').split(',')[1] || '';
    setGeneratedPdf(pdfObj);

    const selectedProductsSummary =
      rfqItems.length > 0
        ? rfqItems.map((item) => `${item.name} (${item.moq || 'Standard MOQ'})`).join('; ')
        : `${formData.productCategory} Inquiry`;

    const result = await submitInquiry({
      inquiryType: 'Request for Quotation',
      referenceId: ref,
      fullName: sanitize(formData.fullName),
      email: sanitize(formData.workEmail),
      phone: `${formData.dialCode} ${sanitize(formData.phone)}`,
      country: sanitize(formData.country),
      companyName: sanitize(formData.companyName),
      incoterm: formData.incoterm,
      selectedProducts: selectedProductsSummary,
      estimatedQuantity: sanitize(formData.estimatedQuantity),
      subject: `RFQ - ${sanitize(formData.companyName)}`,
      notes: sanitize(formData.notes),
      developmentTimeline: sanitize(formData.developmentTimeline),
      channel: 'Email (PDF)',
      pdfFilename: pdfObj.filename,
      pdfBase64,
      websiteHoneypot: formData.websiteHoneypot
    });
    const apiEmailSent = Boolean(result && result.emailSent);

    lastSubmittedAtRef.current = Date.now();
    setEmailSent(apiEmailSent);
    setIsSubmitting(false);
    setSubmitted(true);
    if (!apiEmailSent) {
      pdfObj.doc.save(pdfObj.filename);
    }
  };

  const getCategoryLabel = (cat) => {
    const map = {
      orthopedic: 'Orthopedic Soft Goods (HSN 9021)',
      consumables: 'Surgical Consumables & Disposables',
      uniforms: 'Hospital Uniforms & Linen',
      diagnostics: 'Pocket Diagnostics & Rapid Kits'
    };
    return map[cat] || 'Medical & Hospital Supplies';
  };

  return (
    <section id="products" className="py-16 lg:py-24 bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* 1. MedsPrimeHub-Style Page Header Row + Breadcrumb + Download Brochure */}
        <Reveal>
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-slate-100">
            <div>
              <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
                {selectedCategory === 'all'
                  ? 'Medical Devices, Disposables & Hospital Supplies'
                  : activeCategoryObj.name}
              </h2>
              <nav aria-label="breadcrumb" className="mt-2 flex items-center gap-1.5 text-xs text-slate-500">
                <a href="#" className="hover:text-[#00a8cc] transition-colors">
                  Home
                </a>
                <span>/</span>
                <button
                  type="button"
                  onClick={() => onSelectCategory('all')}
                  className="hover:text-[#00a8cc] transition-colors"
                >
                  products
                </button>
                <span>/</span>
                <span className="font-semibold text-slate-800">{activeCategoryObj.name}</span>
              </nav>
            </div>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5">
              <button
                type="button"
                onClick={handleDownloadCatalog}
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full border-2 border-[#00a8cc] text-[#00a8cc] hover:bg-[#00a8cc] hover:text-white text-xs font-bold transition-all"
              >
                <Download className="w-4 h-4" />
                <span>Download Brochure</span>
              </button>

              {rfqItems.length > 0 && (
                <button
                  type="button"
                  onClick={onOpenRfqModal}
                  className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold transition-all"
                >
                  <span>RFQ Basket ({rfqItems.length})</span>
                </button>
              )}
            </div>
          </div>
        </Reveal>

        {/* 2. Search Input & A-Z Filter Bar (Exact MedsPrimeHub Style) */}
        <Reveal delay={60}>
          <div className="mt-6 space-y-4">
            {/* Pill Search Box */}
            <div className="relative">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search by product name, HSN code (e.g. 9021, 9018), or category"
                className="w-full pl-5 pr-12 py-3.5 bg-white border-2 border-[#00a8cc]/60 focus:border-[#00a8cc] rounded-full text-xs sm:text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-4 focus:ring-[#00a8cc]/10 transition-all"
              />
              {searchQuery ? (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  className="absolute right-11 top-1/2 -translate-y-1/2 text-xs text-slate-400 hover:text-slate-700 font-bold px-2"
                >
                  ×
                </button>
              ) : null}
              <Search className="w-4 h-4 text-slate-500 absolute right-5 top-1/2 -translate-y-1/2 pointer-events-none" />
            </div>

            {/* Category Tabs */}
            <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none">
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => onSelectCategory(cat.id)}
                  className={`px-3.5 py-2 rounded-full text-xs font-bold whitespace-nowrap transition-all ${
                    selectedCategory === cat.id
                      ? 'bg-[#00a8cc] text-white shadow-sm'
                      : 'bg-[#F4F7FA] text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  {cat.name}
                </button>
              ))}
            </div>

            {/* A-Z Letter Filter Row + Show All */}
            <div className="flex items-center justify-between gap-3 border-b border-slate-100 pb-3">
              <div className="flex items-center gap-1 overflow-x-auto scrollbar-none">
                {'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('').map((letter) => (
                  <button
                    key={letter}
                    type="button"
                    onClick={() => setSelectedLetter(letter)}
                    className={`w-7 h-7 flex items-center justify-center rounded-lg text-xs font-bold flex-shrink-0 transition-colors ${
                      selectedLetter === letter
                        ? 'bg-[#00a8cc] text-white'
                        : 'text-slate-600 hover:text-[#00a8cc] hover:bg-sky-50'
                    }`}
                  >
                    {letter}
                  </button>
                ))}
              </div>
              <button
                type="button"
                onClick={() => {
                  setSelectedLetter('ALL');
                  setSearchQuery('');
                }}
                className="text-xs font-bold text-[#00a8cc] hover:underline whitespace-nowrap flex-shrink-0"
              >
                Show all
              </button>
            </div>
          </div>
        </Reveal>

        {/* 3. Two-Column Layout: Left Sidebar RFQ Form + Right 3-Column Product Cards */}
        <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* LEFT SIDEBAR: Embedded Request for Quotation Card */}
          <div className="lg:col-span-4 order-2 lg:order-1">
            <Reveal delay={80}>
              <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-lg shadow-slate-200/60">
                {!submitted ? (
                  <div>
                    <h3 className="text-lg font-extrabold text-slate-900">
                      Request for Quotation
                    </h3>
                    <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                      Share your requirements and our team will respond with commercial and documentation support.
                    </p>

                    {/* Basket items preview if any */}
                    {rfqItems.length > 0 && (
                      <div className="mt-4 p-3 bg-[#F4F7FA] rounded-2xl border border-slate-200/80 space-y-1.5">
                        <div className="text-[11px] font-bold text-slate-700">
                          Selected Products ({rfqItems.length}):
                        </div>
                        {rfqItems.map((item) => (
                          <div key={item.id} className="flex items-center justify-between gap-2 text-[11px] bg-white px-2.5 py-1.5 rounded-lg border border-slate-200/70">
                            <span className="truncate font-semibold text-slate-800">{item.name}</span>
                            {onRemoveRfqItem && (
                              <button
                                type="button"
                                onClick={() => onRemoveRfqItem(item.id)}
                                className="text-slate-400 hover:text-rose-600"
                              >
                                <Trash2 className="w-3 h-3" />
                              </button>
                            )}
                          </div>
                        ))}
                      </div>
                    )}

                    <form onSubmit={handleSidebarSubmit} className="mt-4 space-y-3.5">
                      <input
                        type="text"
                        name="website"
                        tabIndex="-1"
                        autoComplete="off"
                        value={formData.websiteHoneypot}
                        onChange={(e) => setFormData({ ...formData, websiteHoneypot: e.target.value })}
                        style={{ position: 'absolute', left: '-9999px', width: '1px', height: '1px', opacity: 0, pointerEvents: 'none' }}
                        aria-hidden="true"
                      />

                      {validationError && (
                        <div className="p-2.5 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-[11px] font-semibold">
                          {validationError}
                        </div>
                      )}

                      <div>
                        <label className="block text-[11px] font-bold text-slate-700 mb-1">
                          Full Name
                        </label>
                        <div className="relative">
                          <User className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                          <input
                            type="text"
                            required
                            maxLength={120}
                            value={formData.fullName}
                            onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                            placeholder="Full Name"
                            className="w-full pl-9 pr-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 focus:border-[#00a8cc] focus:outline-none"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-[11px] font-bold text-slate-700 mb-1">
                          Work Email
                        </label>
                        <div className="relative">
                          <Mail className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                          <input
                            type="email"
                            required
                            maxLength={150}
                            value={formData.workEmail}
                            onChange={(e) => setFormData({ ...formData, workEmail: e.target.value })}
                            placeholder="Work Email"
                            className="w-full pl-9 pr-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 focus:border-[#00a8cc] focus:outline-none"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-[11px] font-bold text-slate-700 mb-1">
                          Phone Number
                        </label>
                        <div className="flex gap-1.5">
                          <select
                            value={formData.dialCode}
                            onChange={(e) => setFormData({ ...formData, dialCode: e.target.value })}
                            className="w-16 px-1.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold text-slate-700 focus:border-[#00a8cc] focus:outline-none"
                          >
                            {DIAL_CODES.map((c) => (
                              <option key={c} value={c}>
                                {c}
                              </option>
                            ))}
                          </select>
                          <div className="relative flex-1">
                            <Phone className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                            <input
                              type="tel"
                              required
                              maxLength={30}
                              value={formData.phone}
                              onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                              placeholder="Phone Number"
                              className="w-full pl-9 pr-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 focus:border-[#00a8cc] focus:outline-none"
                            />
                          </div>
                        </div>
                      </div>

                      <DestinationPortInput
                        variant="sidebar"
                        value={formData.country}
                        onChange={(val) => setFormData({ ...formData, country: val })}
                      />

                      <div>
                        <label className="block text-[11px] font-bold text-slate-700 mb-1">
                          Company Name
                        </label>
                        <div className="relative">
                          <Building2 className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                          <input
                            type="text"
                            required
                            maxLength={150}
                            value={formData.companyName}
                            onChange={(e) => setFormData({ ...formData, companyName: e.target.value })}
                            placeholder="Company Name"
                            className="w-full pl-9 pr-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 focus:border-[#00a8cc] focus:outline-none"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-[11px] font-bold text-slate-700 mb-1">
                          Product Category *
                        </label>
                        <select
                          required
                          value={formData.productCategory}
                          onChange={(e) => setFormData({ ...formData, productCategory: e.target.value })}
                          className={`w-full px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:border-[#00a8cc] focus:outline-none ${
                            formData.productCategory ? 'text-slate-800' : 'text-slate-400'
                          }`}
                        >
                          <option value="" disabled>
                            Select Product Category *
                          </option>
                          {RFQ_PRODUCT_CATEGORIES.map((cat) => (
                            <option key={cat} value={cat} className="text-slate-800">
                              {cat}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label className="block text-[11px] font-bold text-slate-700 mb-1">
                          Shipping Terms (Incoterms)
                        </label>
                        <select
                          value={formData.incoterm}
                          onChange={(e) => setFormData({ ...formData, incoterm: e.target.value })}
                          className="w-full px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 focus:border-[#00a8cc] focus:outline-none"
                        >
                          {RFQ_INCOTERMS.map((term) => (
                            <option key={term.value} value={term.value}>
                              {term.label}
                            </option>
                          ))}
                        </select>
                      </div>

                      {/* Accordion 1: Requirement Details */}
                      <div className="border border-slate-200 rounded-xl overflow-hidden">
                        <button
                          type="button"
                          onClick={() => setReqExpanded(!reqExpanded)}
                          className="w-full flex items-center justify-between px-3.5 py-2.5 bg-slate-50 text-xs font-bold text-slate-800"
                        >
                          <span>API / Product Requirement Details</span>
                          {reqExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                        </button>
                        {reqExpanded && (
                          <div className="p-3 space-y-2.5 bg-white">
                            <input
                              type="text"
                              required
                              maxLength={120}
                              value={formData.estimatedQuantity}
                              onChange={(e) => setFormData({ ...formData, estimatedQuantity: e.target.value })}
                              placeholder="Estimated annual quantity *"
                              className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-xs text-slate-800 focus:border-[#00a8cc] focus:outline-none"
                            />
                            <textarea
                              rows="3"
                              required
                              maxLength={2000}
                              value={formData.notes}
                              onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                              placeholder="Technical / packaging / documentation notes *"
                              className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-xs text-slate-800 focus:border-[#00a8cc] focus:outline-none"
                            />
                          </div>
                        )}
                      </div>

                      {/* Accordion 2: Development Details */}
                      <div className="border border-slate-200 rounded-xl overflow-hidden">
                        <button
                          type="button"
                          onClick={() => setDevExpanded(!devExpanded)}
                          className="w-full flex items-center justify-between px-3.5 py-2.5 bg-slate-50 text-xs font-bold text-slate-800"
                        >
                          <span>Development Details</span>
                          {devExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                        </button>
                        {devExpanded && (
                          <div className="p-3 bg-white">
                            <input
                              type="text"
                              maxLength={200}
                              value={formData.developmentTimeline}
                              onChange={(e) => setFormData({ ...formData, developmentTimeline: e.target.value })}
                              placeholder="Target development / launch timeline"
                              className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-xs text-slate-800 focus:border-[#00a8cc] focus:outline-none"
                            />
                          </div>
                        )}
                      </div>

                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className="w-full py-3 bg-[#00a8cc] hover:bg-[#0092b3] disabled:opacity-60 text-white rounded-full text-xs font-bold shadow-md shadow-[#00a8cc]/20 transition-all"
                      >
                        {isSubmitting ? 'Sending Official PDF...' : 'Request Bulk FOB Quote'}
                      </button>
                    </form>
                  </div>
                ) : (
                  <div className="text-center py-6 space-y-3">
                    <div className="w-12 h-12 rounded-2xl bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
                      <CheckCircle2 className="w-6 h-6" />
                    </div>
                    <h4 className="text-base font-extrabold text-slate-900">
                      {emailSent ? 'Quotation PDF Sent!' : 'Quotation PDF Ready'}
                    </h4>
                    <p className="text-xs text-slate-600">
                      {emailSent
                        ? `Your official quotation PDF (${generatedPdf?.filename}) has been sent to our export desk.`
                        : `Your quotation PDF (${generatedPdf?.filename}) has been saved.`}
                    </p>
                    <div className="flex flex-col gap-2 pt-2">
                      <button
                        type="button"
                        onClick={() => generatedPdf && generatedPdf.doc.save(generatedPdf.filename)}
                        className="w-full py-2.5 bg-slate-900 text-white rounded-full text-xs font-bold"
                      >
                        Download Official PDF
                      </button>
                      <button
                        type="button"
                        onClick={() => setSubmitted(false)}
                        className="w-full py-2 text-xs font-semibold text-slate-600 hover:underline"
                      >
                        Submit Another Inquiry
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </Reveal>
          </div>

          {/* RIGHT MAIN COLUMN: Product Count + 3-Col Clean Cards Grid + Pagination */}
          <div className="lg:col-span-8 order-1 lg:order-2">
            <div className="flex items-center justify-between text-xs text-slate-600 mb-4">
              <span>
                Showing <strong className="text-slate-900">{paginatedProducts.length}</strong> of{' '}
                <strong className="text-slate-900">{filteredProducts.length}</strong> products
              </span>
              {selectedLetter !== 'ALL' && (
                <span className="text-[11px] font-bold text-[#00a8cc]">
                  Filter: Starts with &ldquo;{selectedLetter}&rdquo;
                </span>
              )}
            </div>

            {paginatedProducts.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                {paginatedProducts.map((product, index) => {
                  const isAdded = rfqItems.some((item) => item.id === product.id);
                  return (
                    <Reveal key={product.id} delay={(index % 3) * 60}>
                      <div
                        onClick={() => setActiveProductModal(product)}
                        className="h-full bg-[#F4F7FA] hover:bg-white rounded-2xl p-5 border border-slate-200/70 hover:border-[#00a8cc]/50 hover:shadow-lg hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between cursor-pointer group min-h-[168px]"
                      >
                        <div>
                          <h5 className="text-sm font-extrabold text-slate-900 group-hover:text-[#00a8cc] transition-colors leading-snug">
                            {product.name}
                          </h5>
                          <p className="text-[11px] text-slate-500 mt-1">
                            {getCategoryLabel(product.category)}
                          </p>
                          {(product.hsnCode || product.moq) && (
                            <p className="text-[10.5px] font-mono text-slate-400 mt-2 truncate">
                              {product.hsnCode ? `HSN: ${product.hsnCode}` : ''} {product.moq ? `• MOQ: ${product.moq}` : ''}
                            </p>
                          )}
                        </div>

                        <div className="mt-5 pt-3 border-t border-slate-200/70 flex items-center justify-between">
                          <span className="inline-flex items-center gap-1.5 text-[11px] font-bold text-slate-600">
                            <Pill className="w-3.5 h-3.5 text-[#00a8cc]" />
                            <span>{isAdded ? 'In RFQ' : 'Active'}</span>
                          </span>

                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              setActiveProductModal(product);
                            }}
                            className="w-8 h-8 rounded-full bg-[#00a8cc] group-hover:bg-[#0092b3] text-white flex items-center justify-center shadow-sm transition-transform group-hover:translate-x-0.5"
                            aria-label={`View ${product.name}`}
                          >
                            <ArrowRight className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    </Reveal>
                  );
                })}
              </div>
            ) : (
              <div className="text-center py-12 bg-[#F4F7FA] rounded-2xl border border-dashed border-slate-300">
                <Package className="w-10 h-10 text-slate-400 mx-auto mb-3" />
                <h4 className="text-base font-bold text-slate-800">No matching products found</h4>
                <p className="text-xs text-slate-500 mt-1 max-w-sm mx-auto">
                  We provide custom sourcing for unlisted molecules and hospital supplies. Use the Request for Quotation form on the left.
                </p>
              </div>
            )}

            {/* Pagination (MedsPrimeHub Style) */}
            {totalPages > 1 && (
              <div className="mt-8 flex items-center justify-end gap-1.5">
                <button
                  type="button"
                  disabled={currentPage === 1}
                  onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                  className="w-8 h-8 rounded-full flex items-center justify-center border border-slate-200 text-slate-600 disabled:opacity-40 hover:bg-slate-100"
                  aria-label="Previous page"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                  <button
                    key={page}
                    type="button"
                    onClick={() => setCurrentPage(page)}
                    className={`w-8 h-8 rounded-full text-xs font-bold flex items-center justify-center transition-colors ${
                      currentPage === page
                        ? 'border-2 border-slate-900 text-slate-900 bg-white'
                        : 'text-slate-600 hover:bg-slate-100'
                    }`}
                  >
                    {page}
                  </button>
                ))}
                <button
                  type="button"
                  disabled={currentPage === totalPages}
                  onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                  className="w-8 h-8 rounded-full flex items-center justify-center border border-slate-200 text-slate-600 disabled:opacity-40 hover:bg-slate-100"
                  aria-label="Next page"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            )}
          </div>
        </div>

        {/* 4. Full-Width Disclaimer (Exact MedsPrimeHub Style) */}
        <Reveal delay={100}>
          <div className="mt-14 pt-8 border-t border-slate-200">
            <h4 className="text-sm font-extrabold text-slate-900">Disclaimer</h4>
            <p className="text-xs text-slate-500 mt-2 leading-relaxed">
              Product availability is subject to change and may vary by market, regulatory approvals, and supply conditions. Listing of a product does not constitute an offer for sale in jurisdictions where such sale would infringe local laws, patents, or regulatory requirements. Buyers are responsible for verifying patent status, import permissions, and compliance with applicable regulations before placing orders. Contact PharmaBridge Global for current commercial availability, documentation support, and sourcing guidance.
            </p>
          </div>
        </Reveal>
      </div>

      {/* Product Specification Modal */}
      {activeProductModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-2xl w-full p-6 sm:p-8 shadow-2xl border border-slate-200 relative max-h-[90vh] overflow-y-auto">
            <button
              onClick={() => setActiveProductModal(null)}
              className="absolute top-5 right-5 text-slate-400 hover:text-slate-600 p-1.5 rounded-full hover:bg-slate-100 text-lg font-bold"
            >
              ✕
            </button>

            <span className="text-[11px] font-extrabold text-[#00a8cc] uppercase tracking-wider bg-sky-50 px-3 py-1 rounded-full border border-sky-200">
              {getCategoryLabel(activeProductModal.category)}
            </span>

            <h3 className="text-2xl font-extrabold text-slate-900 mt-3">
              {activeProductModal.name}
            </h3>
            <p className="text-sm text-slate-500 mt-1">{activeProductModal.subtitle}</p>

            <p className="text-xs sm:text-sm text-slate-600 mt-4 leading-relaxed">
              {activeProductModal.description}
            </p>

            {/* Detailed Metadata Grid */}
            <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              {Object.entries(activeProductModal)
                .filter(([key]) => !['id', 'category', 'name', 'subtitle', 'description', 'tags', 'image'].includes(key))
                .map(([key, val]) => (
                  <div key={key} className="bg-slate-50 p-3 rounded-xl border border-slate-200/80">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">
                      {key.replace(/([A-Z])/g, ' $1')}
                    </span>
                    <span className="font-semibold text-slate-800 mt-0.5 block">
                      {String(val)}
                    </span>
                  </div>
                ))}
            </div>

            {/* Sea Freight Carton & Container Readiness */}
            <div className="mt-4 bg-sky-50/70 border border-sky-200/80 rounded-xl p-3.5 text-xs text-slate-700 space-y-1">
              <div className="font-bold text-sky-900">
                Sea Freight Carton &amp; Container Readiness
              </div>
              <p className="text-[11px] text-slate-600 leading-relaxed">
                Eligible for mixed-SKU consolidation in LCL &amp; 20ft/40ft FCL containers. Master export carton dimensions, units/carton, gross weight, and CBM are included in your formal proforma quote.
              </p>
            </div>

            <div className="mt-6 pt-4 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => {
                  onToggleRfqItem(activeProductModal);
                  setActiveProductModal(null);
                }}
                className="flex-1 sm:flex-none flex items-center justify-center gap-2 bg-[#00a8cc] hover:bg-[#0092b3] text-white px-6 py-2.5 rounded-full text-xs font-bold shadow-md"
              >
                {rfqItems.some((i) => i.id === activeProductModal.id) ? (
                  <>
                    <Check className="w-4 h-4" />
                    <span>Added to RFQ Basket</span>
                  </>
                ) : (
                  <>
                    <Plus className="w-4 h-4" />
                    <span>Add to RFQ Basket</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={() => setActiveProductModal(null)}
                className="px-4 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-100 rounded-full"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

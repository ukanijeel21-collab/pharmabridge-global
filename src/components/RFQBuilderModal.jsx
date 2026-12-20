import React, { useState, useRef } from 'react';
import { RFQ_INCOTERMS, RFQ_PRODUCT_CATEGORIES } from '../data/rfqOptions';
import DestinationPortInput from './DestinationPortInput';
import {
  FileText,
  Trash2,
  CheckCircle2,
  Download,
  ChevronDown,
  ChevronUp,
  Mail,
  ExternalLink,
  ShieldCheck,
  MessageCircle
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
  'France',
  'Spain',
  'Other'
];

const DIAL_CODES = ['+91', '+971', '+1', '+44', '+49', '+966', '+65', '+234', '+254', '+27', '+55', '+61'];

export default function RFQBuilderModal({
  isOpen,
  onClose,
  rfqItems,
  onRemoveItem,
  onClearAll
}) {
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
    websiteHoneypot: '' // Invisible anti-bot spam trap
  });

  const [itemQuantities, setItemQuantities] = useState({});
  const [reqExpanded, setReqExpanded] = useState(true);
  const [devExpanded, setDevExpanded] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [emailSent, setEmailSent] = useState(false);
  const [referenceId, setReferenceId] = useState('');
  const [generatedPdf, setGeneratedPdf] = useState(null);
  const [validationError, setValidationError] = useState('');
  const modalBodyRef = useRef(null);
  const lastSubmittedAtRef = useRef(0);

  React.useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const targetEmail = 'ukanijeel21@gmail.com';
  const targetWhatsApp = '919213620741';

  const handleQuantityChange = (id, val) => {
    setItemQuantities((prev) => ({ ...prev, [id]: val }));
  };

  const sanitize = (str) => String(str || '').replace(/[<>]/g, '').trim();

  const buildPlainTextSummary = () => {
    const itemsList = rfqItems.length > 0
      ? rfqItems.map((item, idx) => `${idx + 1}. ${item.name} (${item.grade || item.compliance || 'Standard'}) - Qty: ${sanitize(itemQuantities[item.id] || item.moq || 'Standard MOQ')}`).join('\n')
      : 'General Product / API Quotation Request';

    return (
      `PHARMABRIDGE GLOBAL - REQUEST FOR QUOTATION\n` +
      `===========================================\n\n` +
      `CONTACT & COMPANY DETAILS:\n` +
      `Full Name: ${sanitize(formData.fullName)}\n` +
      `Work Email: ${sanitize(formData.workEmail)}\n` +
      `Phone Number: ${formData.dialCode} ${sanitize(formData.phone)}\n` +
      `Destination Country & Port: ${sanitize(formData.country)}\n` +
      `Company Name: ${sanitize(formData.companyName)}\n` +
      `Product Category: ${formData.productCategory}\n` +
      `Shipping Terms (Incoterm): ${formData.incoterm}\n\n` +
      `SELECTED ITEMS (${rfqItems.length}):\n` +
      `${itemsList}\n\n` +
      `REQUIREMENT DETAILS:\n` +
      `Estimated Annual Quantity: ${sanitize(formData.estimatedQuantity)}\n` +
      `Technical / Packaging / Documentation Notes:\n${sanitize(formData.notes)}\n\n` +
      `DEVELOPMENT DETAILS:\n` +
      `Target Development / Launch Timeline: ${sanitize(formData.developmentTimeline) || 'Not specified'}`
    );
  };

  const generateMailtoUrl = () => {
    const subject = encodeURIComponent(`[PharmaBridge RFQ] Quotation Request from ${sanitize(formData.companyName) || 'Institutional Buyer'}`);
    const body = encodeURIComponent(buildPlainTextSummary().replace(/\n/g, '\r\n'));
    return `mailto:${targetEmail}?subject=${subject}&body=${body}`;
  };

  const generateWhatsAppUrl = (ref = referenceId) => {
    const msg =
      `Hello PharmaBridge Global Export Desk,\n` +
      `I have submitted a Quotation Request (Ref: ${ref}).\n` +
      `Company: ${sanitize(formData.companyName)}\n` +
      `Name: ${sanitize(formData.fullName)}\n` +
      `Phone: ${formData.dialCode} ${sanitize(formData.phone)}\n` +
      `Est. Qty: ${sanitize(formData.estimatedQuantity)}`;
    return `https://wa.me/${targetWhatsApp}?text=${encodeURIComponent(msg)}`;
  };

  const handleSubmit = async (e) => {
    if (e && e.preventDefault) e.preventDefault();

    // Anti-spam honeypot check (silently block bots)
    if (formData.websiteHoneypot) {
      return;
    }

    const { validateInquiryInputs, submitInquiry, SUBMISSION_COOLDOWN_MS } = await import('../utils/inquirySubmit');
    if (Date.now() - lastSubmittedAtRef.current < SUBMISSION_COOLDOWN_MS) {
      setValidationError('Please wait a few seconds before submitting another request.');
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
    setReferenceId(ref);

    // Lazy-load corporate PDF generator
    const { generateRFQPdf } = await import('../utils/pdfGenerator');
    const pdfObj = generateRFQPdf({
      referenceId: ref,
      formData,
      rfqItems,
      itemQuantities
    });
    const pdfBase64 = pdfObj.doc.output('datauristring').split(',')[1] || '';
    setGeneratedPdf(pdfObj);

    const selectedProductsSummary = rfqItems.length > 0
      ? rfqItems.map((item) => `${item.name} (${sanitize(itemQuantities[item.id] || item.moq || 'Standard MOQ')})`).join('; ')
      : `${formData.productCategory} Inquiry`;

    // Save to Excel + Automatically email PDF to ukanijeel21@gmail.com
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
    if (modalBodyRef.current) {
      modalBodyRef.current.scrollTop = 0;
    }

    if (!apiEmailSent) {
      pdfObj.doc.save(pdfObj.filename);
    }
  };

  const handleDownloadPdfCopy = async () => {
    const ref = referenceId || 'PBG-DRAFT-' + Date.now().toString(36).toUpperCase();
    const { generateRFQPdf } = await import('../utils/pdfGenerator');
    const pdfObj = generateRFQPdf({
      referenceId: ref,
      formData: {
        ...formData,
        fullName: sanitize(formData.fullName) || 'Draft Buyer',
        workEmail: sanitize(formData.workEmail) || 'N/A',
        companyName: sanitize(formData.companyName) || 'N/A',
        country: sanitize(formData.country) || 'N/A',
        phone: sanitize(formData.phone) || 'N/A',
        notes: sanitize(formData.notes),
        estimatedQuantity: sanitize(formData.estimatedQuantity),
        developmentTimeline: sanitize(formData.developmentTimeline)
      },
      rfqItems,
      itemQuantities
    });
    pdfObj.doc.save(pdfObj.filename);
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-sm flex items-start sm:items-center justify-center p-2.5 sm:p-6 overflow-y-auto">
      <div
        ref={modalBodyRef}
        className="bg-white rounded-2xl sm:rounded-3xl max-w-3xl w-full max-h-[92vh] overflow-y-auto p-4 sm:p-8 shadow-2xl border border-slate-200 relative my-2 sm:my-8"
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="sticky sm:absolute top-0 sm:top-5 right-0 sm:right-5 float-right sm:float-none z-10 text-slate-500 hover:text-slate-700 bg-slate-100/90 sm:bg-transparent p-1.5 px-2.5 rounded-full hover:bg-slate-200 font-bold text-base sm:text-lg"
          aria-label="Close Quotation Modal"
        >
          ✕
        </button>

        {!submitted ? (
          <div>
            {/* Modal Header matching MedsPrimeHub */}
            <div className="pr-8">
              <div className="flex items-center gap-2 text-xs font-bold text-[#00a8cc] uppercase tracking-wider">
                <FileText className="w-4 h-4 text-[#00a8cc]" />
                <span>Commercial Export Desk</span>
              </div>
              <h3 className="text-xl sm:text-2xl font-extrabold text-slate-900 mt-1">
                Request for Quotation
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 mt-1">
                Share your requirements and our team will respond with commercial and documentation support.
              </p>
            </div>

            {/* Selected Items Basket (if user added products from catalog) */}
            {rfqItems.length > 0 && (
              <div className="mt-5 bg-slate-50 rounded-2xl p-4 border border-slate-200">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-bold text-slate-800">
                    Selected Products ({rfqItems.length})
                  </span>
                  <button
                    type="button"
                    onClick={onClearAll}
                    className="text-[11px] font-semibold text-rose-600 hover:text-rose-800"
                  >
                    Clear All
                  </button>
                </div>

                <div className="space-y-2.5 max-h-44 overflow-y-auto pr-1">
                  {rfqItems.map((item) => (
                    <div
                      key={item.id}
                      className="bg-white p-3 rounded-xl border border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs"
                    >
                      <div className="flex-1 min-w-0">
                        <span className="font-bold text-slate-900 block truncate">
                          {item.name}
                        </span>
                        <span className="text-[11px] text-slate-500 truncate block">
                          {item.subtitle || item.grade || item.compliance}
                        </span>
                      </div>

                      <div className="flex items-center gap-3">
                        <div className="flex items-center gap-1.5">
                          <span className="text-[11px] text-slate-400">Qty:</span>
                          <input
                            type="text"
                            placeholder={item.moq || 'e.g. 50,000 units'}
                            value={itemQuantities[item.id] || ''}
                            onChange={(e) => handleQuantityChange(item.id, e.target.value)}
                            className="w-28 px-2 py-1 bg-slate-50 border border-slate-200 rounded text-xs text-slate-800 focus:outline-none focus:border-[#00a8cc]"
                          />
                        </div>

                        <button
                          type="button"
                          onClick={() => onRemoveItem(item.id)}
                          className="text-slate-400 hover:text-rose-600 p-1 transition-colors"
                          title="Remove item"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* MedsPrimeHub-Style RFQ Form */}
            <form onSubmit={handleSubmit} className="mt-5 space-y-4">
              {/* Anti-bot invisible honeypot */}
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
                <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs font-semibold">
                  {validationError}
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    maxLength={120}
                    value={formData.fullName}
                    onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                    placeholder="Full Name"
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 focus:ring-2 focus:ring-[#00a8cc]/20 focus:border-[#00a8cc] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Work Email *
                  </label>
                  <input
                    type="email"
                    required
                    maxLength={150}
                    value={formData.workEmail}
                    onChange={(e) => setFormData({ ...formData, workEmail: e.target.value })}
                    placeholder="Work Email"
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 focus:ring-2 focus:ring-[#00a8cc]/20 focus:border-[#00a8cc] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Phone Number *
                  </label>
                  <div className="flex gap-2">
                    <select
                      value={formData.dialCode}
                      onChange={(e) => setFormData({ ...formData, dialCode: e.target.value })}
                      className="w-20 px-2 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold text-slate-700 focus:ring-2 focus:ring-[#00a8cc]/20 focus:border-[#00a8cc] focus:outline-none"
                    >
                      {DIAL_CODES.map((code) => (
                        <option key={code} value={code}>
                          {code}
                        </option>
                      ))}
                    </select>
                    <input
                      type="tel"
                      required
                      maxLength={30}
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="Phone Number"
                      className="flex-1 px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 focus:ring-2 focus:ring-[#00a8cc]/20 focus:border-[#00a8cc] focus:outline-none"
                    />
                  </div>
                </div>

                <DestinationPortInput
                  variant="modal"
                  value={formData.country}
                  onChange={(val) => setFormData({ ...formData, country: val })}
                />

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Company Name *
                  </label>
                  <input
                    type="text"
                    required
                    maxLength={150}
                    value={formData.companyName}
                    onChange={(e) => setFormData({ ...formData, companyName: e.target.value })}
                    placeholder="Company Name"
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 focus:ring-2 focus:ring-[#00a8cc]/20 focus:border-[#00a8cc] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Product Category *
                  </label>
                  <select
                    required
                    value={formData.productCategory}
                    onChange={(e) => setFormData({ ...formData, productCategory: e.target.value })}
                    className={`w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:ring-2 focus:ring-[#00a8cc]/20 focus:border-[#00a8cc] focus:outline-none ${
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
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Shipping Terms (Incoterms)
                  </label>
                  <select
                    value={formData.incoterm}
                    onChange={(e) => setFormData({ ...formData, incoterm: e.target.value })}
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 focus:ring-2 focus:ring-[#00a8cc]/20 focus:border-[#00a8cc] focus:outline-none"
                  >
                    {RFQ_INCOTERMS.map((term) => (
                      <option key={term.value} value={term.value}>
                        {term.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Accordion 1: Product / API Requirement Details (Expanded by default like MedsPrimeHub) */}
              <div className="border border-slate-200 rounded-2xl overflow-hidden">
                <button
                  type="button"
                  onClick={() => setReqExpanded(!reqExpanded)}
                  className="w-full flex items-center justify-between px-4 py-3 bg-slate-50 hover:bg-slate-100 transition-colors text-left"
                >
                  <span className="text-xs font-bold text-slate-800">
                    Product / API Requirement Details
                  </span>
                  {reqExpanded ? (
                    <ChevronUp className="w-4 h-4 text-slate-500" />
                  ) : (
                    <ChevronDown className="w-4 h-4 text-slate-500" />
                  )}
                </button>

                {reqExpanded && (
                  <div className="p-4 space-y-3 bg-white">
                    <div>
                      <input
                        type="text"
                        required
                        maxLength={120}
                        value={formData.estimatedQuantity}
                        onChange={(e) => setFormData({ ...formData, estimatedQuantity: e.target.value })}
                        placeholder="Estimated annual quantity *"
                        className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 focus:ring-2 focus:ring-[#00a8cc]/20 focus:border-[#00a8cc] focus:outline-none"
                      />
                    </div>
                    <div>
                      <textarea
                        rows="3"
                        required
                        maxLength={2000}
                        value={formData.notes}
                        onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                        placeholder="Technical / packaging / documentation notes *"
                        className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 focus:ring-2 focus:ring-[#00a8cc]/20 focus:border-[#00a8cc] focus:outline-none"
                      ></textarea>
                    </div>
                  </div>
                )}
              </div>

              {/* Accordion 2: Development Details (Collapsed by default like MedsPrimeHub) */}
              <div className="border border-slate-200 rounded-2xl overflow-hidden">
                <button
                  type="button"
                  onClick={() => setDevExpanded(!devExpanded)}
                  className="w-full flex items-center justify-between px-4 py-3 bg-slate-50 hover:bg-slate-100 transition-colors text-left"
                >
                  <span className="text-xs font-bold text-slate-800">
                    Development Details (Optional)
                  </span>
                  {devExpanded ? (
                    <ChevronUp className="w-4 h-4 text-slate-500" />
                  ) : (
                    <ChevronDown className="w-4 h-4 text-slate-500" />
                  )}
                </button>

                {devExpanded && (
                  <div className="p-4 bg-white">
                    <input
                      type="text"
                      maxLength={200}
                      value={formData.developmentTimeline}
                      onChange={(e) => setFormData({ ...formData, developmentTimeline: e.target.value })}
                      placeholder="Target development / launch timeline"
                      className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 focus:ring-2 focus:ring-[#00a8cc]/20 focus:border-[#00a8cc] focus:outline-none"
                    />
                  </div>
                )}
              </div>

              {/* Form Action Buttons */}
              <div className="pt-4 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={handleDownloadPdfCopy}
                  className="flex items-center gap-1.5 px-4 py-2.5 rounded-xl border border-slate-200 hover:bg-slate-100 text-slate-700 text-xs font-bold transition-colors"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Download Tender Copy (PDF)</span>
                </button>

                <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-2.5 w-full sm:w-auto sm:ml-auto">
                  <button
                    type="button"
                    onClick={onClose}
                    className="order-2 sm:order-1 px-4 py-2.5 text-xs font-semibold text-slate-600 hover:bg-slate-100 rounded-xl transition-colors"
                  >
                    Cancel
                  </button>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="order-1 sm:order-2 flex items-center justify-center gap-2 bg-[#00a8cc] hover:bg-[#0092b3] disabled:opacity-60 text-white px-7 py-2.5 rounded-full text-xs font-bold shadow-md shadow-[#00a8cc]/25 transition-all hover:scale-[1.02] active:scale-[0.98]"
                  >
                    <Mail className="w-3.5 h-3.5" />
                    <span>{isSubmitting ? 'Sending PDF...' : 'Request Bulk FOB Quote'}</span>
                  </button>
                </div>
              </div>
            </form>
          </div>
        ) : (
          /* Confirmation Screen */
          <div className="text-center py-6">
            <div className="w-16 h-16 rounded-2xl bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto mb-4">
              <CheckCircle2 className="w-8 h-8" />
            </div>

            <span className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-700 uppercase tracking-wider bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>Inquiry Ready • Ref: {referenceId}</span>
            </span>

            <h3 className="text-2xl font-extrabold text-slate-900 mt-3">
              {emailSent ? 'Official Quotation PDF Sent!' : 'Official Quotation PDF Ready'}
            </h3>

            <p className="text-xs sm:text-sm text-slate-600 mt-2 max-w-lg mx-auto leading-relaxed">
              {emailSent
                ? <>Your corporate quotation PDF (<strong>{generatedPdf?.filename}</strong>) has been automatically emailed to our export desk (<strong>{targetEmail}</strong>) and logged in our system. Our team will respond within 24 hours.</>
                : <>Your corporate quotation PDF (<strong>{generatedPdf?.filename}</strong>) has been saved to our export desk system. You can download a copy below or chat directly on WhatsApp.</>}
            </p>

            {/* Download PDF & Direct WhatsApp Chat */}
            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => generatedPdf && generatedPdf.doc.save(generatedPdf.filename)}
                className="inline-flex items-center gap-2 px-6 py-3 bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs rounded-full shadow-md transition-all"
              >
                <Download className="w-4 h-4" />
                <span>Download Official PDF</span>
              </button>

              <a
                href={generateWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs rounded-full shadow-md transition-all"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Chat on WhatsApp (+91 9213620741)</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>

            <div className="mt-6 flex items-center justify-center gap-3">
              <button
                type="button"
                onClick={handleDownloadPdfCopy}
                className="flex items-center gap-1.5 px-4 py-2 rounded-xl border border-slate-300 text-slate-700 text-xs font-bold hover:bg-slate-50"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Save Copy (PDF)</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  setSubmitted(false);
                  onClearAll();
                  onClose();
                }}
                className="px-6 py-2 bg-slate-900 hover:bg-slate-800 text-white rounded-xl text-xs font-bold"
              >
                Done
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

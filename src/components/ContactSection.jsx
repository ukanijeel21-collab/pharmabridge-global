import React, { useState, useRef } from 'react';
import {
  Mail,
  CheckCircle2,
  Package,
  HelpCircle,
  Briefcase,
  ArrowRight,
  ExternalLink,
  MessageCircle,
  Phone,
  Download
} from 'lucide-react';

const DIAL_CODES = ['+91', '+971', '+1', '+44', '+49', '+966', '+65', '+234', '+254', '+27', '+55', '+61'];

export default function ContactSection({ onOpenRfqModal }) {
  const targetEmail = 'ukanijeel21@gmail.com';
  const targetWhatsApp = '919213620741';

  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    dialCode: '+91',
    phone: '',
    companyName: '',
    subject: '',
    message: '',
    websiteHoneypot: ''
  });

  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [emailSent, setEmailSent] = useState(false);
  const [referenceId, setReferenceId] = useState('');
  const [generatedPdf, setGeneratedPdf] = useState(null);
  const [validationError, setValidationError] = useState('');
  const lastSubmittedAtRef = useRef(0);

  const sanitize = (str) => String(str || '').replace(/[<>]/g, '').trim();

  const buildPlainTextSummary = () => {
    return (
      `PHARMABRIDGE GLOBAL - GENERAL ENQUIRY\n` +
      `=====================================\n\n` +
      `Name: ${sanitize(formData.firstName)} ${sanitize(formData.lastName)}\n` +
      `Email: ${sanitize(formData.email)}\n` +
      `Phone: ${formData.dialCode} ${sanitize(formData.phone)}\n` +
      `Company Name: ${sanitize(formData.companyName)}\n` +
      `Subject: ${sanitize(formData.subject)}\n\n` +
      `Message:\n${sanitize(formData.message)}`
    );
  };

  const generateMailtoUrl = () => {
    const subj = encodeURIComponent(`[PharmaBridge Enquiry] ${sanitize(formData.subject) || 'Healthcare Supply Enquiry'}`);
    const body = encodeURIComponent(buildPlainTextSummary().replace(/\n/g, '\r\n'));
    return `mailto:${targetEmail}?subject=${subj}&body=${body}`;
  };

  const generateWhatsAppUrl = (ref = referenceId) => {
    const msg =
      `Hello PharmaBridge Global Supply Team,\n` +
      `I have submitted an Enquiry (Ref: ${ref}).\n` +
      `Company: ${sanitize(formData.companyName)}\n` +
      `Name: ${sanitize(formData.firstName)} ${sanitize(formData.lastName)}\n` +
      `Subject: ${sanitize(formData.subject)}`;
    return `https://wa.me/${targetWhatsApp}?text=${encodeURIComponent(msg)}`;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (formData.websiteHoneypot) return;

    const { validateInquiryInputs, submitInquiry, SUBMISSION_COOLDOWN_MS } = await import('../utils/inquirySubmit');
    if (Date.now() - lastSubmittedAtRef.current < SUBMISSION_COOLDOWN_MS) {
      setValidationError('Please wait a few seconds before sending another enquiry.');
      return;
    }

    const fullName = `${sanitize(formData.firstName)} ${sanitize(formData.lastName)}`.trim();
    const err = validateInquiryInputs({
      fullName,
      email: formData.email,
      phone: formData.phone,
      companyName: formData.companyName,
      notes: formData.message
    });
    if (err) {
      setValidationError(err);
      return;
    }

    setValidationError('');
    setIsSubmitting(true);
    const ref = 'PBG-ENQ-' + Date.now().toString(36).toUpperCase();
    setReferenceId(ref);

    const { generateEnquiryPdf } = await import('../utils/pdfGenerator');
    const pdfObj = generateEnquiryPdf({ referenceId: ref, formData });
    const pdfBase64 = pdfObj.doc.output('datauristring').split(',')[1] || '';
    setGeneratedPdf(pdfObj);

    const result = await submitInquiry({
      inquiryType: 'General Enquiry',
      referenceId: ref,
      fullName: `${sanitize(formData.firstName)} ${sanitize(formData.lastName)}`.trim(),
      email: sanitize(formData.email),
      phone: `${formData.dialCode} ${sanitize(formData.phone)}`,
      country: '',
      companyName: sanitize(formData.companyName),
      incoterm: '',
      selectedProducts: '',
      estimatedQuantity: '',
      subject: sanitize(formData.subject),
      notes: sanitize(formData.message),
      developmentTimeline: '',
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

  return (
    <section id="contact" className="py-16 lg:py-24 bg-white border-t border-slate-200">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading matching MedsPrimeHub /contact */}
        <div className="text-center max-w-2xl mx-auto mb-10">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-sky-50 border border-sky-200 text-[#00a8cc] text-xs font-bold uppercase tracking-wider mb-3">
            <Mail className="w-3.5 h-3.5" />
            <span>Global Supply Enquiries</span>
          </span>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Contact Our Healthcare Supply Team
          </h2>
          <p className="mt-3 text-slate-600 text-sm sm:text-base">
            Reach out for pharmaceutical sourcing, product questions, or business enquiries — our team is ready to help.
          </p>
        </div>

        {/* Contact Form Card */}
        <div className="bg-slate-50 rounded-3xl p-6 sm:p-10 border border-slate-200 shadow-sm">
          {!submitted ? (
            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Invisible anti-bot honeypot */}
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
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">
                    First Name *
                  </label>
                  <input
                    type="text"
                    required
                    maxLength={80}
                    value={formData.firstName}
                    onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                    placeholder="First Name"
                    className="w-full px-4 py-2.5 bg-white border border-slate-200 rounded-xl text-xs sm:text-sm text-slate-800 focus:ring-2 focus:ring-[#00a8cc]/20 focus:border-[#00a8cc] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">
                    Last Name *
                  </label>
                  <input
                    type="text"
                    required
                    maxLength={80}
                    value={formData.lastName}
                    onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
                    placeholder="Last Name"
                    className="w-full px-4 py-2.5 bg-white border border-slate-200 rounded-xl text-xs sm:text-sm text-slate-800 focus:ring-2 focus:ring-[#00a8cc]/20 focus:border-[#00a8cc] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">
                    Email *
                  </label>
                  <input
                    type="email"
                    required
                    maxLength={150}
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="example@company.com"
                    className="w-full px-4 py-2.5 bg-white border border-slate-200 rounded-xl text-xs sm:text-sm text-slate-800 focus:ring-2 focus:ring-[#00a8cc]/20 focus:border-[#00a8cc] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">
                    Phone number *
                  </label>
                  <div className="flex gap-2">
                    <select
                      value={formData.dialCode}
                      onChange={(e) => setFormData({ ...formData, dialCode: e.target.value })}
                      className="w-20 px-2 py-2.5 bg-white border border-slate-200 rounded-xl text-xs sm:text-sm font-semibold text-slate-700 focus:ring-2 focus:ring-[#00a8cc]/20 focus:border-[#00a8cc] focus:outline-none"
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
                      placeholder="Phone number"
                      className="flex-1 px-4 py-2.5 bg-white border border-slate-200 rounded-xl text-xs sm:text-sm text-slate-800 focus:ring-2 focus:ring-[#00a8cc]/20 focus:border-[#00a8cc] focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">
                    Company Name *
                  </label>
                  <input
                    type="text"
                    required
                    maxLength={150}
                    value={formData.companyName}
                    onChange={(e) => setFormData({ ...formData, companyName: e.target.value })}
                    placeholder="Company Name"
                    className="w-full px-4 py-2.5 bg-white border border-slate-200 rounded-xl text-xs sm:text-sm text-slate-800 focus:ring-2 focus:ring-[#00a8cc]/20 focus:border-[#00a8cc] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">
                    Subject *
                  </label>
                  <input
                    type="text"
                    required
                    maxLength={150}
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    placeholder="Partnership enquiry"
                    className="w-full px-4 py-2.5 bg-white border border-slate-200 rounded-xl text-xs sm:text-sm text-slate-800 focus:ring-2 focus:ring-[#00a8cc]/20 focus:border-[#00a8cc] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">
                  Message *
                </label>
                <textarea
                  rows="4"
                  required
                  maxLength={2500}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Please type your message here.."
                  className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl text-xs sm:text-sm text-slate-800 focus:ring-2 focus:ring-[#00a8cc]/20 focus:border-[#00a8cc] focus:outline-none"
                ></textarea>
              </div>

              <div className="pt-2 flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-3 text-xs text-slate-600">
                  <Phone className="w-4 h-4 text-[#00a8cc]" />
                  <span>Direct WhatsApp / Call: <strong className="text-slate-900">+91 9213620741</strong></span>
                </div>

                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 w-full sm:w-auto sm:justify-end">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full sm:w-auto flex items-center justify-center gap-2 bg-[#00a8cc] hover:bg-[#0092b3] disabled:opacity-60 text-white px-8 py-3 rounded-full text-xs sm:text-sm font-bold shadow-md shadow-[#00a8cc]/25 transition-all hover:scale-[1.02] active:scale-[0.98]"
                  >
                    <Mail className="w-4 h-4" />
                    <span>{isSubmitting ? 'Sending PDF...' : 'Send Enquiry'}</span>
                  </button>
                </div>
              </div>
            </form>
          ) : (
            <div className="text-center py-8">
              <div className="w-14 h-14 rounded-2xl bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto mb-3">
                <CheckCircle2 className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-extrabold text-slate-900">
                {emailSent ? 'Official Enquiry PDF Sent!' : 'Official Enquiry PDF Ready'}
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 mt-2 max-w-md mx-auto">
                {emailSent
                  ? <>Your enquiry PDF (<strong>{generatedPdf?.filename}</strong>) has been automatically emailed to <strong>{targetEmail}</strong> and saved to Excel.</>
                  : <>Your corporate enquiry PDF (<strong>{generatedPdf?.filename}</strong>) has been saved to our export desk system.</>}
              </p>
              <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={() => generatedPdf && generatedPdf.doc.save(generatedPdf.filename)}
                  className="inline-flex items-center gap-2 px-5 py-2.5 bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs rounded-full shadow-md"
                >
                  <Download className="w-4 h-4" />
                  <span>Download PDF</span>
                </button>
                <a
                  href={generateWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs rounded-full shadow-md"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Chat on WhatsApp (+91 9213620741)</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setFormData({
                      firstName: '',
                      lastName: '',
                      email: '',
                      dialCode: '+91',
                      phone: '',
                      companyName: '',
                      subject: '',
                      message: '',
                      websiteHoneypot: ''
                    });
                  }}
                  className="px-5 py-2.5 bg-slate-200 hover:bg-slate-300 text-slate-800 rounded-full text-xs font-bold"
                >
                  Send Another Enquiry
                </button>
              </div>
            </div>
          )}
        </div>

        {/* 3 Support Cards below form matching MedsPrimeHub */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-5">
          <div className="bg-white rounded-2xl p-6 border border-slate-200 hover:border-[#00a8cc]/50 hover:shadow-md transition-all">
            <div className="w-10 h-10 rounded-xl bg-sky-50 text-[#00a8cc] flex items-center justify-center mb-4">
              <Package className="w-5 h-5" />
            </div>
            <h3 className="text-base font-bold text-slate-900">Pharmaceutical Sourcing</h3>
            <p className="text-xs text-slate-600 mt-1.5 leading-relaxed">
              Share your product or supply requirement with our team.
            </p>
            <button
              type="button"
              onClick={onOpenRfqModal}
              className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold text-[#00a8cc] hover:underline"
            >
              <span>Start Sourcing</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="bg-white rounded-2xl p-6 border border-slate-200 hover:border-[#00a8cc]/50 hover:shadow-md transition-all">
            <div className="w-10 h-10 rounded-xl bg-sky-50 text-[#00a8cc] flex items-center justify-center mb-4">
              <HelpCircle className="w-5 h-5" />
            </div>
            <h3 className="text-base font-bold text-slate-900">Have a Question?</h3>
            <p className="text-xs text-slate-600 mt-1.5 leading-relaxed">
              Get answers about products, APIs, sourcing and supply requirements.
            </p>
            <a
              href="#products"
              className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold text-[#00a8cc] hover:underline"
            >
              <span>Browse Catalog &amp; Specs</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </a>
          </div>

          <div className="bg-white rounded-2xl p-6 border border-slate-200 hover:border-[#00a8cc]/50 hover:shadow-md transition-all">
            <div className="w-10 h-10 rounded-xl bg-sky-50 text-[#00a8cc] flex items-center justify-center mb-4">
              <Briefcase className="w-5 h-5" />
            </div>
            <h3 className="text-base font-bold text-slate-900">Business &amp; Partnerships</h3>
            <p className="text-xs text-slate-600 mt-1.5 leading-relaxed">
              Connect with our team for distribution, contract manufacturing, and tender requests.
            </p>
            <button
              type="button"
              onClick={onOpenRfqModal}
              className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold text-[#00a8cc] hover:underline"
            >
              <span>Request Quotation</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

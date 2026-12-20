const GOOGLE_APPS_SCRIPT_URL =
  'https://script.google.com/macros/s/AKfycbx9KpV1anSWUxaLXWlH-BIJdVAriWO58FY6Pbn41gR8oJGWsKoZM0XAZoewFSwgj5NL2A/exec';

export const SUBMISSION_COOLDOWN_MS = 5000;

export function validateInquiryInputs({
  fullName,
  email,
  phone,
  companyName,
  notes
}) {
  if (!String(fullName || '').trim() || String(fullName || '').trim().length < 2) {
    return 'Please enter a valid full name (at least 2 characters).';
  }
  const emailVal = String(email || '').trim();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(emailVal)) {
    return 'Please enter a valid work email address.';
  }
  const phoneDigits = String(phone || '').replace(/\D/g, '');
  if (phoneDigits.length < 6) {
    return 'Please enter a valid phone number (at least 6 digits).';
  }
  if (!String(companyName || '').trim()) {
    return 'Please enter your company name.';
  }
  if (notes !== undefined && !String(notes || '').trim()) {
    return 'Please provide requirement or message details.';
  }
  return '';
}

/**
 * Submit inquiry/RFQ payload to backend API if available, otherwise directly
 * to Google Apps Script Web App (for static hosting like GitHub Pages).
 */
export async function submitInquiry(payload) {
  if (payload.websiteHoneypot) {
    return { emailSent: false, sheetSaved: false };
  }

  // If hosted on Netlify or local Node server, try /api/inquiry first
  const host = typeof window !== 'undefined' ? window.location.hostname : '';
  const isStaticGithub = host.endsWith('github.io');

  if (!isStaticGithub) {
    try {
      const res = await fetch('/api/inquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      if (res.ok) {
        const json = await res.json();
        return {
          emailSent: Boolean(json && json.emailSent),
          sheetSaved: Boolean(json && json.sheetSaved)
        };
      }
    } catch {
      // Fall through to Google Apps Script direct dispatch
    }
  }

  // Direct Google Apps Script submission (non-blocking so UI confirms instantly;
  // omit keepalive so >64KB PDF base64 payloads are never dropped by browser limits)
  try {
    fetch(GOOGLE_APPS_SCRIPT_URL, {
      method: 'POST',
      mode: 'no-cors',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify(payload)
    }).catch(() => {});
    return { emailSent: true, sheetSaved: true };
  } catch {
    return { emailSent: false, sheetSaved: false };
  }
}

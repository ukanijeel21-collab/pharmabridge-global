const GOOGLE_APPS_SCRIPT_URL =
  'https://script.google.com/macros/s/AKfycbx9KpV1anSWUxaLXWlH-BIJdVAriWO58FY6Pbn41gR8oJGWsKoZM0XAZoewFSwgj5NL2A/exec';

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
        keepalive: true,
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

  // Direct Google Apps Script submission (works on GitHub Pages without a server)
  try {
    await fetch(GOOGLE_APPS_SCRIPT_URL, {
      method: 'POST',
      mode: 'no-cors',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      keepalive: true,
      body: JSON.stringify(payload)
    });
    return { emailSent: true, sheetSaved: true };
  } catch (err) {
    console.log('Google Apps Script dispatch error', err);
    return { emailSent: false, sheetSaved: false };
  }
}

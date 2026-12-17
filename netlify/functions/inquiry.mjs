import nodemailer from 'nodemailer';

export default async (req) => {
  if (req.method !== 'POST') {
    return new Response(JSON.stringify({ ok: false, error: 'Method Not Allowed' }), {
      status: 405,
      headers: { 'Content-Type': 'application/json' }
    });
  }

  try {
    const data = await req.json();

    if (data.websiteHoneypot) {
      return new Response(JSON.stringify({ ok: true }), {
        status: 200,
        headers: { 'Content-Type': 'application/json' }
      });
    }

    const record = {
      timestamp: new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' }),
      inquiryType: data.inquiryType || 'RFQ',
      referenceId: data.referenceId || 'PBG-' + Date.now().toString(36).toUpperCase(),
      fullName: data.fullName || '',
      email: data.email || '',
      phone: data.phone || '',
      country: data.country || '',
      companyName: data.companyName || '',
      incoterm: data.incoterm || '',
      selectedProducts: data.selectedProducts || '',
      estimatedQuantity: data.estimatedQuantity || '',
      subject: data.subject || '',
      notes: data.notes || '',
      developmentTimeline: data.developmentTimeline || '',
      channel: data.channel || 'Email (PDF)'
    };

    // 1. Send PDF directly to Gmail via Nodemailer
    let emailSent = false;
    let emailReason = '';
    const SMTP_USER = process.env.SMTP_USER || 'ukanijeel21@gmail.com';
    const SMTP_PASS = (process.env.SMTP_PASS || '').replace(/\s+/g, '');
    const EMAIL_TO = process.env.EMAIL_TO || 'ukanijeel21@gmail.com';

    if (SMTP_USER && SMTP_PASS && data.pdfBase64) {
      try {
        const transporter = nodemailer.createTransport({
          service: 'gmail',
          auth: { user: SMTP_USER, pass: SMTP_PASS }
        });
        const pdfBuffer = Buffer.from(data.pdfBase64, 'base64');
        const safeFilename = String(data.pdfFilename || `PharmaBridge_${record.referenceId}.pdf`).replace(/[^a-zA-Z0-9._-]/g, '_');

        await transporter.sendMail({
          from: `"PharmaBridge Global Export Desk" <${SMTP_USER}>`,
          to: EMAIL_TO,
          replyTo: record.email || SMTP_USER,
          subject: `[PharmaBridge ${record.inquiryType}] ${record.companyName || record.fullName || 'New Inquiry'} (${record.referenceId})`,
          text:
            `PharmaBridge Global - ${record.inquiryType}\n` +
            `Reference: ${record.referenceId}\n` +
            `From: ${record.fullName} (${record.companyName})\n` +
            `Email: ${record.email}\n` +
            `Phone: ${record.phone}\n` +
            `Country: ${record.country || '-'}\n` +
            `Incoterm: ${record.incoterm || '-'}\n\n` +
            `Please find the official PDF attached.`,
          attachments: [
            {
              filename: safeFilename,
              content: pdfBuffer,
              contentType: 'application/pdf'
            }
          ]
        });
        emailSent = true;
      } catch (err) {
        emailReason = err.message;
      }
    }

    // 2. Forward to Google Sheets (Online Excel) if configured
    const GOOGLE_SHEETS_WEBHOOK_URL = process.env.GOOGLE_SHEETS_WEBHOOK_URL || '';
    if (GOOGLE_SHEETS_WEBHOOK_URL) {
      await fetch(GOOGLE_SHEETS_WEBHOOK_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(record)
      }).catch(() => {});
    }

    return new Response(
      JSON.stringify({
        ok: true,
        referenceId: record.referenceId,
        emailSent,
        emailReason,
        whatsappSent: false
      }),
      {
        status: 200,
        headers: { 'Content-Type': 'application/json' }
      }
    );
  } catch (err) {
    return new Response(JSON.stringify({ ok: false, error: err.message }), {
      status: 400,
      headers: { 'Content-Type': 'application/json' }
    });
  }
};

import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import XLSX from 'xlsx';
import nodemailer from 'nodemailer';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Lightweight .env loader (no external dependency needed)
const envPath = path.join(__dirname, '.env');
if (fs.existsSync(envPath)) {
  const lines = fs.readFileSync(envPath, 'utf8').split(/\r?\n/);
  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#')) continue;
    const eqIdx = trimmed.indexOf('=');
    if (eqIdx === -1) continue;
    const key = trimmed.slice(0, eqIdx).trim();
    const val = trimmed.slice(eqIdx + 1).trim().replace(/^["']|["']$/g, '');
    if (key && !(key in process.env)) {
      process.env[key] = val;
    }
  }
}

const PORT = Number(process.env.PORT) || 3001;
const DIST_DIR = path.join(__dirname, 'dist');
const PDF_ARCHIVE_DIR = path.join(__dirname, 'received_pdfs');
const EXCEL_PATH = path.join(__dirname, 'Pharmabridge_Inquiries.xlsx');
const CSV_PATH = path.join(__dirname, 'Pharmabridge_Inquiries.csv');
const GOOGLE_SHEETS_WEBHOOK_URL = process.env.GOOGLE_SHEETS_WEBHOOK_URL || '';

const WHATSAPP_TOKEN = process.env.WHATSAPP_TOKEN || '';
const WHATSAPP_PHONE_NUMBER_ID = process.env.WHATSAPP_PHONE_NUMBER_ID || '';
const WHATSAPP_TO = process.env.WHATSAPP_TO || '919213620741';

const SMTP_USER = process.env.SMTP_USER || 'ukanijeel21@gmail.com';
const SMTP_PASS = (process.env.SMTP_PASS || '').replace(/\s+/g, '');
const EMAIL_TO = process.env.EMAIL_TO || 'ukanijeel21@gmail.com';

// Simple in-memory per-IP rate limiter for /api/inquiry (max 8 requests / 60s)
const rateLimitMap = new Map();
function isRateLimited(ip) {
  const now = Date.now();
  const windowMs = 60_000;
  const maxRequests = 8;
  const recent = (rateLimitMap.get(ip) || []).filter((t) => now - t < windowMs);
  if (recent.length >= maxRequests) {
    rateLimitMap.set(ip, recent);
    return true;
  }
  recent.push(now);
  rateLimitMap.set(ip, recent);
  return false;
}

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.json': 'application/json; charset=utf-8',
  '.ico': 'image/x-icon'
};

const EXCEL_HEADERS = [
  'Date & Time',
  'Inquiry Type',
  'Reference ID',
  'Full Name',
  'Email',
  'Phone Number',
  'Country',
  'Company Name',
  'Preferred Incoterm',
  'Selected Products',
  'Estimated Annual Quantity',
  'Subject',
  'Notes / Message',
  'Development Timeline',
  'Preferred Channel'
];

/**
 * Prevent Excel/CSV formula injection and strip control characters.
 */
function safeCell(value, maxLen = 1500) {
  let str = String(value ?? '')
    .replace(/[\r\n\t]+/g, ' ')
    .replace(/[<>]/g, '')
    .trim()
    .slice(0, maxLen);
  if (/^[=+\-@]/.test(str)) {
    str = "'" + str;
  }
  return str;
}

/**
 * Append a new row to Pharmabridge_Inquiries.xlsx and Pharmabridge_Inquiries.csv.
 */
function saveInquiryToExcel(record) {
  const rowObj = {
    'Date & Time': record.timestamp,
    'Inquiry Type': safeCell(record.inquiryType, 40),
    'Reference ID': safeCell(record.referenceId, 40),
    'Full Name': safeCell(record.fullName, 120),
    'Email': safeCell(record.email, 150),
    'Phone Number': safeCell(record.phone, 40),
    'Country': safeCell(record.country, 80),
    'Company Name': safeCell(record.companyName, 150),
    'Preferred Incoterm': safeCell(record.incoterm, 20),
    'Selected Products': safeCell(record.selectedProducts, 1500),
    'Estimated Annual Quantity': safeCell(record.estimatedQuantity, 120),
    'Subject': safeCell(record.subject, 150),
    'Notes / Message': safeCell(record.notes, 2500),
    'Development Timeline': safeCell(record.developmentTimeline, 200),
    'Preferred Channel': safeCell(record.channel, 30)
  };

  let workbook;
  let existingRows = [];

  if (fs.existsSync(EXCEL_PATH)) {
    workbook = XLSX.readFile(EXCEL_PATH);
    const firstSheetName = workbook.SheetNames[0];
    if (firstSheetName) {
      existingRows = XLSX.utils.sheet_to_json(workbook.Sheets[firstSheetName]);
    }
  } else {
    workbook = XLSX.utils.book_new();
  }

  existingRows.push(rowObj);
  const worksheet = XLSX.utils.json_to_sheet(existingRows, { header: EXCEL_HEADERS });
  worksheet['!cols'] = [
    { wch: 22 }, { wch: 16 }, { wch: 18 }, { wch: 22 }, { wch: 28 },
    { wch: 18 }, { wch: 18 }, { wch: 24 }, { wch: 14 }, { wch: 40 },
    { wch: 22 }, { wch: 24 }, { wch: 45 }, { wch: 22 }, { wch: 14 }
  ];

  if (workbook.SheetNames.includes('Inquiries')) {
    workbook.Sheets['Inquiries'] = worksheet;
  } else {
    XLSX.utils.book_append_sheet(workbook, worksheet, 'Inquiries');
  }

  XLSX.writeFile(workbook, EXCEL_PATH);

  const csvContent = '\uFEFF' + XLSX.utils.sheet_to_csv(worksheet);
  fs.writeFileSync(CSV_PATH, csvContent, 'utf8');
}

/**
 * Upload a PDF buffer to Meta WhatsApp Cloud API and deliver it as a document message.
 */
async function sendPdfViaWhatsAppCloudApi(pdfBuffer, filename, record) {
  if (!WHATSAPP_TOKEN || !WHATSAPP_PHONE_NUMBER_ID) {
    return { sent: false, reason: 'WhatsApp Cloud API credentials not configured in .env' };
  }

  const form = new FormData();
  form.append('messaging_product', 'whatsapp');
  form.append('type', 'application/pdf');
  form.append('file', new Blob([pdfBuffer], { type: 'application/pdf' }), filename);

  const uploadRes = await fetch(
    `https://graph.facebook.com/v21.0/${WHATSAPP_PHONE_NUMBER_ID}/media`,
    {
      method: 'POST',
      headers: { Authorization: `Bearer ${WHATSAPP_TOKEN}` },
      body: form
    }
  );

  const uploadJson = await uploadRes.json();
  if (!uploadRes.ok || !uploadJson.id) {
    throw new Error(uploadJson?.error?.message || 'Failed to upload PDF media to WhatsApp');
  }

  const caption =
    `New ${record.inquiryType} (${record.referenceId})\n` +
    `Company: ${record.companyName || '-'}\n` +
    `Contact: ${record.fullName || '-'} (${record.phone || '-'})`;

  const msgRes = await fetch(
    `https://graph.facebook.com/v21.0/${WHATSAPP_PHONE_NUMBER_ID}/messages`,
    {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${WHATSAPP_TOKEN}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        messaging_product: 'whatsapp',
        recipient_type: 'individual',
        to: WHATSAPP_TO,
        type: 'document',
        document: {
          id: uploadJson.id,
          filename,
          caption
        }
      })
    }
  );

  const msgJson = await msgRes.json();
  if (!msgRes.ok) {
    throw new Error(msgJson?.error?.message || 'Failed to send WhatsApp document message');
  }

  return { sent: true, messageId: msgJson?.messages?.[0]?.id || null };
}

/**
 * Send the generated PDF directly as an email attachment to EMAIL_TO via Gmail SMTP.
 */
async function sendPdfViaEmail(pdfBuffer, filename, record) {
  if (!SMTP_USER || !SMTP_PASS) {
    return { sent: false, reason: 'SMTP_PASS (Gmail App Password) not configured in .env' };
  }

  const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
      user: SMTP_USER,
      pass: SMTP_PASS
    }
  });

  const subject = `[PharmaBridge ${record.inquiryType}] ${record.companyName || record.fullName || 'New Inquiry'} (${record.referenceId})`;
  const textBody =
    `PharmaBridge Global - ${record.inquiryType}\n` +
    `Reference: ${record.referenceId}\n` +
    `From: ${record.fullName} (${record.companyName})\n` +
    `Email: ${record.email}\n` +
    `Phone: ${record.phone}\n` +
    `Country: ${record.country || '-'}\n` +
    `Incoterm: ${record.incoterm || '-'}\n\n` +
    `Please find the official PDF attached.`;

  await transporter.sendMail({
    from: `"PharmaBridge Global Export Desk" <${SMTP_USER}>`,
    to: EMAIL_TO,
    replyTo: record.email || SMTP_USER,
    subject,
    text: textBody,
    attachments: [
      {
        filename,
        content: pdfBuffer,
        contentType: 'application/pdf'
      }
    ]
  });

  return { sent: true };
}

function sendJson(res, status, data) {
  res.writeHead(status, {
    'Content-Type': 'application/json; charset=utf-8',
    'X-Content-Type-Options': 'nosniff'
  });
  res.end(JSON.stringify(data));
}

const server = http.createServer((req, res) => {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('X-Frame-Options', 'SAMEORIGIN');
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');

  const urlPath = (req.url || '/').split('?')[0];

  // API Endpoint: Save Quotation / General Inquiry to Excel + Archive PDF + Send via WhatsApp Cloud API
  if (req.method === 'POST' && urlPath === '/api/inquiry') {
    const clientIp = (req.headers['cf-connecting-ip'] || req.headers['x-forwarded-for'] || req.socket.remoteAddress || 'unknown').toString().split(',')[0].trim();
    if (isRateLimited(clientIp)) {
      return sendJson(res, 429, { ok: false, error: 'Too many requests. Please try again in a minute.' });
    }

    let body = '';
    let aborted = false;

    req.on('data', (chunk) => {
      body += chunk;
      if (body.length > 5 * 1024 * 1024) {
        aborted = true;
        sendJson(res, 413, { ok: false, error: 'Payload too large' });
        req.destroy();
      }
    });

    req.on('end', async () => {
      if (aborted) return;
      try {
        const data = JSON.parse(body || '{}');

        if (data.websiteHoneypot) {
          return sendJson(res, 200, { ok: true });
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
          channel: data.channel || 'WhatsApp (PDF)'
        };

        saveInquiryToExcel(record);

        let whatsappSent = false;
        let whatsappReason = '';
        let emailSent = false;
        let emailReason = '';

        if (data.pdfBase64 && typeof data.pdfBase64 === 'string') {
          const safeFilename = path.basename(String(data.pdfFilename || `PharmaBridge_${record.referenceId}.pdf`)).replace(/[^a-zA-Z0-9._-]/g, '_');
          const pdfBuffer = Buffer.from(data.pdfBase64, 'base64');

          // Archive PDF locally on server (never exposed over HTTP)
          if (!fs.existsSync(PDF_ARCHIVE_DIR)) {
            fs.mkdirSync(PDF_ARCHIVE_DIR, { recursive: true });
          }
          fs.writeFileSync(path.join(PDF_ARCHIVE_DIR, safeFilename), pdfBuffer);

          // Deliver PDF directly via Email (Nodemailer) if configured
          try {
            const emailResult = await sendPdfViaEmail(pdfBuffer, safeFilename, record);
            emailSent = emailResult.sent;
            emailReason = emailResult.reason || '';
          } catch (emErr) {
            console.error('Email SMTP error:', emErr.message);
            emailReason = emErr.message;
          }

          // Deliver PDF directly to WhatsApp (+91 9213620741) via Meta Cloud API if configured
          try {
            const waResult = await sendPdfViaWhatsAppCloudApi(pdfBuffer, safeFilename, record);
            whatsappSent = waResult.sent;
            whatsappReason = waResult.reason || '';
          } catch (waErr) {
            console.error('WhatsApp Cloud API error:', waErr.message);
            whatsappReason = waErr.message;
          }
        }

        if (GOOGLE_SHEETS_WEBHOOK_URL) {
          fetch(GOOGLE_SHEETS_WEBHOOK_URL, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(record)
          }).catch(() => {});
        }

        return sendJson(res, 200, {
          ok: true,
          referenceId: record.referenceId,
          whatsappSent,
          whatsappConfigured: Boolean(WHATSAPP_TOKEN && WHATSAPP_PHONE_NUMBER_ID),
          whatsappReason,
          emailSent,
          emailConfigured: Boolean(SMTP_USER && SMTP_PASS),
          emailReason
        });
      } catch (err) {
        console.error('Error saving inquiry:', err.message);
        return sendJson(res, 400, { ok: false, error: 'Invalid request' });
      }
    });
    return;
  }

  // Static File Serving from dist/ only (never expose .xlsx, .csv, .env, or received_pdfs over HTTP)
  if (req.method !== 'GET' && req.method !== 'HEAD') {
    res.writeHead(405);
    return res.end('Method Not Allowed');
  }

  let safeRelPath = path.normalize(decodeURIComponent(urlPath)).replace(/^(\.\.[/\\])+/, '');
  if (safeRelPath === '/' || safeRelPath === '\\') {
    safeRelPath = 'index.html';
  }

  let filePath = path.join(DIST_DIR, safeRelPath);
  if (!filePath.startsWith(DIST_DIR) || !fs.existsSync(filePath) || fs.statSync(filePath).isDirectory()) {
    filePath = path.join(DIST_DIR, 'index.html');
  }

  const ext = path.extname(filePath).toLowerCase();
  const contentType = MIME_TYPES[ext] || 'application/octet-stream';

  res.writeHead(200, { 'Content-Type': contentType });
  if (req.method === 'HEAD') {
    return res.end();
  }
  fs.createReadStream(filePath).pipe(res);
});

server.listen(PORT, '0.0.0.0', () => {
  console.log(`PharmaBridge Global server running on http://localhost:${PORT}`);
  console.log(`Excel inquiries file: ${EXCEL_PATH}`);
  console.log(`WhatsApp Cloud API: ${WHATSAPP_TOKEN && WHATSAPP_PHONE_NUMBER_ID ? 'CONFIGURED -> ' + WHATSAPP_TO : 'NOT CONFIGURED (add WHATSAPP_TOKEN & WHATSAPP_PHONE_NUMBER_ID in .env)'}`);
  console.log(`Email PDF Automation: ${SMTP_USER && SMTP_PASS ? 'CONFIGURED -> ' + EMAIL_TO : 'NOT CONFIGURED (add SMTP_PASS Gmail App Password in .env)'}`);
});

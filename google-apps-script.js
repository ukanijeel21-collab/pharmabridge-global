/**
 * Google Sheets 24/7 Inquiry Logger for PharmaBridge Global
 *
 * Setup (2 Minutes):
 * 1. Open https://sheets.new to create a blank Google Sheet (name it "PharmaBridge Inquiries").
 * 2. Click Extensions -> Apps Script.
 * 3. Paste this entire code, click Save (Ctrl+S).
 * 4. Click Deploy -> New deployment -> Select type: Web app.
 *    - Execute as: Me
 *    - Who has access: Anyone
 * 5. Click Deploy, authorize, and copy the Web App URL (starts with https://script.google.com/macros/s/...).
 * 6. Paste that URL into GOOGLE_SHEETS_WEBHOOK_URL (in Render Environment Variables & .env).
 */

function doPost(e) {
  try {
    var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
    var data = JSON.parse(e.postData.contents || '{}');

    // Add headers automatically on first row
    if (sheet.getLastRow() === 0) {
      sheet.appendRow([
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
      ]);
    }

    sheet.appendRow([
      data.timestamp || new Date().toLocaleString('en-IN'),
      data.inquiryType || '',
      data.referenceId || '',
      data.fullName || '',
      data.email || '',
      data.phone || '',
      data.country || '',
      data.companyName || '',
      data.incoterm || '',
      data.selectedProducts || '',
      data.estimatedQuantity || '',
      data.subject || '',
      data.notes || '',
      data.developmentTimeline || '',
      data.channel || ''
    ]);

    return ContentService
      .createTextOutput(JSON.stringify({ ok: true }))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService
      .createTextOutput(JSON.stringify({ ok: false, error: err.message }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}
